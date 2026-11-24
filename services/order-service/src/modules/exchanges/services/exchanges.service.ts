import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
  ServiceUnavailableException,
} from '@nestjs/common';
import { OrderStatus } from '@oasis/prisma-order';
import { InjectPinoLogger, PinoLogger } from 'nestjs-pino';
import { InventoryClientService } from '../../../common/clients/inventory-client.service';
import { RealtimeClientService } from '../../../common/clients/realtime-client.service';
import { PrismaService } from '../../../prisma/prisma.service';
import { CreateExchangeDto } from '../dto/create-exchange.dto';
import { runSerializable } from '../../../common/serializable-transaction.util';
import { canActOnOrderBranch } from '../../../common/order-payments';
import { centsToDecimal, toCents } from '../../../common/order-totals';
import { EXCHANGE_COMPLETED_REASON } from '../../../common/exchange';

// Exchanges (Step 8, owner decision D11 2026-11-20): exchange only — never a
// refund, not even for defects. A paid sale can have lines returned and a
// zero-value replacement order is created against the original. The customer
// pays no money and receives none; credit the replacement does not use is
// simply forfeited.
//
// Park-and-compare with a shop:
//   1. The returned pairs go back on the branch SHELF (RETURN movements).
//   2. The replacement pairs leave the shelf (reservations completed
//      immediately, like a completed sale).
//   3. A zero-value replacement order records what left the store and which
//      sale it came against (exchangeOfOrderId).
//   4. The replacement's value may not exceed the value of what is being
//      exchanged (at the same price the customer originally paid). Anything
//      above the exchange credit must be a new sale.

@Injectable()
export class ExchangesService {
  constructor(
    @InjectPinoLogger(ExchangesService.name)
    private readonly logger: PinoLogger,
    private readonly prisma: PrismaService,
    private readonly inventoryClient: InventoryClientService,
    private readonly realtimeClient: RealtimeClientService,
  ) {}

