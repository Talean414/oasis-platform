import { assertNoUnresolvedMpesaAttempt } from '../../../common/mpesa-attempt-guard';
import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { OrderStatus } from '@oasis/prisma-order';
import { InjectPinoLogger, PinoLogger } from 'nestjs-pino';
import { InventoryClientService } from '../../../common/clients/inventory-client.service';
import { RealtimeClientService } from '../../../common/clients/realtime-client.service';
import { PrismaService } from '../../../prisma/prisma.service';
import { canTransition, transitionRefusedMessage } from '../../../common/order-status';
import { balanceDueDecimal } from '../../../common/cash-tender';
import { paidCents } from '../../../common/order-payments';
import { runSerializable } from '../../../common/serializable-transaction.util';
import { centsToDecimal, toCents } from '../../../common/order-totals';
import { UpdateOrderStatusDto } from '../dto/update-order-status.dto';

const ADMIN_ROLES = ['SUPER_ADMIN', 'BRANCH_ADMIN'];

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

    // Internal web orders need whole-batch recovery, not per-reservation till transitions.
    if (order.employeeId === 'web-checkout') throw new ConflictException('Storefront order handling is not available yet');

    // Only SUPER_ADMIN or the order's own branch may approve/reject it.
    if (
      dto.requestingUserRole !== 'SUPER_ADMIN' &&
      dto.requestingUserBranchId !== order.branchId
    ) {
      throw new ForbiddenException(
        'Cannot approve or reject an order belonging to another branch',
      );
    }

    // Voiding a sale is an admin decision, the same as in a supermarket. An
    // employee who could void a sale they took cash for could keep the cash.
    // Manual approval is reserved for exceptions an admin must review. Normal
    // sales complete at the point of sale when they are paid in full, with no approve step.
    if (!ADMIN_ROLES.includes(dto.requestingUserRole ?? '')) {
      throw new ForbiddenException(
        'Only a branch admin can approve, reject or void an order. Ask your branch admin.',
      );
    }
    if (
      (dto.status === OrderStatus.REJECTED || dto.status === OrderStatus.CANCELLED) &&
      !dto.reason?.trim()
    ) {
      throw new BadRequestException('A reason is required to void an order.');
    }

    // Refuse changes the order's state doesn't allow. Examples: rejecting an
    // approved order, or re-approving a rejected one. Either would move stock
    // that has already settled.
    if (!canTransition(order.status, dto.status)) {
      throw new ConflictException(transitionRefusedMessage(order.status, dto.status));
    }

    const reservationIds: string[] = JSON.parse(
      order.reservationReference ?? '[]',
    );

    // 1. Claim the change. The update only applies if the order is still in
    // the status we read. Two admins clicking at the same moment can't both
    // win, and the loser gets a clear message instead of a double action.
    //    The payment check runs in the same serializable transaction as the
    //    claim. The point of sale can't take a payment between the check and the approval,
    //    and an approval can't slip past a payment being recorded.
    const claim = await runSerializable(this.prisma, async (tx) => {
      const current = await tx.order.findUniqueOrThrow({ where: { id: order.id }, select: { mpesaStkStatus: true } });
      assertNoUnresolvedMpesaAttempt(current.mpesaStkStatus);
      const paid = await paidCents(tx, order.id);
      const totalCents = toCents(order.total.toString());

      // A sale can't be finalised until the customer has paid in full. Stock
      // is consumed at approval, so cash must be in before that point.
      if (dto.status === OrderStatus.APPROVED && paid < totalCents) {
        throw new ConflictException(
          `This order is not fully paid. Balance due: ${balanceDueDecimal(totalCents, paid)} KES. ` +
            'Take the remaining payment before approving.',
        );
      }

      // Cash has been taken, and refunds aren't built yet. Refusing keeps the
      // customer's money from being left unaccounted for.
      if (
        paid > 0 &&
        (dto.status === OrderStatus.REJECTED || dto.status === OrderStatus.CANCELLED)
      ) {
        throw new ConflictException(
          `Cash of ${centsToDecimal(paid)} KES has been taken on this order, so it cannot be ` +
            `${dto.status === OrderStatus.REJECTED ? 'rejected' : 'cancelled'}. ` +
            'Refunds are not available yet.',
        );
      }

      return tx.order.updateMany({
        where: { id: order.id, status: order.status },
        data: { status: dto.status },
      });
    });
    if (claim.count !== 1) {
      throw new ConflictException(
        'This order was just changed by someone else. Refresh and try again.',
      );
    }

    // 2. Move stock. Each reservation call is idempotent, so a retry after a
    // partial failure is safe.
    try {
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
    } catch (err) {
      // Stock did not fully move. Put the status back so the action can be
      // retried. Reservations that already settled stay settled, and their
      // IDs are logged for review.
      await this.prisma.order.updateMany({
        where: { id: order.id, status: dto.status },
        data: { status: order.status },
      });
      this.logger.error(
        {
          event: 'order.status.stock_move_failed',
          orderId: order.id,
          attempted: dto.status,
          reservationIds,
          error: (err as Error)?.message,
        },
        'Stock could not be fully moved; order status restored',
      );
      throw err;
    }

    // 3. Record the approval history.
    await this.prisma.orderApproval.create({
      data: {
        orderId: order.id,
        approvedBy: dto.approvedBy,
        previousStatus: order.status,
        newStatus: dto.status,
        reason: dto.reason,
      },
    });

    const updatedOrder = await this.prisma.order.findUniqueOrThrow({
      where: { id: order.id },
      include: { items: true },
    });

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
