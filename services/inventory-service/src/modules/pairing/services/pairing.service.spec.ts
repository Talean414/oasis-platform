import { LeniencyScope } from '@oasis/prisma-inventory';
import { PairingService } from './pairing.service';

// Pure business rules for wholesale pairing. No database is touched, so the
// service is constructed with a stub Prisma client.
describe('PairingService (pure rules)', () => {
  const svc = new PairingService({} as any, { isEnabled: () => false } as any);

  describe('getMirrorSize', () => {
    it('pairs the ends of an even run inward: 36↔41, 37↔40', () => {
      expect(svc.getMirrorSize(36, 36, 41)).toEqual({ size: 36, mirrorSize: 41, isFree: false });
      expect(svc.getMirrorSize(41, 36, 41)).toEqual({ size: 41, mirrorSize: 36, isFree: false });
      expect(svc.getMirrorSize(37, 36, 41)).toEqual({ size: 37, mirrorSize: 40, isFree: false });
      expect(svc.getMirrorSize(40, 36, 41)).toEqual({ size: 40, mirrorSize: 37, isFree: false });
    });

    it('leaves both middle sizes of an even run free: 38 and 39 in 36–41', () => {
      expect(svc.getMirrorSize(38, 36, 41).isFree).toBe(true);
      expect(svc.getMirrorSize(39, 36, 41).isFree).toBe(true);
      expect(svc.getMirrorSize(38, 36, 41).mirrorSize).toBeNull();
    });

    it('leaves the exact middle of an odd run free and pairs the rest: 36–40', () => {
      expect(svc.getMirrorSize(38, 36, 40)).toEqual({ size: 38, mirrorSize: null, isFree: true });
      expect(svc.getMirrorSize(36, 36, 40).mirrorSize).toBe(40);
      expect(svc.getMirrorSize(37, 36, 40).mirrorSize).toBe(39);
    });

    it('treats a single-size run as free', () => {
      expect(svc.getMirrorSize(40, 40, 40).isFree).toBe(true);
    });

    it('gives the same shape for any run offset: 40–45 behaves like 36–41', () => {
      expect(svc.getMirrorSize(40, 40, 45).mirrorSize).toBe(45);
      // middle pair of 40–45 is 42 and 43, both free (same as 38/39 in 36–41)
      expect(svc.getMirrorSize(42, 40, 45).isFree).toBe(true);
      expect(svc.getMirrorSize(43, 40, 45).isFree).toBe(true);
      expect(svc.getMirrorSize(41, 40, 45).mirrorSize).toBe(44);
      expect(svc.getMirrorSize(44, 40, 45).mirrorSize).toBe(41);
    });
  });

  describe('canSellSolo — PER_MIRROR_PAIR', () => {
    const solo = (size: number, mirror: number, counts: Record<number, number>) =>
      svc.canSellSolo({
        size,
        mirrorSize: mirror,
        shelfCounts: new Map(Object.entries(counts).map(([k, v]) => [Number(k), v])),
        leniencyScope: LeniencyScope.PER_MIRROR_PAIR,
        runMin: 36,
        runMax: 41,
      });

    it('allows a solo sale when this size outnumbers its mirror', () => {
      expect(solo(37, 40, { 37: 3, 40: 2 })).toBe(true);
    });

    it('blocks a solo sale when the counts are equal', () => {
      expect(solo(37, 40, { 37: 2, 40: 2 })).toBe(false);
    });

    it('blocks a solo sale when this size is the shorter side', () => {
      expect(solo(37, 40, { 37: 1, 40: 4 })).toBe(false);
    });

    it('treats missing shelf counts as zero', () => {
      expect(solo(37, 40, {})).toBe(false);
      expect(solo(37, 40, { 37: 1 })).toBe(true);
    });
  });

  describe('canSellSolo — WHOLE_RUN', () => {
    const solo = (size: number, counts: Record<number, number>) =>
      svc.canSellSolo({
        size,
        mirrorSize: 0,
        shelfCounts: new Map(Object.entries(counts).map(([k, v]) => [Number(k), v])),
        leniencyScope: LeniencyScope.WHOLE_RUN,
        runMin: 36,
        runMax: 41,
      });

    it('compares the lower half against the upper half of the run', () => {
      // lower half 36–38 has 5 pairs, upper half 39–41 has 2 pairs
      expect(solo(37, { 36: 2, 37: 2, 38: 1, 40: 2 })).toBe(true);
      expect(solo(40, { 36: 2, 37: 2, 38: 1, 40: 2 })).toBe(false);
    });

    it('blocks solo sales when the two halves are equal', () => {
      expect(solo(37, { 37: 2, 40: 2 })).toBe(false);
      expect(solo(40, { 37: 2, 40: 2 })).toBe(false);
    });
  });
});

