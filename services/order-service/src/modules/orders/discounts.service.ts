import { assertNoUnresolvedMpesaAttempt } from '../../common/mpesa-attempt-guard';
import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { OrderStatus, Prisma, PrismaClient } from '@oasis/prisma-order';
import { InjectPinoLogger, PinoLogger } from 'nestjs-pino';
import { PrismaService } from '../../prisma/prisma.service';
import { canActOnOrderBranch, paidCents } from '../../common/order-payments';
import { runSerializable } from '../../common/serializable-transaction.util';
import { centsToDecimal, toCents } from '../../common/order-totals';
import { vatFromInclusiveCents } from '../../common/vat';
import {
  computeDiscounts,
  MAX_DISCOUNT_PERCENT,
  discountCents,
  percentToBasisPoints,
  withinCeiling,
  withinThreshold,
} from '../../common/discounts';
import { DecideDiscountDto, RequestDiscountDto, ReviewDiscountDto, SetThresholdDto } from './dto/discount.dto';

const APPROVER_ROLES = ['SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER'];
const THRESHOLD_ROLES = ['SUPER_ADMIN', 'BRANCH_ADMIN'];
const OPEN_SALE: OrderStatus[] = [OrderStatus.PENDING, OrderStatus.ON_HOLD];

type Tx = Prisma.TransactionClient;

/** Pure-arithmetic errors become 400s with the message, not 500s. */
function asBadRequest<T>(fn: () => T): T {
  try {
    return fn();
  } catch (err) {
    throw new BadRequestException((err as Error).message);
  }
}

@Injectable()
export class DiscountsService {
  constructor(
    @InjectPinoLogger(DiscountsService.name)
    private readonly logger: PinoLogger,
    private readonly prisma: PrismaService,
  ) {}

