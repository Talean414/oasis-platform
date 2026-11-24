import { Prisma, PrismaClient } from '@oasis/prisma-order';

const MAX_RETRIES = 3;

// Runs `fn` inside a SERIALIZABLE transaction, retrying on Postgres
// serialization conflicts (Prisma error P2034). This keeps a "read
// availability, then write" sequence safe under concurrent requests without
// introducing raw SQL row-locking into an otherwise ORM-only codebase — the
// read and the write both happen inside the same transaction, so Postgres
// itself aborts one side of any conflicting pair instead of letting both
// succeed against a stale read.
export async function runSerializable<T>(
  prisma: PrismaClient,
  fn: (tx: Prisma.TransactionClient) => Promise<T>,
): Promise<T> {
  for (let attempt = 1; ; attempt++) {
    try {
      return await prisma.$transaction(fn, {
        isolationLevel: Prisma.TransactionIsolationLevel.Serializable,
      });
    } catch (err) {
      // With the PostgreSQL adapter, raw SQL serialization conflicts arrive
      // as P2010 with SQLSTATE 40001 nested in driverAdapterError.cause.
      const rawCause = (err as { meta?: { driverAdapterError?: { cause?: { originalCode?: string; kind?: string } } } })?.meta?.driverAdapterError?.cause;
      const isSerializationConflict =
        err instanceof Prisma.PrismaClientKnownRequestError &&
        (err.code === 'P2034' || (err.code === 'P2010' && rawCause?.originalCode === '40001' && rawCause.kind === 'TransactionWriteConflict'));
      if (!isSerializationConflict || attempt >= MAX_RETRIES) throw err;
      await new Promise((resolve) => setTimeout(resolve, 25 * attempt));
    }
  }
}