// ─── Boutique wholesale bypass (owner decision 2026-11-19) ─────────────────
describe('PairingService — boutique wholesale bypass', () => {
  const group = {
    id: 'g1', name: '40-45', sizeRunMin: 40, sizeRunMax: 45,
    pairingRuleApplies: true, pairingLeniencyEnabled: false, leniencyScope: 'PER_MIRROR_PAIR',
  };
  const mkPrisma = (branchId: string) => ({
    stockLocation: {
      findUnique: jest.fn().mockResolvedValue({ id: 'loc-1', branchId }),
    },
    productVariant: {
      findMany: jest.fn().mockResolvedValue([
        { id: 'v40', productId: 'p1', size: '40', sizeGroupId: 'g1', sizeGroup: group },
        { id: 'v45', productId: 'p1', size: '45', sizeGroupId: 'g1', sizeGroup: group },
      ]),
    },
    shelfStock: { findMany: jest.fn().mockResolvedValue([]) },
  });

  it('boutique: pairing never blocks; variant checks still run, shelfStock does not', async () => {
    const prisma = mkPrisma('boutique');
    prisma.shelfStock.findMany.mockRejectedValue(new Error('shelfStock must not be queried when the bypass is on'));
    const flags = { isEnabled: jest.fn().mockReturnValue(true) };
    const svc = new PairingService(prisma as any, flags as any);

    const result = await svc.validateWholesaleBasket({
      productId: 'p1',
      branchId: 'boutique',
      basket: [{ variantId: 'v40', quantity: 1 }], // mirror 45 missing entirely
    });
    expect(result.valid).toBe(true);
    expect(result.warnings.join(' ')).toMatch(/[Bb]ypassed/);
    expect(prisma.shelfStock.findMany).not.toHaveBeenCalled();
  });

  it('boutique: wrong-product variants are still rejected (bypass is for pairing only)', async () => {
    const prisma = mkPrisma('boutique');
    prisma.productVariant.findMany.mockResolvedValue([
      { id: 'v40', productId: 'some-other-product', size: '40', sizeGroupId: 'g1', sizeGroup: group },
    ]);
    const flags = { isEnabled: jest.fn().mockReturnValue(true) };
    const svc = new PairingService(prisma as any, flags as any);

    const result = await svc.validateWholesaleBasket({
      productId: 'p1',
      branchId: 'boutique',
      basket: [{ variantId: 'v40', quantity: 1 }],
    });
    expect(result.valid).toBe(false);
    expect(result.errors.join(' ')).toMatch(/do not belong to product/);
  });

  it('kisii: the mirror rule is enforced — unpaired 40 rejected, paired 40+45 accepted', async () => {
    const prisma = mkPrisma('kisii');
    const flags = { isEnabled: jest.fn().mockReturnValue(false) };
    const svc = new PairingService(prisma as any, flags as any);

    const bad = await svc.validateWholesaleBasket({
      productId: 'p1',
      branchId: 'kisii',
      basket: [{ variantId: 'v40', quantity: 1 }],
    });
    expect(bad.valid).toBe(false);
    expect(bad.errors.join(' ')).toMatch(/mirror/);

    const ok = await svc.validateWholesaleBasket({
      productId: 'p1',
      branchId: 'kisii',
      basket: [{ variantId: 'v40', quantity: 1 }, { variantId: 'v45', quantity: 1 }],
    });
    expect(ok.valid).toBe(true);
    expect(prisma.productVariant.findMany).toHaveBeenCalledTimes(2);
  });

  it('oyugis: flag off — enforced too (override is boutique-only)', async () => {
    const prisma = mkPrisma('oyugis');
    const flags = { isEnabled: jest.fn().mockReturnValue(false) };
    const svc = new PairingService(prisma as any, flags as any);
    const bad = await svc.validateWholesaleBasket({
      productId: 'p1',
      branchId: 'oyugis',
      basket: [{ variantId: 'v40', quantity: 1 }],
    });
    expect(bad.valid).toBe(false);
  });
});
