import { assertNoUnresolvedMpesaAttempt } from '../../../common/mpesa-attempt-guard';
import {
  BadRequestException,
  ConflictException,
  ServiceUnavailableException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { OrderStatus } from '@oasis/prisma-order';
import { InjectPinoLogger, PinoLogger } from 'nestjs-pino';
import { InventoryClientService } from '../../../common/clients/inventory-client.service';
import { RealtimeClientService } from '../../../common/clients/realtime-client.service';
import { PrismaService } from '../../../prisma/prisma.service';
import { CreateOrderDto } from '../dto/create-order.dto';
import { RecordPaymentDto } from '../dto/record-payment.dto';
import { runSerializable } from '../../../common/serializable-transaction.util';
import {
  applyCashTender,
  balanceDueDecimal,
  parseKesToCents,
} from '../../../common/cash-tender';
import { canActOnOrderBranch, paidCents } from '../../../common/order-payments';
import { SALE_COMPLETE_REASON, SALE_COMPLETED_REASON } from '../../../common/order-status';
import { retailFloorPrice } from '../../../common/price-floor';
import { toCents } from '../../../common/order-totals';
import { DEFAULT_VAT_RATE_PERCENT, vatFromInclusiveCents } from '../../../common/vat';
import { buildReceipt, receiptBusinessFromEnv } from '../../../common/receipt';
import {
  centsToDecimal,
  lineTotalCents,
  subtotalCents,
} from '../../../common/order-totals';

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
    // 1. Resolve authoritative prices from inventory-service — never trust
    // client-submitted prices blindly. WHOLESALE charges the server price.
    // RETAIL is negotiable between employee and customer (D1, 2026-11-20):
    // the employee may charge anywhere in [50% of listed, listed] with no
    // approval. Below the floor the sale is refused outright — anything below
    // must go through the admin-approved discount flow instead.
    const priceChanges: Array<{ productName: string; size: string | null; shownPrice: number; currentPrice: number }> = [];
    const floorViolations: Array<{ productName: string; size: string | null; listed: number; charged: number; floor: number }> = [];
    const aboveList: Array<{ productName: string; size: string | null; listed: number; charged: number }> = [];
    const overrides: Array<{ productName: string; size: string | null; variantId: string; listed: number; charged: number; delta: number; reason: string | null }> = [];
    const resolvedItems = await Promise.all(
      dto.items.map(async (item) => {
        const variantId = item.variantId ?? item.productId;
        const variant = await this.inventoryClientService.getVariant(variantId);
        const wholesale = Number(variant.wholesalePrice);
        const retail =
          variant.retailPrice === null || variant.retailPrice === undefined
            ? null
            : Number(variant.retailPrice);

        if (dto.orderType === 'WHOLESALE') {
          const serverPrice = wholesale;
          // A price the point of sale is showing must be the price charged. If it has
          // changed, refuse the sale (below) rather than charge something silently.
          if (Math.abs(serverPrice - item.selectedPrice) > 0.01) {
            priceChanges.push({
              productName: item.productName,
              size: item.size ?? null,
              shownPrice: item.selectedPrice,
              currentPrice: serverPrice,
            });
          }
          return {
            ...item,
            variantId,
            wholesalePrice: wholesale,
            retailPrice: retail,
            selectedPrice: serverPrice,
            overrideReason: null as string | null,
          };
        }

        // RETAIL — negotiable down to the 50%-of-listed floor (D1).
        if (retail === null || !(retail > 0)) {
          throw new BadRequestException(
            `Product "${item.productName}" has no retail price set — an admin must set one before it can be sold at retail.`,
          );
        }
        const listed = retail;
        const charged = item.selectedPrice;
        const floor = retailFloorPrice(listed);

        if (charged > listed + 0.01) {
          aboveList.push({ productName: item.productName, size: item.size ?? null, listed, charged });
        } else if (charged < floor - 0.005) {
          floorViolations.push({ productName: item.productName, size: item.size ?? null, listed, charged, floor });
        } else if (Math.abs(charged - listed) > 0.005) {
          overrides.push({
            productName: item.productName,
            size: item.size ?? null,
            variantId,
            listed,
            charged,
            delta: listed - charged,
            reason: item.overrideReason?.trim() ? item.overrideReason.trim() : null,
          });
        }

        return {
          ...item,
          variantId,
          wholesalePrice: wholesale,
          retailPrice: listed,
          selectedPrice: charged,
          overrideReason: item.overrideReason?.trim() ? item.overrideReason.trim() : null,
        };
      }),
    );

    if (floorViolations.length > 0) {
      const list = floorViolations
        .map(
          (v) =>
            `${v.productName}${v.size ? ` (size ${v.size})` : ''}: KES ${v.charged} is below the 50% floor (KES ${v.floor}). ` +
            `Charge at least ${v.floor}, or use an admin-approved discount for anything below the floor.`,
        )
        .join('; ');
      this.logger.warn({ event: 'order.price_below_floor', floorViolations }, 'Sale refused: charged price below the 50%-of-listed floor');
      throw new BadRequestException(`Below the 50% floor — ${list}`);
    }

    if (aboveList.length > 0) {
      const list = aboveList
        .map(
          (v) =>
            `${v.productName}${v.size ? ` (size ${v.size})` : ''}: KES ${v.charged} is above the listed retail price (KES ${v.listed}).`,
        )
        .join('; ');
      this.logger.warn({ event: 'order.price_above_list', aboveList }, 'Sale refused: charged price above listed retail');
      throw new BadRequestException(`Above the listed price — ${list}`);
    }

    if (priceChanges.length > 0) {
      this.logger.warn({ event: 'order.price_changed', priceChanges }, 'Sale refused: prices changed since they were shown in the employee app');
      const list = priceChanges
        .map((c) => `${c.productName}${c.size ? ` (${c.size})` : ''} now ${centsToDecimal(Math.round(c.currentPrice * 100))} KES, was ${centsToDecimal(Math.round(c.shownPrice * 100))} KES`)
        .join('; ');
      throw new ConflictException(`Prices have changed: ${list}. Refresh the cart and check the prices before charging.`);
    }

    // 2. Calculate subtotal from resolved (server-truth) prices, in integer
    // cents so the sum is exact.
    const subtotalInCents = subtotalCents(resolvedItems);
    const subtotal = centsToDecimal(subtotalInCents);

    // 3. Re-validate the wholesale pairing rule server-side. The employee
    // app already checks this client-side, but that check fails open on
    // error — this is the real enforcement point, and it fails closed.
    if (dto.orderType === 'WHOLESALE') {
      const basketsByProduct = new Map<
        string,
        { variantId: string; quantity: number }[]
      >();
      for (const item of resolvedItems) {
        const basket = basketsByProduct.get(item.productId) ?? [];
        basket.push({ variantId: item.variantId, quantity: item.quantity });
        basketsByProduct.set(item.productId, basket);
      }

      for (const [productId, basket] of basketsByProduct) {
        const result = await this.inventoryClientService.validatePairing(
          productId,
          dto.branchId,
          basket,
        );
        if (!result.valid) {
          throw new BadRequestException(
            `Pairing rule violation: ${result.errors.join('; ')}`,
          );
        }
      }
    }

    // 4. Check stock availability for every item up front, in one pass — this
    // is what lets a rejection tell the employee exactly which size(s) are
    // short and by how much, instead of failing on the first insufficient
    // item and leaving the rest unknown until they resubmit.
    const shortfalls = await this.inventoryClientService.checkAvailability(
      dto.branchId,
      resolvedItems.map((item) => ({ variantId: item.variantId, quantity: item.quantity })),
    );
    if (shortfalls.length > 0) {
      const byVariant = new Map(resolvedItems.map((item) => [item.variantId, item]));
      const messages = shortfalls.map((s) => {
        const item = byVariant.get(s.variantId);
        const label = item
          ? `${item.productName}${item.size ? ` size ${item.size}` : ''}`
          : `Variant ${s.variantId}`;
        if (s.available <= 0) {
          return `${label}: out of stock — remove this size or check with the warehouse for restock.`;
        }
        return (
          `${label}: only ${s.available} pair${s.available === 1 ? '' : 's'} available, ` +
          `you requested ${s.requested} — reduce the quantity to ${s.available} or fewer, ` +
          `or remove this size.`
        );
      });
      throw new BadRequestException(messages);
    }

    // 5. Reserve inventory for each item — rollback on partial failure.
    const reservationIds: string[] = [];
    try {
      for (const item of resolvedItems) {
        const reservation = await this.inventoryClientService.reserveInventory({
          branchId: dto.branchId,
          // ReservationsService now expects variantId (not productId).
          variantId: item.variantId,
          quantity: item.quantity,
          referenceId: `pending:${dto.branchId}:${Date.now()}`,
          createdBy: dto.employeeId,
          // A pending order sits in the admin review queue until someone
          // acts on it — that can be hours or days, not minutes. This used
          // to be 15 minutes, which meant the stock hold silently expired
          // (via the cron in reservations.service.ts) before most orders
          // ever got reviewed, making every Approve/Reject/Hold fail with
          // "Reservation not active". 30 days comfortably covers normal
          // review turnaround; completeReservation/releaseReservation are
          // also now resilient to a hold that expired anyway.
          expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        });
        reservationIds.push(reservation.id);
      }
    } catch (err) {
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
      throw err;
    }

    // 6. Create order in DB
    let order: any;
    try {
      order = await this.prisma.order.create({
        data: {
          branchId: dto.branchId,
          employeeId: dto.employeeId,
          orderType: dto.orderType,
          subtotal,
          total: subtotal,
          // Prices are VAT-inclusive: VAT is extracted from the total, not added.
          vatRate: DEFAULT_VAT_RATE_PERCENT,
          vatAmount: centsToDecimal(vatFromInclusiveCents(subtotalInCents, DEFAULT_VAT_RATE_PERCENT)),
          status: OrderStatus.PENDING,
          reservationReference: JSON.stringify(reservationIds),
          notes: dto.notes,
          items: {
            create: resolvedItems.map((item) => ({
              productId: item.productId,
              variantId:  item.variantId  ?? null,
              variantSku: item.variantSku ?? null,
              size:       item.size       ?? null,
              productSku: item.productSku ?? item.variantSku ?? '',
              productName: item.productName,
              quantity: item.quantity,
              wholesalePrice: item.wholesalePrice,
              retailPrice: item.retailPrice ?? null,
              selectedPrice: item.selectedPrice,
              overrideReason: (item as { overrideReason?: string | null }).overrideReason ?? null,
              total: centsToDecimal(lineTotalCents(item)),
            })),
          },
        },
        include: { items: true },
      });
    } catch (err) {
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

    for (const o of overrides) {
      this.logger.info(
        {
          event: 'price.override',
          orderId: order.id,
          branchId: dto.branchId,
          employeeId: dto.employeeId,
          variantId: o.variantId,
          productName: o.productName,
          size: o.size,
          listedPrice: o.listed,
          chargedPrice: o.charged,
          delta: o.delta,
          reason: o.reason,
        },
        'Retail price negotiated below the listed price',
      );
    }

    this.logger.info({
      event: 'order.created',
      orderId: order.id,
      branchId: dto.branchId,
      employeeId: dto.employeeId,
      total: subtotal,
      itemCount: dto.items.length,
    });

    // 7. Emit realtime event — fire-and-forget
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
    employeeId?: string;
    status?: OrderStatus;
    since?: string;
    limit?: number;
    offset?: number;
  }) {
    const { branchId, employeeId, status, since, limit = 50, offset = 0 } = params;

    const where = {
      ...(branchId ? { branchId } : {}),
      ...(employeeId ? { employeeId } : {}),
      ...(status ? { status } : {}),
      ...(since ? { createdAt: { gte: new Date(since) } } : {}),
    };

    const [orders, total] = await Promise.all([
      this.prisma.order.findMany({
        where,
        include: { items: true, payments: true },
        orderBy: { createdAt: 'desc' },
        take: limit,
        skip: offset,
      }),
      this.prisma.order.count({ where }),
    ]);

    return { orders: orders.map(withPaymentSummary), total };
  }

  // ─── Payments (cash, S4) ───────────────────────────────────────────────────

  /**
   * Records a cash tender against an order, like a register: applies only what is
   * still owed, and returns any excess as change. The whole read-check-write
   * runs serializable, so two employees tendering against the same order can't overpay it.
   */
  async recordCashPayment(orderId: string, dto: RecordPaymentDto) {
    let tenderedCents: number;
    try {
      tenderedCents = parseKesToCents(dto.amountTendered);
    } catch (err) {
      throw new BadRequestException((err as Error).message);
    }

    return this.recordTender(orderId, {
      method: 'CASH',
      tenderedCents,
      recordedBy: dto.recordedBy,
      requestingUserRole: dto.requestingUserRole,
      requestingUserBranchId: dto.requestingUserBranchId,
    });
  }

  /**
   * Shared tender pipeline for CASH and (via the verified M-Pesa callback)
   * MPESA payments. Exactly-once money movement: the whole read-check-write
   * runs serializable and the amount applied is capped at the balance still
   * owed.
   *
   * allowChange=false (M-Pesa): change is never paid out — if the requested
   * amount exceeds the balance at callback time (another tender landed first),
   * the excess is applied nowhere and logged loudly for manual reconciliation
   * against the M-Pesa statement. M-Pesa payments cannot hand out cash.
   */
  async recordTender(
    orderId: string,
    input: {
      method: 'CASH' | 'MPESA';
      tenderedCents: number;
      recordedBy: string;
      requestingUserRole?: string;
      requestingUserBranchId?: string;
      allowChange?: boolean;
      // True only for system-initiated tenders (the M-Pesa callback), which
      // carry no user JWT. Branch scoping exists to stop one branch touching
      // another branch's sale; a verified callback is not a user at all.
      systemAction?: boolean;
    },
  ) {
    const tenderedCents = input.tenderedCents;
    const allowChange = input.allowChange ?? input.method === 'CASH';
    const dto = {
      recordedBy: input.recordedBy,
      requestingUserRole: input.requestingUserRole,
      requestingUserBranchId: input.requestingUserBranchId,
    };

    const outcome = await runSerializable(this.prisma, async (tx) => {
      const order = await tx.order.findUnique({ where: { id: orderId } });
      if (!order) {
        throw new NotFoundException(`Order ${orderId} not found`);
      }
      // Web checkout has not integrated payment, stock-expiry or delivery accounting.
      // Never let the generic till path bypass those unfinished safeguards.
      if (order.employeeId === 'web-checkout') throw new ConflictException('Storefront payment is not available yet');
      if (
        !input.systemAction &&
        !canActOnOrderBranch(order.branchId, dto.requestingUserRole, dto.requestingUserBranchId)
      ) {
        throw new ForbiddenException('Cannot take payment on an order belonging to another branch');
      }
      if (!input.systemAction) assertNoUnresolvedMpesaAttempt(order.mpesaStkStatus);
      if (order.status !== OrderStatus.PENDING && order.status !== OrderStatus.ON_HOLD) {
        throw new ConflictException(
          input.method === 'CASH'
            ? `Payments can only be taken on pending or on-hold orders. This order is ${order.status}.`
            : `M-Pesa payments can only land on pending or on-hold orders. This order is ${order.status}.`,
        );
      }

      const totalCents = toCents(order.total.toString());
      const alreadyPaidCents = await paidCents(tx, order.id);
      if (totalCents - alreadyPaidCents <= 0) {
        throw new ConflictException('This order is already fully paid.');
      }

      // A discount waiting for approval would change the total, so payment
      // waits for the decision before taking money.
      const waiting = await tx.orderDiscount.findFirst({ where: { orderId: order.id, status: 'PENDING' } });
      if (waiting) {
        throw new ConflictException(
          'A discount on this sale is waiting for manager approval. Payment can be taken once it is decided.',
        );
      }

      const { appliedCents, changeCents, balanceAfterCents } = applyCashTender({
        totalCents,
        paidCents: alreadyPaidCents,
        tenderedCents,
      });

      // M-Pesa never hands out change. When the request exceeds the balance
      // (another tender landed first), the excess is applied nowhere; it must
      // be reconciled against the M-Pesa statement by hand.
      const changeGivenCents = allowChange ? changeCents : 0;
      if (input.method === 'MPESA' && changeCents > 0) {
        this.logger.error(
          {
            event: 'mpesa.overpayment',
            orderId: order.id,
            branchId: order.branchId,
            tenderedCents,
            appliedCents,
            excessCents: changeCents,
          },
          'M-Pesa payment exceeds the outstanding balance — excess not applied; reconcile against the M-Pesa statement',
        );
      }

      const payment = await tx.orderPayment.create({
        data: {
          orderId: order.id,
          method: input.method,
          amountTendered: centsToDecimal(tenderedCents),
          amountApplied: centsToDecimal(appliedCents),
          changeGiven: centsToDecimal(changeGivenCents),
          recordedBy: dto.recordedBy,
        },
      });

      this.logger.info({
        event: 'order.payment.recorded',
        orderId: order.id,
        method: input.method,
        appliedCents,
        changeCents: changeGivenCents,
        balanceAfterCents,
        recordedBy: dto.recordedBy,
      });

      // Supermarket model: once the balance is cleared the sale is complete.
      // The employee who took the money finalises it in the same transaction, so
      // no admin click is needed. Admin reviews by exception, not per sale.
      let status: OrderStatus = order.status;
      let finalised = false;
      let reservationIds: string[] = [];
      if (balanceAfterCents === 0) {
        const claim = await tx.order.updateMany({
          where: { id: order.id, status: order.status },
          data: { status: OrderStatus.APPROVED },
        });
        if (claim.count !== 1) {
          throw new ConflictException(
            'This order was just changed by someone else. Refresh and try again.',
          );
        }
        await tx.orderApproval.create({
          data: {
            orderId: order.id,
            approvedBy: dto.recordedBy,
            previousStatus: order.status,
            newStatus: OrderStatus.APPROVED,
            reason: SALE_COMPLETED_REASON,
          },
        });
        status = OrderStatus.APPROVED;
        finalised = true;
        reservationIds = JSON.parse(order.reservationReference ?? '[]');
      }

      return {
        payment,
        change: centsToDecimal(changeGivenCents),
        finalised,
        branchId: order.branchId,
        reservationIds,
        order: {
          id: order.id,
          status,
          total: order.total,
          amountPaid: centsToDecimal(alreadyPaidCents + appliedCents),
          balanceDue: balanceDueDecimal(totalCents, alreadyPaidCents + appliedCents),
        },
      };
    });

    // Stock moves after the money is safely committed. Each reservation call is
    // idempotent, so a retry after a failure is safe. If stock cannot move, the
    // sale stays APPROVED and the reservation IDs are logged for review. The
    // the app is told so it doesn't re-take the payment.
    if (outcome.finalised) {
      try {
        for (const reservationId of outcome.reservationIds) {
          await this.inventoryClientService.completeReservation(reservationId);
        }
      } catch (err) {
        this.logger.error(
          {
            event: 'order.payment.stock_move_failed',
            orderId,
            reservationIds: outcome.reservationIds,
            error: (err as Error)?.message,
          },
          'Sale completed and paid, but stock could not be fully moved',
        );
        throw new ServiceUnavailableException(
          'Payment recorded and the sale is complete, but stock could not be updated. ' +
            'Do not take payment again. Ask an admin to check the order logs.',
        );
      }
    }

    // Stock has moved, so the sale is complete. The completion is its own
    // guarded write. If it fails after stock moved, the sale stays APPROVED and
    // is logged for review; the money and the stock are already right.
    const saleComplete = outcome.finalised ? await this.markSaleComplete(orderId, dto.recordedBy) : false;

    if (outcome.finalised) {
      // Fire-and-forget, like the approval path. Screens refresh from the
      // realtime event, and a missed event is not a money problem.
      const status = saleComplete ? OrderStatus.COMPLETED : OrderStatus.APPROVED;
      this.realtimeClientService
        .emitOrderStatusUpdate(outcome.branchId, status as any, {
          orderId,
          status,
          total: outcome.order.total,
        })
        .catch((err: unknown) =>
          this.logger.warn(
            { event: 'order.payment.realtime_failed', orderId, error: (err as Error)?.message },
            'Failed to emit order status update',
          ),
        );
    }

    return {
      payment: outcome.payment,
      change: outcome.change,
      order: {
        ...outcome.order,
        status: saleComplete ? OrderStatus.COMPLETED : outcome.order.status,
      },
    };
  }

  /**
   * APPROVED → COMPLETED once stock has moved. Guarded on APPROVED, so a retry
   * cannot complete a sale twice. Returns false (and logs) if the write fails.
   */
  private async markSaleComplete(orderId: string, completedBy: string): Promise<boolean> {
    try {
      const claim = await this.prisma.order.updateMany({
        where: { id: orderId, status: OrderStatus.APPROVED },
        data: { status: OrderStatus.COMPLETED },
      });
      if (claim.count !== 1) return false;
      await this.prisma.orderApproval.create({
        data: {
          orderId,
          approvedBy: completedBy,
          previousStatus: OrderStatus.APPROVED,
          newStatus: OrderStatus.COMPLETED,
          reason: SALE_COMPLETE_REASON,
        },
      });
      return true;
    } catch (err) {
      this.logger.error(
        { event: 'order.sale_complete_failed', orderId, error: (err as Error)?.message },
        'Stock moved but the sale could not be marked complete; it stays APPROVED for review',
      );
      return false;
    }
  }

  // ─── Audit (admin, by exception) ───────────────────────────────────────────

  /**
   * What happened in a window, for an admin: completed sales, voids, holds,
   * manual approvals (the exceptions), and cash taken per employee.
   * Admins see their own branch; SUPER_ADMIN may pass a branchId or see all.
   */
  async getAudit(params: {
    branchId?: string;
    from?: string;
    to?: string;
    requestingUserRole?: string;
    requestingUserBranchId?: string;
  }) {
    const isSuper = params.requestingUserRole === 'SUPER_ADMIN';
    if (!isSuper && !params.requestingUserBranchId) {
      throw new ForbiddenException('This account has no branch, so it cannot view an audit.');
    }
    const branchId = isSuper ? params.branchId : params.requestingUserBranchId;

    const to = parseAuditDate(params.to) ?? new Date();
    const from = parseAuditDate(params.from) ?? new Date(to.getTime() - 24 * 3600 * 1000);
    if (from > to) {
      throw new BadRequestException('"from" must be earlier than "to".');
    }

    const EVENT_LIMIT = 1000;
    const branchWhere = branchId ? { branchId } : {};

    const [events, payments] = await Promise.all([
      this.prisma.orderApproval.findMany({
        where: { createdAt: { gte: from, lte: to }, order: branchWhere },
        include: { order: { select: { id: true, branchId: true, orderType: true, total: true, employeeId: true } } },
        orderBy: { createdAt: 'desc' },
        take: EVENT_LIMIT,
      }),
      this.prisma.orderPayment.findMany({
        where: { createdAt: { gte: from, lte: to }, order: branchWhere },
        select: { recordedBy: true, amountTendered: true, amountApplied: true, changeGiven: true },
      }),
    ]);

    // Cash taken in the window, per employee. This is the daily cash record.
    // NOTE: the JSON key in the response stays `byCashier` for API compatibility
    // (the admin panel reads it). Do NOT rename without migrating the admin app.
    let tenderedCents = 0;
    let appliedCents = 0;
    let changeCents = 0;
    const byCashier = new Map<string, { paymentCount: number; appliedCents: number }>();
    for (const p of payments) {
      const applied = toCents(p.amountApplied.toString());
      tenderedCents += toCents(p.amountTendered.toString());
      appliedCents += applied;
      changeCents += toCents(p.changeGiven.toString());
      const row = byCashier.get(p.recordedBy) ?? { paymentCount: 0, appliedCents: 0 };
      row.paymentCount += 1;
      row.appliedCents += applied;
      byCashier.set(p.recordedBy, row);
    }

    const sales: Array<Record<string, unknown>> = [];
    const voids: Array<Record<string, unknown>> = [];
    const holds: Array<Record<string, unknown>> = [];
    const exceptions: Array<Record<string, unknown>> = [];
    let salesCents = 0;
    let voidCents = 0;

    for (const e of events) {
      const o = e.order;
      const base = {
        at: e.createdAt,
        orderId: o.id,
        branchId: o.branchId,
        orderType: o.orderType,
        total: o.total.toString(),
        by: e.approvedBy,
        reason: e.reason ?? null,
      };

      if (e.newStatus === OrderStatus.APPROVED) {
        const automatic = e.reason === SALE_COMPLETED_REASON;
        salesCents += toCents(o.total.toString());
        sales.push({ ...base, automatic, previousStatus: e.previousStatus });
        if (!automatic) {
          exceptions.push({ ...base, kind: 'MANUAL_APPROVAL' });
        }
      } else if (e.newStatus === OrderStatus.REJECTED || e.newStatus === OrderStatus.CANCELLED) {
        voidCents += toCents(o.total.toString());
        voids.push({ ...base, newStatus: e.newStatus, previousStatus: e.previousStatus });
        exceptions.push({ ...base, kind: 'VOID' });
      } else if (e.newStatus === OrderStatus.ON_HOLD) {
        holds.push({ ...base });
      }
    }

    return {
      range: { from, to },
      branchId: branchId ?? null,
      summary: {
        salesCount: sales.length,
        salesTotal: centsToDecimal(salesCents),
        cashTendered: centsToDecimal(tenderedCents),
        cashApplied: centsToDecimal(appliedCents),
        changeGiven: centsToDecimal(changeCents),
        voidCount: voids.length,
        voidTotal: centsToDecimal(voidCents),
        holdCount: holds.length,
        exceptionCount: exceptions.length,
        byCashier: [...byCashier.entries()].map(([employeeId, v]) => ({
          employeeId,
          paymentCount: v.paymentCount,
          amountApplied: centsToDecimal(v.appliedCents),
        })),
      },
      sales,
      voids,
      holds,
      exceptions,
      truncated: events.length >= EVENT_LIMIT,
    };
  }

  /** Receipt for a complete sale. Same branch scope as getOrder. */
  async getReceipt(
    orderId: string,
    scope: { requestingUserRole?: string; requestingUserBranchId?: string },
  ) {
    const order = await this.prisma.order.findUnique({
      where: { id: orderId },
      include: { items: true, payments: true },
    });
    if (
      !order ||
      !canActOnOrderBranch(order.branchId, scope.requestingUserRole, scope.requestingUserBranchId)
    ) {
      throw new NotFoundException(`Order ${orderId} not found`);
    }
    if (order.status !== OrderStatus.APPROVED && order.status !== OrderStatus.COMPLETED) {
      throw new ConflictException(
        `A receipt is issued once a sale is complete. This order is ${order.status}.`,
      );
    }
    // The till receipt has no delivery line and cannot establish the delivery
    // VAT treatment. Do not issue a misleading receipt for unfinished web orders.
    if (order.employeeId === 'web-checkout') throw new ConflictException('Storefront receipts are not available yet');
    return buildReceipt(order, receiptBusinessFromEnv());
  }

  /** One order with its items and payments. Callers outside the order's branch get a 404. */
  async getOrder(
    orderId: string,
    scope: { requestingUserRole?: string; requestingUserBranchId?: string },
  ) {
    const order = await this.prisma.order.findUnique({
      where: { id: orderId },
      include: { items: true, payments: true, discounts: true },
    });
    if (
      !order ||
      !canActOnOrderBranch(order.branchId, scope.requestingUserRole, scope.requestingUserBranchId)
    ) {
      throw new NotFoundException(`Order ${orderId} not found`);
    }
    return withPaymentSummary(order);
  }
}

// Adds amountPaid and balanceDue to an order from its payments.
function withPaymentSummary<
  T extends { total: { toString(): string }; payments: { amountApplied: { toString(): string } }[] },
>(order: T) {
  const totalCents = toCents(order.total.toString());
  const paid = order.payments.reduce(
    (sum, p) => sum + toCents(p.amountApplied.toString()),
    0,
  );
  return {
    ...order,
    amountPaid: centsToDecimal(paid),
    balanceDue: balanceDueDecimal(totalCents, paid),
  };
}

function parseAuditDate(value?: string): Date | undefined {
  if (!value) return undefined;
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) {
    throw new BadRequestException(`Invalid date: ${value}. Use an ISO date such as 2026-11-16T00:00:00Z.`);
  }
  return d;
}
