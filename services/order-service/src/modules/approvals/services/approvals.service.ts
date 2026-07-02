import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { OrderStatus } from '@oasis/prisma-order';
import { InjectPinoLogger, PinoLogger } from 'nestjs-pino';
import { InventoryClientService } from '../../../common/clients/inventory-client.service';
import { RealtimeClientService } from '../../../common/clients/realtime-client.service';
import { PrismaService } from '../../../prisma/prisma.service';
import { UpdateOrderStatusDto } from '../dto/update-order-status.dto';

@Injectable()
export class ApprovalsService {
  constructor(
    @InjectPinoLogger(ApprovalsService.name)
    private readonly logger: PinoLogger,
    private readonly prisma: PrismaService,
    private readonly inventoryClientService: InventoryClientService,
    private readonly realtimeClientService: RealtimeClientService,
  ) {}

  async updateOrderStatus(orderId: string, dto: UpdateOrderStatusDto) {
    const order = await this.prisma.order.findUnique({
      where: { id: orderId },
    });

    // 404, not 400 — the resource doesn't exist, client data isn't malformed
    if (!order) {
      throw new NotFoundException(`Order ${orderId} not found`);
    }

    // Only SUPER_ADMIN or the order's own branch may approve/reject it.
    if (
      dto.requestingUserRole !== 'SUPER_ADMIN' &&
      dto.requestingUserBranchId !== order.branchId
    ) {
      throw new ForbiddenException(
        'Cannot approve or reject an order belonging to another branch',
      );
    }

    const reservationIds: string[] = JSON.parse(
      order.reservationReference ?? '[]',
    );

    // APPROVE → complete all reservations (stock is consumed)
    if (dto.status === OrderStatus.APPROVED) {
      for (const reservationId of reservationIds) {
        await this.inventoryClientService.completeReservation(reservationId);
      }
    }

    // REJECT or CANCEL → release all reservations (stock goes back)
    if (
      dto.status === OrderStatus.REJECTED ||
      dto.status === OrderStatus.CANCELLED
    ) {
      for (const reservationId of reservationIds) {
        await this.inventoryClientService.releaseReservation(reservationId);
      }
    }

    // Update order status and capture approval history in a transaction
    const [updatedOrder] = await this.prisma.$transaction([
      this.prisma.order.update({
        where: { id: order.id },
        data: { status: dto.status },
        include: { items: true },
      }),
      this.prisma.orderApproval.create({
        data: {
          orderId: order.id,
          approvedBy: dto.approvedBy,
          previousStatus: order.status,
          newStatus: dto.status,
          reason: dto.reason,
        },
      }),
    ]);

    this.logger.info({
      event: 'order.status.updated',
      orderId: order.id,
      previousStatus: order.status,
      newStatus: dto.status,
      approvedBy: dto.approvedBy,
    });

    // Emit realtime update — fire-and-forget, non-critical
    this.realtimeClientService
      .emitOrderStatusUpdate(order.branchId, dto.status as any, {
        orderId: updatedOrder.id,
        employeeId: updatedOrder.employeeId,
        status: updatedOrder.status,
        reason: dto.reason,
        items: updatedOrder.items,
        total: updatedOrder.total,
      })
      .catch((e) =>
        this.logger.warn(
          {
            event: 'order.realtime.status_emit_failed',
            orderId: order.id,
            error: e?.message,
          },
          'Failed to emit order status update to realtime service',
        ),
      );

    return updatedOrder;
  }
}
