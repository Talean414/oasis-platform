import { Prisma, PrismaClient } from '@oasis/prisma-order';
import { toCents } from './order-totals';

type Db = PrismaClient | Prisma.TransactionClient;

/** Sum of cash applied to an order so far, in integer cents. */
export async function paidCents(db: Db, orderId: string): Promise<number> {
  const agg = await db.orderPayment.aggregate({
    where: { orderId },
    _sum: { amountApplied: true },
  });
  const sum = agg._sum.amountApplied;
  return sum === null ? 0 : toCents(sum.toString());
}

/** Same branch rule the approvals use: SUPER_ADMIN or the order's own branch. */
export function canActOnOrderBranch(
  orderBranchId: string,
  requestingUserRole?: string,
  requestingUserBranchId?: string,
): boolean {
  return (
    requestingUserRole === 'SUPER_ADMIN' ||
    (!!requestingUserBranchId && requestingUserBranchId === orderBranchId)
  );
}