  async createExchange(originalOrderId: string, dto: CreateExchangeDto) {
    const recordedBy = dto.recordedBy;

    // ─── Pre-flight (no writes) ──────────────────────────────────────────
    // Plain read to learn the branch; the authoritative re-read happens
    // inside the serializable transaction below. Everything that can be
    // checked before the first write is checked here so a doomed exchange
    // is refused without touching stock or the database.
    const preRead = await this.prisma.order.findUnique({
      where: { id: originalOrderId },
      include: { items: true },
    });
    if (
      !preRead ||
      !canActOnOrderBranch(preRead.branchId, dto.requestingUserRole, dto.requestingUserBranchId)
    ) {
      throw new NotFoundException(`Order ${originalOrderId} not found`);
    }
    if (preRead.status !== OrderStatus.APPROVED && preRead.status !== OrderStatus.COMPLETED) {
      throw new ConflictException(
        `Only a paid sale can be exchanged. This order is ${preRead.status}. ` +
          `For a pending or on-hold sale, cancel or reject it instead.`,
      );
    }
    const branchId = preRead.branchId;

    // Exchanged lines must resolve, have per-size stock behind them, and
    // have enough pairs left un-exchanged. Fail before anything is written —
    // the same checks run again inside the transaction, which is the
    // authority; this pass just refuses doomed exchanges without touching
    // stock first.
    for (const line of dto.lines) {
      const item = preRead.items.find((i) => i.id === line.orderItemId);
      if (!item) {
        throw new NotFoundException(`Order ${preRead.id} has no line ${line.orderItemId}`);
      }
      if (!item.variantId) {
        throw new BadRequestException(
          `The line "${item.productName}" predates per-size stock tracking and cannot be restocked automatically. Ask an admin to adjust stock manually.`,
        );
      }
      const remaining = item.quantity - (item.exchangedQuantity ?? 0);
      if (line.quantity > remaining) {
        throw new ConflictException(
          `"${item.productName}${item.size ? ` size ${item.size}` : ''}" — only ${remaining} of ${item.quantity} pair(s) remain exchangeable.`,
        );
      }
    }

    // Resolve the returned variants too — a variant deleted since the sale
    // would make the restock fail mid-flow; find that out now instead.
    const returnedVariantIds = [
      ...new Set(
        dto.lines
          .map((l) => preRead.items.find((i) => i.id === l.orderItemId)?.variantId)
          .filter((v): v is string => Boolean(v)),
      ),
    ];

    // Resolve replacement variants from inventory-service. Prices come from
    // the server — never from the client.
    const resolved = await Promise.all(
      dto.items.map(async (item) => {
        const variant = await this.inventoryClient.getVariant(item.variantId);
        return { ...item, variant };
      }),
    );
    await Promise.all(
      returnedVariantIds.map((variantId) => this.inventoryClient.getVariant(variantId)),
    );

    // Parity: replacement value (at the list the customer would normally pay
    // for it) may not exceed the exchange credit (what the customer actually
    // paid for the lines being returned).
    const isWholesale = preRead.orderType === 'WHOLESALE';
    const creditCents = this.creditCents(preRead.items, dto.lines);
    const valueCents = resolved.reduce((sum, r) => {
      const listed = Number(isWholesale ? r.variant.wholesalePrice : (r.variant.retailPrice ?? r.variant.wholesalePrice));
      return sum + Math.round(listed * 100) * r.quantity;
    }, 0);
    if (valueCents > creditCents) {
      throw new BadRequestException(
        `Replacement value (KES ${centsToDecimal(valueCents)}) exceeds the exchange credit ` +
          `(KES ${centsToDecimal(creditCents)}). Anything above the credit must be a new sale.`,
      );
    }

    // Replacement stock must be available before anything is restocked.
    const shortfalls = await this.inventoryClient.checkAvailability(
      branchId,
      resolved.map((r) => ({ variantId: r.variantId, quantity: r.quantity })),
    );
    if (shortfalls.length > 0) {
      const byVariant = new Map(resolved.map((r) => [r.variantId, r]));
      const messages = shortfalls.map((s) => {
        const r = byVariant.get(s.variantId);
        const label = r ? r.variant.product.name : `Variant ${s.variantId}`;
        return `${label}${r?.variant.size ? ` size ${r.variant.size}` : ''}: only ${s.available} pair(s) available, you asked for ${s.requested}.`;
      });
      throw new BadRequestException(messages);
    }

    // ─── Stock: RETURN the returned pairs, reserve the replacement pairs ──
    // The returned pairs go back on the shelf BEFORE the transaction, so the
    // point of no return is the commit itself. Reservations roll back if
    // the transaction fails.
    const reservationIds: string[] = [];
    try {
      for (const r of resolved) {
        const reservation = await this.inventoryClient.reserveInventory({
          branchId,
          variantId: r.variantId,
          quantity: r.quantity,
          referenceId: `exchange:${originalOrderId}`,
          createdBy: dto.employeeId,
          expiresAt: new Date(Date.now() + 60 * 60 * 1000).toISOString(),
        });
        reservationIds.push(reservation.id);
      }

      for (const line of dto.lines) {
        const item = preRead.items.find((i) => i.id === line.orderItemId)!;
        const reason = `Exchange${dto.reason?.trim() ? `: ${dto.reason.trim()}` : ''}`;
        await this.inventoryClient.restockForBranch({
          branchId,
          variantId: item.variantId!,
          quantity: line.quantity,
          performedBy: recordedBy,
          reason,
          referenceId: originalOrderId,
        });
      }
    } catch (err) {
      await Promise.allSettled(
        reservationIds.map((id) => this.inventoryClient.releaseReservation(id)),
      );
      if (reservationIds.length > 0) {
        this.logger.error(
          {
            event: 'order.exchange.pre_tx_failure',
            originalOrderId,
            branchId,
            releasedReservations: reservationIds.length,
            error: (err as Error)?.message,
          },
          'Exchange failed before anything was recorded — replacement reservations released, but returned pairs may already have been restocked. An admin must verify shelf counts for this order.',
        );
      }
      throw err;
    }

    // ─── The exchange, recorded ──────────────────────────────────────────
    let replacementOrder: any;
    const exchangedLines: Array<{ orderItemId: string; productName: string; size: string | null; quantity: number }> = [];
    let recordedCreditCents = 0;
    try {
      const outcome = await runSerializable(this.prisma, async (tx) => {
        // Authoritative re-read: status and remaining exchangeable quantity
        // may have changed while the pre-flight was talking to inventory.
        const order = await tx.order.findUnique({
          where: { id: originalOrderId },
          include: { items: true },
        });
        if (
          !order ||
          !canActOnOrderBranch(order.branchId, dto.requestingUserRole, dto.requestingUserBranchId)
        ) {
          throw new NotFoundException(`Order ${originalOrderId} not found`);
        }
        if (order.status !== OrderStatus.APPROVED && order.status !== OrderStatus.COMPLETED) {
          throw new ConflictException(
            `Only a paid sale can be exchanged. This order is ${order.status}.`,
          );
        }

        const byId = new Map(order.items.map((i) => [i.id, i]));
        let credit = 0;
        const validated: Array<{ item: (typeof order.items)[number]; quantity: number }> = [];
        for (const line of dto.lines) {
          const item = byId.get(line.orderItemId);
          if (!item) {
            throw new NotFoundException(`Order ${order.id} has no line ${line.orderItemId}`);
          }
          const remaining = item.quantity - (item.exchangedQuantity ?? 0);
          if (line.quantity > remaining) {
            throw new ConflictException(
              `"${item.productName}${item.size ? ` size ${item.size}` : ''}" — only ${remaining} of ${item.quantity} pair(s) remain exchangeable.`,
            );
          }
          credit += toCents(item.selectedPrice.toString()) * line.quantity;
          validated.push({ item, quantity: line.quantity });
        }

        // Record how much of each original line has now been exchanged.
        for (const { item, quantity } of validated) {
          await tx.orderItem.update({
            where: { id: item.id },
            data: { exchangedQuantity: (item.exchangedQuantity ?? 0) + quantity },
          });
        }

        const replacement = await tx.order.create({
          data: {
            branchId: order.branchId,
            employeeId: dto.employeeId,
            orderType: order.orderType,
            status: OrderStatus.COMPLETED,
            exchangeOfOrderId: order.id,
            subtotal: '0.00',
            total: '0.00',
            vatRate: order.vatRate,
            vatAmount: '0.00',
            discountTotal: '0.00',
            reservationReference: JSON.stringify(reservationIds),
            notes: dto.reason?.trim()
              ? `Exchange for order ${order.id} — ${dto.reason.trim()}`
              : `Exchange for order ${order.id}`,
            items: {
              create: resolved.map((r) => ({
                productId: r.variant.productId,
                variantId: r.variantId,
                variantSku: r.variant.sku,
                size: r.variant.size ?? null,
                productSku: r.variant.sku,
                productName: r.variant.product.name,
                quantity: r.quantity,
                wholesalePrice: r.variant.wholesalePrice,
                retailPrice: r.variant.retailPrice ?? null,
                selectedPrice: '0.00',
                total: '0.00',
              })),
            },
            orderApprovals: {
              create: [
                {
                  approvedBy: recordedBy,
                  previousStatus: OrderStatus.PENDING,
                  newStatus: OrderStatus.COMPLETED,
                  reason: EXCHANGE_COMPLETED_REASON,
                },
              ],
            },
          },
          include: { items: true, orderApprovals: true },
        });

        return { replacement, validated, credit };
      });

      replacementOrder = outcome.replacement;
      recordedCreditCents = outcome.credit;
      for (const { item, quantity } of outcome.validated) {
        exchangedLines.push({
          orderItemId: item.id,
          productName: item.productName,
          size: item.size,
          quantity,
        });
      }
    } catch (err) {
      await Promise.allSettled(
        reservationIds.map((id) => this.inventoryClient.releaseReservation(id)),
      );
      this.logger.error(
        {
          event: 'order.exchange.tx_failed',
          originalOrderId,
          branchId,
          releasedReservations: reservationIds.length,
          error: (err as Error)?.message,
        },
        'Exchange transaction failed — replacement reservations released. Returned pairs were already restocked; an admin must verify shelf counts for this order.',
      );
      throw err;
    }

    // Stock moves after the exchange is safely committed. Reservation
    // completion is idempotent, so a retry after a failure is safe.
    try {
      for (const reservationId of reservationIds) {
        await this.inventoryClient.completeReservation(reservationId);
      }
    } catch (err) {
      this.logger.error(
        {
          event: 'order.exchange.stock_move_failed',
          originalOrderId,
          replacementOrderId: replacementOrder.id,
          reservationIds,
          error: (err as Error)?.message,
        },
        'Exchange recorded and stock returned, but the replacement stock could not be moved',
      );
      throw new ServiceUnavailableException(
        'The exchange is recorded and the returned pairs are back on the shelf, but the replacement stock could not be moved. ' +
          'Do not repeat the exchange. Ask an admin to check the order logs.',
      );
    }

    this.logger.info({
      event: 'order.exchange.completed',
      originalOrderId,
      replacementOrderId: replacementOrder.id,
      branchId,
      recordedBy,
      lines: exchangedLines,
      creditCents: recordedCreditCents,
    });

    this.realtimeClient
      .emitOrderCreated(branchId, replacementOrder)
      .catch((e) =>
        this.logger.warn(
          { event: 'order.exchange.realtime_failed', replacementOrderId: replacementOrder.id, error: e?.message },
          'Failed to emit order.created for the exchange replacement',
        ),
      );

    return {
      exchange: {
        originalOrderId: originalOrderId,
        replacementOrderId: replacementOrder.id,
        credit: centsToDecimal(recordedCreditCents),
        valueExchanged: centsToDecimal(valueCents),
        lines: exchangedLines,
      },
      replacement: replacementOrder,
    };
  }

  private creditCents(
    items: Array<{ id: string; selectedPrice: { toString(): string } }>,
    lines: Array<{ orderItemId: string; quantity: number }>,
  ): number {
    const byId = new Map(items.map((i) => [i.id, i]));
    let credit = 0;
    for (const line of lines) {
      const item = byId.get(line.orderItemId);
      if (item) {
        credit += toCents(item.selectedPrice.toString()) * line.quantity;
      }
    }
    return credit;
  }
}