  /**
   * Asks for a discount on a sale. Inside the branch threshold it applies at
   * once. Above it the discount waits, and payment cannot be taken until
   * a manager or branch admin decides.
   */
  async requestDiscount(orderId: string, dto: RequestDiscountDto) {
    const reason = dto.reason?.trim() ?? '';
    if (reason.length < 3) {
      throw new BadRequestException('Give a reason for the discount (at least 3 characters).');
    }
    if (dto.scope === 'ORDER' && dto.orderItemId) {
      throw new BadRequestException('A whole-sale discount does not take an item.');
    }
    if (dto.scope === 'LINE' && !dto.orderItemId) {
      throw new BadRequestException('A line discount needs the item it applies to.');
    }

    return runSerializable(this.prisma, async (tx) => {
      const order = await tx.order.findUnique({
        where: { id: orderId },
        include: { items: true, discounts: true },
      });
      if (
        !order ||
        !canActOnOrderBranch(order.branchId, dto.requestingUserRole, dto.requestingUserBranchId)
      ) {
        throw new NotFoundException(`Order ${orderId} not found`);
      }
      assertNoUnresolvedMpesaAttempt(order.mpesaStkStatus);
      // POS discount recalculation omits delivery charges and is not the web rewards flow.
      if (order.employeeId === 'web-checkout') throw new ConflictException('Storefront discounts are not available yet');
      if (!OPEN_SALE.includes(order.status)) {
        throw new ConflictException(
          `Discounts can only be added to pending or on-hold sales. This sale is ${order.status}.`,
        );
      }
      if ((await paidCents(tx, order.id)) > 0) {
        throw new ConflictException(
          'Cash has already been taken on this sale, so its total cannot change. Refunds are not available yet.',
        );
      }
      if (order.discounts.some((d) => d.status === 'PENDING')) {
        throw new ConflictException('A discount on this sale is already waiting for approval.');
      }
      // One live discount per whole sale, and one per line. Stacking them would
      // compound on what is already off, which the point of sale does not allow.
      const live = order.discounts.filter((d) => d.status !== 'REJECTED');
      if (dto.scope === 'ORDER' && live.some((d) => d.scope === 'ORDER')) {
        throw new ConflictException('This sale already has a whole-sale discount.');
      }
      if (dto.scope === 'LINE' && live.some((d) => d.scope === 'LINE' && d.orderItemId === dto.orderItemId)) {
        throw new ConflictException('This item already has a discount on this sale.');
      }

      const { basis, cents } = asBadRequest(() => {
        const current = computeDiscounts(
          order.items.map((i) => ({ id: i.id, lineCents: toCents(i.total.toString()) })),
          approvedRequests(order.discounts),
        );
        let basisCents: number;
        if (dto.scope === 'LINE') {
          const item = order.items.find((i) => i.id === dto.orderItemId);
          if (!item) throw new Error('That item is not on this sale.');
          basisCents = toCents(item.total.toString()) - (current.lineDiscounts.get(item.id) ?? 0);
        } else {
          basisCents = toCents(order.total.toString());
        }
        const discount = discountCents(dto.kind, dto.value, basisCents);
        if (discount <= 0) throw new Error('This discount comes to nothing on what it applies to.');
        if (!withinCeiling(discount, basisCents)) {
          throw new Error(`A discount cannot be more than ${MAX_DISCOUNT_PERCENT}% of the price it applies to.`);
        }
        // The whole sale is capped too: a line discount and a sale discount must not stack past the ceiling.
        const requested = {
          id: 'requested',
          scope: dto.scope,
          orderItemId: dto.scope === 'LINE' ? dto.orderItemId ?? null : null,
          kind: dto.kind,
          value: dto.value,
          createdAt: new Date(),
        };
        const sale = computeDiscounts(
          order.items.map((i) => ({ id: i.id, lineCents: toCents(i.total.toString()) })),
          [...approvedRequests(order.discounts), requested],
        );
        if (!withinCeiling(sale.totalDiscountCents, toCents(order.subtotal.toString()))) {
          throw new Error(`Discounts on a sale cannot be more than ${MAX_DISCOUNT_PERCENT}% of its price in total.`);
        }
        return { basis: basisCents, cents: discount };
      });

      const threshold = await this.thresholdFor(tx, order.branchId);
      const inside = withinThreshold(cents, basis, threshold);
      // Review-after branches apply every discount at once; a manager reviews it later.
      const applyNow = inside || threshold.reviewAfter;
      const now = new Date();

      const discount = await tx.orderDiscount.create({
        data: {
          orderId: order.id,
          orderItemId: dto.scope === 'LINE' ? dto.orderItemId : null,
          scope: dto.scope,
          kind: dto.kind,
          value: dto.value,
          amount: centsToDecimal(cents),
          status: applyNow ? 'APPROVED' : 'PENDING',
          withinThreshold: inside,
          reason,
          requestedBy: dto.requestedBy,
          decidedBy: applyNow ? dto.requestedBy : null,
          decidedAt: applyNow ? now : null,
          decisionNote: inside
            ? 'Within the branch discount threshold'
            : threshold.reviewAfter
              ? 'Applied at once.'
              : null,
        },
      });

      if (applyNow) await this.applyTotals(tx, order.id);

      this.logger.info({
        event: 'discount.requested',
        orderId: order.id,
        discountId: discount.id,
        scope: dto.scope,
        amountCents: cents,
        status: discount.status,
        requestedBy: dto.requestedBy,
      });

      return { discount, order: await this.orderSummary(tx, order.id) };
    });
  }

