import { Inject, Injectable, forwardRef } from '@nestjs/common';
import { InjectPinoLogger, PinoLogger } from 'nestjs-pino';
import { RealtimeGateway } from '../../gateways/realtime.gateway';
import { KioskExitAttemptPayload, KioskSetPayload } from './kiosk.types';

export interface OrderItemPayload {
  id?: string;
  productId?: string;
  productSku?: string;
  productName: string;
  quantity: number;
  selectedPrice?: number;
  total: number;
}

export interface OrderPayload {
  id: string;
  branchId: string;
  employeeId: string;
  orderType: string;
  status: 'PENDING' | 'APPROVED' | 'COMPLETED' | 'REJECTED' | 'ON_HOLD' | 'CANCELLED';
  subtotal?: number;
  total: number;
  notes?: string | null;
  createdAt: string | Date;
  updatedAt?: string | Date;
  items: OrderItemPayload[];
}

export interface OrderStatusPayload {
  orderId: string;
  employeeId: string;
  status: 'APPROVED' | 'COMPLETED' | 'REJECTED' | 'CANCELLED' | 'ON_HOLD';
  reason?: string;
  items?: OrderItemPayload[];
  total?: number;
}

@Injectable()
export class RealtimeService {
  // In-memory employee registry: branchId → employeeId → payload
  // NOTE: This state is lost on service restart. All connected clients
  // will need to re-send join_employee after a restart.
  // TODO: migrate to Redis for persistence across restarts/scaling.
  private connectedEmployees = new Map<string, Map<string, any>>();

  constructor(
    @Inject(forwardRef(() => RealtimeGateway))
    private readonly gateway: RealtimeGateway,
    @InjectPinoLogger(RealtimeService.name)
    private readonly logger: PinoLogger,
  ) {}

  // ── Employee Registry ─────────────────────────────────────────────────────

  getConnectedEmployees(branchId: string) {
    return Array.from(
      this.connectedEmployees.get(branchId)?.values() ?? [],
    );
  }

  registerEmployee(branchId: string, payload: any) {
    if (!this.connectedEmployees.has(branchId)) {
      this.connectedEmployees.set(branchId, new Map());
    }
    this.connectedEmployees.get(branchId)!.set(payload.employeeId, payload);

    this.logger.info(
      {
        event: 'registry.employee.registered',
        employeeId: payload.employeeId,
        branchId,
        total: this.getConnectedEmployees(branchId).length,
      },
      'Employee registered in branch',
    );
  }

  unregisterEmployee(branchId: string, employeeId: string) {
    this.connectedEmployees.get(branchId)?.delete(employeeId);

    this.logger.info(
      {
        event: 'registry.employee.unregistered',
        employeeId,
        branchId,
        remaining: this.getConnectedEmployees(branchId).length,
      },
      'Employee unregistered from branch',
    );
  }

  updateEmployeeKioskMode(employeeId: string, mode: 'NORMAL' | 'KIOSK') {
    for (const [branchId, employees] of this.connectedEmployees.entries()) {
      const existing = employees.get(employeeId);
      if (existing) {
        employees.set(employeeId, {
          ...existing,
          kioskMode: mode,
          lastSeen: new Date().toISOString(),
        });

        this.logger.info(
          { event: 'registry.employee.kiosk_mode_updated', employeeId, branchId, mode },
          'Employee kiosk mode updated',
        );
        return;
      }
    }

    this.logger.warn(
      { event: 'registry.employee.kiosk_update_not_found', employeeId, mode },
      'Kiosk mode update — employee not found in registry',
    );
  }

  // ── Order Events ──────────────────────────────────────────────────────────

  emitOrderCreated(branchId: string, payload: any) {
    const normalized: OrderPayload = {
      ...payload,
      items: Array.isArray(payload?.items) ? payload.items : [],
    };

    // socket.io serializes to JSON internally — no need for JSON.parse(JSON.stringify())
    this.gateway.server.to(`branch:${branchId}`).emit('order.created', normalized);

    this.logger.info(
      {
        event: 'realtime.order.created',
        orderId: normalized.id,
        branchId,
        itemCount: normalized.items.length,
      },
      'Emitted order.created to branch',
    );
  }

  // Consolidated emit for all order status changes — was three copy-paste methods.
  // Status determines: (a) which event name is emitted to branch room,
  // (b) the employee always gets 'order.status' regardless of status type.
  emitOrderStatus(branchId: string, payload: OrderStatusPayload) {
    const normalized = {
      ...payload,
      items: Array.isArray(payload?.items) ? payload.items : [],
    };

    const eventName = {
      APPROVED: 'order.approved',
      COMPLETED: 'order.completed',
      REJECTED: 'order.rejected',
      ON_HOLD: 'order.on_hold',
      CANCELLED: 'order.cancelled',
    }[payload.status] ?? 'order.status';

    // Notify branch admins with status-specific event
    this.gateway.server.to(`branch:${branchId}`).emit(eventName, normalized);

    // Notify the employee who placed the order
    this.gateway.server
      .to(`employee:${payload.employeeId}`)
      .emit('order.status', normalized);

    this.logger.info(
      {
        event: `realtime.order.${payload.status.toLowerCase()}`,
        orderId: payload.orderId,
        employeeId: payload.employeeId,
        branchId,
        status: payload.status,
      },
      `Emitted order status update: ${payload.status}`,
    );
  }

  // Keep named methods as thin wrappers for backward compatibility
  // with existing callers — they all delegate to emitOrderStatus now
  emitOrderApproved(branchId: string, payload: OrderStatusPayload) {
    this.emitOrderStatus(branchId, { ...payload, status: 'APPROVED' });
  }

  emitOrderCompleted(branchId: string, payload: OrderStatusPayload) {
    this.emitOrderStatus(branchId, { ...payload, status: 'COMPLETED' });
  }

  emitOrderRejected(branchId: string, payload: OrderStatusPayload) {
    this.emitOrderStatus(branchId, { ...payload, status: 'REJECTED' });
  }

  emitOrderCancelled(branchId: string, payload: OrderStatusPayload) {
    this.emitOrderStatus(branchId, { ...payload, status: 'CANCELLED' });
  }

  emitOrderOnHold(branchId: string, payload: OrderStatusPayload) {
    this.emitOrderStatus(branchId, { ...payload, status: 'ON_HOLD' });
  }

  // ── Inventory Events ──────────────────────────────────────────────────────

  emitInventoryUpdated(branchId: string, payload: unknown) {
    if (branchId === '*') {
      this.gateway.server.emit('inventory.updated', payload);
      this.logger.info(
        { event: 'realtime.inventory.updated_global' },
        'Broadcasted inventory update globally',
      );
    } else {
      this.gateway.server.to(`branch:${branchId}`).emit('inventory.updated', payload);
      this.logger.info(
        { event: 'realtime.inventory.updated_branch', branchId },
        'Broadcasted inventory update to branch',
      );
    }
  }

  // ── Kiosk Events ──────────────────────────────────────────────────────────

  emitKioskSet(payload: KioskSetPayload) {
    this.gateway.server
      .to(`employee:${payload.employeeId}`)
      .emit('kiosk.set', payload);
  }

  emitKioskExitAttempt(payload: KioskExitAttemptPayload) {
    this.gateway.server
      .to(`branch:${payload.branchId}`)
      .emit('kiosk.exit_attempt', payload);

    this.logger.warn(
      {
        event: 'realtime.kiosk.exit_attempt',
        employeeId: payload.employeeId,
        branchId: payload.branchId,
        attemptCount: payload.attemptCount,
      },
      'Kiosk exit attempt forwarded to branch admins',
    );
  }
}
