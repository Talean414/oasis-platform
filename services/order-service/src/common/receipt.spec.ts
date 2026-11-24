import { buildReceipt, receiptBusinessFromEnv } from './receipt';

const business = {
  name: 'Oasis Boutique',
  kraPin: 'A000000000Z',
  vatNumber: '0123456A',
  address: 'Kisii',
  phone: null,
  vatRegistered: true,
};

const order = {
  id: 'abcdef12-3456-7890-abcd-ef1234567890',
  branchId: 'boutique',
  orderType: 'RETAIL',
  status: 'APPROVED',
  total: '2200.00',
  vatRate: '16',
  vatAmount: '303.45',
  discountTotal: '0.00',
  createdAt: new Date('2026-11-16T10:00:00Z'),
  items: [
    { productName: 'TN 190', productSku: 'TN-190-42', size: '42', quantity: 2, selectedPrice: '1100.00', total: '2200.00' },
  ],
  payments: [
    { method: 'CASH', amountTendered: '2500.00', amountApplied: '2200.00', changeGiven: '300.00', recordedBy: 'emp-1', createdAt: new Date('2026-11-16T10:01:00Z') },
  ],
};

describe('buildReceipt', () => {
  it('shows the VAT inside the total, with net = total − VAT, to the cent', () => {
    const r = buildReceipt(order as any, business);
    expect(r.totals).toEqual({ vatRate: '16.00', net: '1896.55', vat: '303.45', discount: '0.00', total: '2200.00' });
    expect(r.receiptNo).toBe('RCT-ABCDEF12');
    expect(r.businessDetailsComplete).toBe(true);
    expect(r.payments[0]).toMatchObject({ tendered: '2500.00', applied: '2200.00', change: '300.00' });
    expect(r.lines[0]).toMatchObject({ unitPrice: '1100.00', lineTotal: '2200.00', quantity: 2 });
  });

  it('says exactly which business details are missing, without inventing them', () => {
    const r = buildReceipt(order as any, { ...business, kraPin: null, vatNumber: null });
    expect(r.businessDetailsComplete).toBe(false);
    expect(r.missingBusinessDetails).toEqual(['KRA PIN', 'VAT number']);
    expect(r.business.kraPin).toBeNull();
  });

  it('treats a non-VAT-registered business as complete without a PIN or VAT number', () => {
    const r = buildReceipt(order as any, {
      ...business,
      vatRegistered: false,
      kraPin: null,
      vatNumber: null,
    });
    expect(r.businessDetailsComplete).toBe(true);
    expect(r.missingBusinessDetails).toEqual([]);
    expect(r.business.vatRegistered).toBe(false);
  });

  it('still reports a missing business name even when not VAT-registered', () => {
    const r = buildReceipt(order as any, { ...business, vatRegistered: false, name: null });
    expect(r.businessDetailsComplete).toBe(false);
    expect(r.missingBusinessDetails).toEqual(['business name']);
  });
});

describe('receiptBusinessFromEnv', () => {
  it('returns null for anything not set, and trims values', () => {
    const b = receiptBusinessFromEnv({ RECEIPT_BUSINESS_NAME: '  Oasis Boutique ', RECEIPT_KRA_PIN: '   ' } as any);
    expect(b.name).toBe('Oasis Boutique');
    expect(b.kraPin).toBeNull();
    expect(b.vatNumber).toBeNull();
  });

  it('defaults to VAT-registered when the flag is unset', () => {
    expect(receiptBusinessFromEnv({} as any).vatRegistered).toBe(true);
  });

  it('reads false as not VAT-registered', () => {
    expect(receiptBusinessFromEnv({ RECEIPT_VAT_REGISTERED: 'false' } as any).vatRegistered).toBe(false);
    expect(receiptBusinessFromEnv({ RECEIPT_VAT_REGISTERED: 'FALSE' } as any).vatRegistered).toBe(false);
    expect(receiptBusinessFromEnv({ RECEIPT_VAT_REGISTERED: '0' } as any).vatRegistered).toBe(false);
  });
});