  /** A manager or branch admin approves or rejects a waiting discount. */
  async decideDiscount(discountId: string, dto: DecideDiscountDto) {
    if (!APPROVER_ROLES.includes(dto.requestingUserRole ?? '')) {
      throw new ForbiddenException('Only a manager or branch admin can approve a discount.');
    }
    return runSerializable(this.prisma, async (tx) => {
      const found = await tx.orderDiscount.findUnique({
        where: { id: discountId },
        include: { order: { select: { id: true, branchId: true, status: true, employeeId: true, mpesaStkStatus: true } } },
      });
      if (
        !found ||
        !canActOnOrderBranch(found.order.branchId, dto.requestingUserRole, dto.requestingUserBranchId)
      ) {
        throw new NotFoundException(`Discount ${discountId} not found`);
      }
      if (found.order.employeeId === 'web-checkout') throw new ConflictException('Storefront discounts are not available yet');
      if (found.status !== 'PENDING') {
        throw new ConflictException(`This discount was already ${found.status.toLowerCase()}.`);
      }
      if (dto.decidedBy === found.requestedBy) {
        throw new ForbiddenException("You can't approve a discount you asked for yourself.");
      }
      assertNoUnresolvedMpesaAttempt(found.order.mpesaStkStatus);
      if (!OPEN_SALE.includes(found.order.status)) {
        throw new ConflictException(
          `This sale is ${found.order.status}, so the discount can no longer be decided.`,
        );
      }
      if ((await paidCents(tx, found.orderId)) > 0) {
        throw new ConflictException('Cash has already been taken on this sale, so the discount cannot apply.');
      }

      const claim = await tx.orderDiscount.updateMany({
        where: { id: discountId, status: 'PENDING' },
        data: {
          status: dto.decision,
          decidedBy: dto.decidedBy,
          decidedAt: new Date(),
          decisionNote: dto.decisionNote?.trim() || null,
        },
      });
      if (claim.count !== 1) {
        throw new ConflictException('This discount was just decided by someone else. Refresh and check.');
      }

      if (dto.decision === 'APPROVED') {
        await this.applyTotals(tx, found.orderId);
      }

      this.logger.info({
        event: 'discount.decided',
        discountId,
        orderId: found.orderId,
        decision: dto.decision,
        decidedBy: dto.decidedBy,
      });

      return { discount: await tx.orderDiscount.findUniqueOrThrow({ where: { id: discountId } }), order: await this.orderSummary(tx, found.orderId) };
    });
  }

  /**
   * A manager or branch admin reviews a discount that was applied at once by
   * an employee. The review records that someone has looked at it; it does
   * not change the sale. A reviewer cannot review a discount they applied.
   */
  async reviewDiscount(discountId: string, dto: ReviewDiscountDto) {
    if (!APPROVER_ROLES.includes(dto.requestingUserRole ?? '')) {
      throw new ForbiddenException('Only a manager or branch admin can review a discount.');
    }
    const found = await this.prisma.orderDiscount.findUnique({
      where: { id: discountId },
      include: { order: { select: { branchId: true } } },
    });
    if (
      !found ||
      !canActOnOrderBranch(found.order.branchId, dto.requestingUserRole, dto.requestingUserBranchId)
    ) {
      throw new NotFoundException(`Discount ${discountId} not found`);
    }
    if (!isReviewable(found)) {
      throw new ConflictException('This discount does not need a review.');
    }
    if (dto.reviewedBy === found.requestedBy) {
      throw new ForbiddenException("You can't review a discount you applied yourself.");
    }
    const claim = await this.prisma.orderDiscount.updateMany({
      where: { id: discountId, reviewedAt: null, status: 'APPROVED' },
      data: { reviewedBy: dto.reviewedBy, reviewedAt: new Date(), reviewNote: dto.reviewNote?.trim() || null },
    });
    if (claim.count !== 1) {
      throw new ConflictException('This discount was just reviewed by someone else.');
    }
    this.logger.info({ event: 'discount.reviewed', discountId, orderId: found.orderId, reviewedBy: dto.reviewedBy });
    return this.prisma.orderDiscount.findUniqueOrThrow({ where: { id: discountId } });
  }

