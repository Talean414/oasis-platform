import { StorefrontSettlementRecoveryService } from './storefront-settlement-recovery.service';

const job = (n: number) => ({ orderId: `00000000-0000-4000-8000-${String(n).padStart(12, '0')}`, createdAt: new Date('2026-01-01T00:00:00Z') });

describe('unregistered storefront settlement recovery', () => {
  it('continues past failed jobs and retries on a later scan', async () => {
    const query = jest.fn().mockResolvedValueOnce([job(1), job(2)]).mockResolvedValueOnce([job(1)]);
    const settle = jest.fn().mockRejectedValueOnce(new Error('sensitive provider response')).mockResolvedValue(undefined);
    const worker = new StorefrontSettlementRecoveryService({ $queryRaw: query } as any, { settle } as any);
    expect(await worker.runOnce()).toEqual({ skipped: false, attempts: 2, errors: 1 });
    expect(settle.mock.calls.map((args) => args[0])).toEqual([job(1).orderId, job(2).orderId]);
    expect(await worker.runOnce()).toEqual({ skipped: false, attempts: 1, errors: 0 });
    expect(settle).toHaveBeenCalledTimes(3);
  });

  it('advances the cursor after a full batch including errors, then resets at the end', async () => {
    const batch = Array.from({ length: 50 }, (_, index) => job(index + 1));
    const query = jest.fn().mockResolvedValueOnce(batch).mockResolvedValueOnce([]).mockResolvedValueOnce([]);
    const settle = jest.fn().mockRejectedValueOnce(new Error('failed')).mockResolvedValue(undefined);
    const worker = new StorefrontSettlementRecoveryService({ $queryRaw: query } as any, { settle } as any);
    await worker.runOnce(); await worker.runOnce(); await worker.runOnce();
    // Tagged SQL calls include interpolated cursor values only on the second scan.
    expect(query.mock.calls[1].slice(1)).toEqual([batch[49].createdAt, batch[49].orderId, 50]);
    expect(query.mock.calls[2].slice(1)).toEqual([50]);
  });

  it('does not overlap scans and resets after a scan failure', async () => {
    let release!: (value: any[]) => void;
    const query = jest.fn().mockImplementationOnce(() => new Promise((resolve) => { release = resolve; })).mockRejectedValueOnce(new Error('database down')).mockResolvedValueOnce([]);
    const worker = new StorefrontSettlementRecoveryService({ $queryRaw: query } as any, { settle: jest.fn() } as any);
    const first = worker.runOnce();
    expect(await worker.runOnce()).toEqual({ skipped: true, attempts: 0, errors: 0 });
    release([]); await first;
    await expect(worker.runOnce()).rejects.toThrow('database down');
    expect(await worker.runOnce()).toEqual({ skipped: false, attempts: 0, errors: 0 });
  });
});
