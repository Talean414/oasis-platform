import { centsToDecimal, toCents } from './order-totals';

/** Shop details printed on a receipt. Null when not configured yet. */
export interface ReceiptBusiness {
  name: string | null;
  kraPin: string | null;
  vatNumber: string | null;
  address: string | null;
  phone: string | null;
  /**
   * False when the business is not VAT-registered. Receipts then carry the
   * shop name, address and phone only — no PIN, no VAT number, no VAT
   * breakdown, and no "not a valid tax receipt" warning, because none of
   * those apply to a business that does not charge VAT.
   */
  vatRegistered: boolean;
}

/** Reads RECEIPT_* from the environment. Nothing is invented: missing means null. */
export function receiptBusinessFromEnv(env: NodeJS.ProcessEnv = process.env): ReceiptBusiness {
  const pick = (key: string) => {
    const v = env[key]?.trim();
    return v ? v : null;
  };
  const registered = env['RECEIPT_VAT_REGISTERED']?.trim().toLowerCase();
  return {
    name: pick('RECEIPT_BUSINESS_NAME'),
    kraPin: pick('RECEIPT_KRA_PIN'),
    vatNumber: pick('RECEIPT_VAT_NUMBER'),
    address: pick('RECEIPT_ADDRESS'),
    phone: pick('RECEIPT_PHONE'),
    // Unset defaults to registered, which is the behaviour the system was
    // built around (prices are VAT-inclusive and the VAT is extracted).
    vatRegistered: registered ? !['false', '0', 'no', 'off'].includes(registered) : true,
  };
}

interface ReceiptOrder {
  id: string;
  branchId: string;
  orderType: string;
  status: string;
  total: { toString(): string };
  discountTotal: { toString(): string };
  vatRate: { toString(): string };
  vatAmount: { toString(): string };
  createdAt: Date;
  items: Array<{
    productName: string;
    productSku: string;
    size: string | null;
    quantity: number;
    selectedPrice: { toString(): string };
    total: { toString(): string };
  }>;
  payments: Array<{
    method: string;
    amountTendered: { toString(): string };
    amountApplied: { toString(): string };
    changeGiven: { toString(): string };
    recordedBy: string;
    createdAt: Date;
  }>;
}

/**
 * A receipt for a complete sale. Prices are VAT-inclusive, so the total is
 * unchanged and the VAT line shows what is inside it. Net = total − VAT.
 */
export function buildReceipt(order: ReceiptOrder, business: ReceiptBusiness) {
  const totalCents = toCents(order.total.toString());
  const vatCents = toCents(order.vatAmount.toString());
  const netCents = totalCents - vatCents;

  const missing: string[] = [];
  if (!business.name) missing.push('business name');
  // A business that is not VAT-registered has no PIN or VAT number to print,
  // so their absence is not a missing detail.
  if (business.vatRegistered) {
    if (!business.kraPin) missing.push('KRA PIN');
    if (!business.vatNumber) missing.push('VAT number');
  }

  return {
    receiptNo: `RCT-${order.id.slice(0, 8).toUpperCase()}`,
    orderId: order.id,
    branchId: order.branchId,
    orderType: order.orderType,
    issuedAt: new Date().toISOString(),
    saleDate: order.createdAt.toISOString(),
    business,
    // True when the details a KRA-compliant receipt needs are all present.
    businessDetailsComplete: missing.length === 0,
    missingBusinessDetails: missing,
    lines: order.items.map((i) => ({
      name: i.productName,
      sku: i.productSku,
      size: i.size,
      quantity: i.quantity,
      unitPrice: centsToDecimal(toCents(i.selectedPrice.toString())),
      lineTotal: centsToDecimal(toCents(i.total.toString())),
    })),
    totals: {
      vatRate: Number(order.vatRate.toString()).toFixed(2),
      net: centsToDecimal(netCents),
      vat: centsToDecimal(vatCents),
      discount: centsToDecimal(toCents(order.discountTotal.toString())),
      total: centsToDecimal(totalCents),
    },
    payments: order.payments.map((p) => ({
      method: p.method,
      tendered: centsToDecimal(toCents(p.amountTendered.toString())),
      applied: centsToDecimal(toCents(p.amountApplied.toString())),
      change: centsToDecimal(toCents(p.changeGiven.toString())),
      at: p.createdAt.toISOString(),
    })),
  };
}