  /** Discounts applied at once by an employee that no manager has reviewed yet. */
  async listUnreviewed(scope: { requestingUserRole?: string; requestingUserBranchId?: string; branchId?: string }) {
    const isSuper = scope.requestingUserRole === 'SUPER_ADMIN';
    if (!isSuper && !scope.requestingUserBranchId) {
      throw new ForbiddenException('This account has no branch.');
    }
    const branchId = isSuper ? scope.branchId : scope.requestingUserBranchId;
    const rows = await this.prisma.orderDiscount.findMany({
      where: { status: 'APPROVED', reviewedAt: null, order: branchId ? { branchId } : {} },
      include: { order: { select: { id: true, branchId: true, orderType: true, subtotal: true, total: true, employeeId: true } } },
      orderBy: { createdAt: 'asc' },
      take: 200,
    });
    return rows.filter(isReviewable);
  }

  async listForOrder(orderId: string, scope: { requestingUserRole?: string; requestingUserBranchId?: string }) {
    const order = await this.prisma.order.findUnique({ where: { id: orderId }, select: { branchId: true } });
    if (!order || !canActOnOrderBranch(order.branchId, scope.requestingUserRole, scope.requestingUserBranchId)) {
      throw new NotFoundException(`Order ${orderId} not found`);
    }
    return this.prisma.orderDiscount.findMany({ where: { orderId }, orderBy: { createdAt: 'asc' } });
  }

  /** Discounts waiting for a decision, for the approvals queue. */
  async listPending(scope: { requestingUserRole?: string; requestingUserBranchId?: string; branchId?: string }) {
    const isSuper = scope.requestingUserRole === 'SUPER_ADMIN';
    if (!isSuper && !scope.requestingUserBranchId) {
      throw new ForbiddenException('This account has no branch.');
    }
    const branchId = isSuper ? scope.branchId : scope.requestingUserBranchId;
    return this.prisma.orderDiscount.findMany({
      where: { status: 'PENDING', order: branchId ? { branchId } : {} },
      include: { order: { select: { id: true, branchId: true, orderType: true, subtotal: true, total: true, employeeId: true } } },
      orderBy: { createdAt: 'asc' },
    });
  }

  async getThreshold(branchId: string, scope: { requestingUserRole?: string; requestingUserBranchId?: string }) {
    if (!canActOnOrderBranch(branchId, scope.requestingUserRole, scope.requestingUserBranchId)) {
      throw new ForbiddenException('You can only see your own branch threshold.');
    }
    return this.thresholdFor(this.prisma, branchId);
  }

  async setThreshold(branchId: string, dto: SetThresholdDto) {
    if (!THRESHOLD_ROLES.includes(dto.requestingUserRole ?? '')) {
      throw new ForbiddenException('Only a branch admin can set the discount threshold.');
    }
    if (!canActOnOrderBranch(branchId, dto.requestingUserRole, dto.requestingUserBranchId)) {
      throw new ForbiddenException('You can only set the threshold for your own branch.');
    }
    const maxPercent = asBadRequest(() => parseLimitPercent(dto.maxPercent));
    const maxAmount = asBadRequest(() => parseLimitAmount(dto.maxAmount));

    const reviewAfter = dto.reviewAfter;
    const saved = await this.prisma.branchDiscountThreshold.upsert({
      where: { branchId },
      create: { branchId, maxPercent: dto.maxPercent, maxAmount: dto.maxAmount, updatedBy: dto.updatedBy, reviewAfter: reviewAfter ?? false },
      update: {
        maxPercent: dto.maxPercent,
        maxAmount: dto.maxAmount,
        updatedBy: dto.updatedBy,
        ...(reviewAfter !== undefined ? { reviewAfter } : {}),
      },
    });
    this.logger.info({ event: 'discount.threshold_set', branchId, maxPercent, maxAmount, reviewAfter: saved.reviewAfter, updatedBy: dto.updatedBy });
    return saved;
  }

  // ─── internals ────────────────────────────────────────────────────────────

