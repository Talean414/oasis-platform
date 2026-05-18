import { Injectable } from '@nestjs/common';
import { OrderStatus } from '@oasis/prisma-order';
import { InjectPinoLogger, PinoLogger } from 'nestjs-pino';
import { InventoryClientService } from '../../../common/clients/inventory-client.service';
import { RealtimeClientService } from '../../../common/clients/realtime-client.service';
import { PrismaService } from '../../../prisma/prisma.service';
import { CreateOrderDto } from '../dto/create-order.dto';

@Injectable()
export class OrdersService {
  constructor(
    @InjectPinoLogger(OrdersService.name)
    private readonly logger: PinoLogger,
    private readonly prisma: PrismaService,
    private readonly inventoryClientService: InventoryClientService,
    private readonly realtimeClientService: RealtimeClientService,
  ) {}

  async createOrder(dto: CreateOrderDto) {
    // 1. Calculate subtotal up front
    let subtotal = 0;
    for (const item of dto.items) {
      subtotal += item.selectedPrice * item.quantity;
    }

    // 2. Reserve inventory for each item — with rollback on partial failure.
    // If item 3 of 5 fails, items 1 and 2 are released before throwing.
    // Without this, failed orders leave stock permanently locked.
    const reservationIds: string[] = [];
    try {
      for (const item of dto.items) {
        const reservation = await this.inventoryClientService.reserveInventory({
          branchId: dto.branchId,
          productId: item.productId,
          quantity: item.quantity,
          // referenceId filled in after order creation — use a temp marker
          // that is traceable (includes branchId + timestamp) rather than
          // a hardcoded 'temporary-order' string
          referenceId: `pending:${dto.branchId}:${Date.now()}`,
          createdBy: dto.employeeId,
          expiresAt: new Date(Date.now() + 15 * 60 * 1000).toISOString(),
        });
        reservationIds.push(reservation.id);
      }
    } catch (err) {
      // Roll back any reservations already made before the failure
      if (reservationIds.length > 0) {
        this.logger.warn(
          {
            event: 'order.reservation.partial_rollback',
            branchId: dto.branchId,
            reservedCount: reservationIds.length,
          },
          'Partial reservation failure — releasing already-reserved stock',
        );
        await Promise.allSettled(
          reservationIds.map((id) =>
            this.inventoryClientService.releaseReservation(id),
          ),
        );
      }
      throw err; // re-throw so the controller returns a proper error
    }

    // 3. Create order in DB
    let order: any;
    try {
      order = await this.prisma.order.create({
        data: {
          branchId: dto.branchId,
          employeeId: dto.employeeId,
          orderType: dto.orderType,
          subtotal,
          total: subtotal,
          status: OrderStatus.PENDING,
          reservationReference: JSON.stringify(reservationIds),
          notes: dto.notes,
          items: {
            create: dto.items.map((item) => ({
              productId: item.productId,
              productSku: item.productSku,
              productName: item.productName,
              quantity: item.quantity,
              wholesalePrice: item.wholesalePrice,
              retailPrice: item.retailPrice,
              selectedPrice: item.selectedPrice,
              total: item.selectedPrice * item.quantity,
            })),
          },
        },
        include: { items: true },
      });
    } catch (err) {
      // DB failed after reservations succeeded — release all reservations
      this.logger.error(
        {
          event: 'order.create.db_failure_rollback',
          branchId: dto.branchId,
          reservationIds,
        },
        'Order DB creation failed — releasing all reservations',
      );
      await Promise.allSettled(
        reservationIds.map((id) =>
          this.inventoryClientService.releaseReservation(id),
        ),
      );
      throw err;
    }

    this.logger.info({
      event: 'order.created',
      orderId: order.id,
      branchId: dto.branchId,
      employeeId: dto.employeeId,
      total: subtotal,
      itemCount: dto.items.length,
    });

    // 4. Emit realtime event — fire-and-forget, non-critical
    // A realtime failure must never roll back a successfully created order
    this.realtimeClientService
      .emitOrderCreated(dto.branchId, order)
      .catch((e) =>
        this.logger.warn(
          { event: 'order.realtime.emit_failed', orderId: order.id, error: e?.message },
          'Failed to emit order.created to realtime service',
        ),
      );

    return order;
  }

  async getOrders(params: {
    branchId?: string;
    status?: OrderStatus;
    limit?: number;
    offset?: number;
  }) {
    const { branchId, status, limit = 50, offset = 0 } = params;

    const where = {
      ...(branchId ? { branchId } : {}),
      ...(status ? { status } : {}),
    };

    const [orders, total] = await Promise.all([
      this.prisma.order.findMany({
        where,
        include: { items: true },
        orderBy: { createdAt: 'desc' },
        take: limit,
        skip: offset,
      }),
      this.prisma.order.count({ where }),
    ]);

    return { orders, total };
  }
}