  /** Brings the order's total, discount total and VAT in line with its approved discounts. */
  private async applyTotals(tx: Tx, orderId: string) {
    const order = await tx.order.findUniqueOrThrow({
      where: { id: orderId },
      include: { items: true, discounts: true },
    });
    const computed = asBadRequest(() =>
      computeDiscounts(
        order.items.map((i) => ({ id: i.id, lineCents: toCents(i.total.toString()) })),
        approvedRequests(order.discounts),
      ),
    );
    const subtotalCents = toCents(order.subtotal.toString());
    const totalCents = subtotalCents - computed.totalDiscountCents;

    await tx.order.update({
      where: { id: orderId },
      data: {
        discountTotal: centsToDecimal(computed.totalDiscountCents),
        total: centsToDecimal(totalCents),
        vatAmount: centsToDecimal(vatFromInclusiveCents(totalCents, Number(order.vatRate.toString()))),
      },
    });
    for (const d of order.discounts) {
      if (d.status !== 'APPROVED') continue;
      const cents = computed.amounts.get(d.id) ?? 0;
      if (toCents(d.amount.toString()) !== cents) {
        await tx.orderDiscount.update({ where: { id: d.id }, data: { amount: centsToDecimal(cents) } });
      }
    }
  }

  private async thresholdFor(db: PrismaClient | Tx, branchId: string) {
    const row = await db.branchDiscountThreshold.findUnique({ where: { branchId } });
    if (!row) {
      return { maxPercent: '0', maxAmount: '0', maxPercentBp: 0, maxAmountCents: 0, reviewAfter: false, isDefault: true };
    }
    return {
      maxPercent: row.maxPercent.toString(),
      maxAmount: row.maxAmount.toString(),
      maxPercentBp: Math.round(Number(row.maxPercent.toString()) * 100),
      maxAmountCents: toCents(row.maxAmount.toString()),
      reviewAfter: row.reviewAfter,
      isDefault: false,
    };
  }

  private async orderSummary(tx: Tx, orderId: string) {
    const o = await tx.order.findUniqueOrThrow({ where: { id: orderId } });
    return {
      id: o.id,
      status: o.status,
      subtotal: o.subtotal.toString(),
      discountTotal: o.discountTotal.toString(),
      total: o.total.toString(),
      vatAmount: o.vatAmount.toString(),
    };
  }
}

/** Applied at once by the employee who asked for it, and not yet reviewed. */
function isReviewable(d: { status: string; reviewedAt: Date | null; requestedBy: string; decidedBy: string | null }) {
  return d.status === 'APPROVED' && d.reviewedAt === null && d.decidedBy === d.requestedBy;
}

function approvedRequests(discounts: Array<{ id: string; scope: 'LINE' | 'ORDER'; orderItemId: string | null; kind: 'PERCENT' | 'AMOUNT'; value: { toString(): string }; status: string; createdAt: Date }>) {
  return discounts
    .filter((d) => d.status === 'APPROVED')
    .map((d) => ({
      id: d.id,
      scope: d.scope,
      orderItemId: d.orderItemId,
      kind: d.kind,
      value: d.value.toString(),
      createdAt: d.createdAt,
    }));
}

/** 0 is allowed here: it means every discount needs approval. */
function parseLimitPercent(value: string): number {
  if (!/^\d{1,3}(\.\d{1,2})?$/.test(value.trim())) {
    throw new Error(`Maximum percent must be a number with up to 2 decimals, got "${value}"`);
  }
  const n = Number(value);
  if (n > MAX_DISCOUNT_PERCENT) {
    throw new Error(`Maximum percent cannot be more than ${MAX_DISCOUNT_PERCENT}%, the hard ceiling on any discount`);
  }
  return Math.round(n * 100);
}

function parseLimitAmount(value: string): number {
  if (!/^\d{1,9}(\.\d{1,2})?$/.test(value.trim())) {
    throw new Error(`Maximum amount must be a KES amount with up to 2 decimals, got "${value}"`);
  }
  return Math.round(Number(value) * 100);
}
