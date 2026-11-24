// Thermal-printer receipt for a complete sale. Layout follows a classic slip:
// shop block, staff line, items, total with VAT, tender and change,
// barcode, footer. All server text is HTML-escaped.

export interface ReceiptData {
  receiptNo: string;
  orderType?: 'RETAIL' | 'WHOLESALE';
  saleDate: string;
  cashier?: string | null;
  business: { name: string | null; kraPin: string | null; vatNumber: string | null; address: string | null; phone: string | null; vatRegistered?: boolean };
  businessDetailsComplete: boolean;
  missingBusinessDetails: string[];
  lines: { name: string; sku: string; size: string | null; quantity: number; unitPrice: string; lineTotal: string }[];
  totals: { vatRate: string; net: string; vat: string; discount?: string; total: string };
  payments: { method: string; tendered: string; applied: string; change: string; at: string }[];
}

function esc(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** 1,234.50 style, two decimals. Input is a decimal string from the server. */
export function money(value: string): string {
  return Number(value).toLocaleString('en-KE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function when(iso: string): string {
  return new Date(iso).toLocaleString('en-KE', {
    timeZone: 'Africa/Nairobi',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

/**
 * The receipt as a standalone HTML page. `barcodeSvg` is the markup of the
 * receipt-number barcode (empty string leaves it out).
 */
/**
 * Two templates, one per kind of customer. They differ only in the returns
 * block, which is the policy the shop enforces at the point of sale.
 */
const RETAIL_POLICY = `
  <div class="policy">
    <div class="policy-head">NO REFUNDS</div>
    <div>Goods may be returned or exchanged if defective or if the size does not fit.</div>
    <div>Goods must come back in the same condition they left the shop, with this receipt.</div>
  </div>`;

const WHOLESALE_POLICY = `
  <div class="policy">
    <div class="policy-head">NO REFUNDS</div>
    <div>Wholesale goods, once sold, cannot be returned or exchanged.</div>
  </div>`;

function templateFor(orderType: ReceiptData['orderType']) {
  return orderType === 'WHOLESALE'
    ? { title: 'WHOLESALE RECEIPT', policy: WHOLESALE_POLICY, footer: 'Thank you for your order.' }
    : { title: 'RETAIL RECEIPT', policy: RETAIL_POLICY, footer: 'Thank you for shopping with us!' };
}

export function receiptHtml(r: ReceiptData, barcodeSvg = ''): string {
  const tpl = templateFor(r.orderType);
  const b = r.business;
  const items = r.lines
    .map(
      (l) => `
      <div class="item">
        <div class="name">${esc(l.name)}${l.size ? ` (${esc(l.size)})` : ''}</div>
        <div class="row small"><span>${l.quantity} x ${money(l.unitPrice)}</span><span>${money(l.lineTotal)}</span></div>
      </div>`,
    )
    .join('');
  const payments = r.payments
    .map(
      (p) => `
      <div class="row"><span>${esc(p.method === 'CASH' ? 'Cash' : p.method)}</span><span>${money(p.tendered)}</span></div>
      <div class="row"><span>Change</span><span>${money(p.change)}</span></div>`,
    )
    .join('');
  const missing = r.businessDetailsComplete
    ? ''
    : `<div class="notice">Not a valid tax receipt yet. Missing: ${esc(r.missingBusinessDetails.join(', '))}.</div>`;
  // A business that is not VAT-registered prints no PIN, no VAT number and no
  // VAT breakdown — only the shop name, address and phone.
  const vatRegistered = r.business.vatRegistered !== false;

  return `<!doctype html>
<html><head><meta charset="utf-8"><title>${esc(r.receiptNo)}</title>
<style>
  @page { size: 80mm auto; margin: 0; }
  * { box-sizing: border-box; }
  body {
    width: 72mm; margin: 0 auto; padding: 4mm 0 6mm;
    font-family: 'Courier New', Courier, monospace; color: #000; font-size: 11px; line-height: 1.35;
  }
  .center { text-align: center; }
  .shop { font-family: Arial, Helvetica, sans-serif; font-weight: 700; font-size: 17px; letter-spacing: 0.02em; }
  .muted { font-size: 10px; }
  .rule { border-top: 1px dashed #000; margin: 6px 0; }
  .row { display: flex; justify-content: space-between; gap: 6px; }
  .item { margin: 3px 0 5px; }
  .name { font-weight: 700; text-transform: uppercase; }
  .small { font-size: 10.5px; padding-left: 4mm; }
  .total { font-size: 15px; font-weight: 700; margin: 2px 0; }
  .vat { font-size: 10px; }
  .barcode { text-align: center; margin: 8px 0 2px; }
  .barcode svg { width: 100%; height: 42px; }
  .notice { border: 1px solid #000; padding: 4px; margin-top: 8px; font-size: 10px; text-align: center; }
  .thanks { font-family: Arial, Helvetica, sans-serif; font-weight: 700; font-size: 13px; margin-top: 6px; }
  .kind { text-align: center; font-weight: 700; letter-spacing: 0.08em; margin-top: 4px; }
  .policy { border: 2px solid #000; padding: 5px; margin-top: 8px; font-size: 10px; text-align: center; }
  .policy-head { font-family: Arial, Helvetica, sans-serif; font-weight: 800; font-size: 14px; letter-spacing: 0.06em; margin-bottom: 2px; }
</style></head>
<body>
  <div class="center shop">${esc(b.name ?? 'SHOP NAME NOT SET')}</div>
  ${b.address ? `<div class="center muted">${esc(b.address)}</div>` : ''}
  ${b.phone ? `<div class="center muted">Tel: ${esc(b.phone)}</div>` : ''}
  ${vatRegistered ? `<div class="center muted">KRA PIN: ${esc(b.kraPin ?? 'not set')}</div>` : ''}
  ${vatRegistered ? `<div class="center muted">VAT No: ${esc(b.vatNumber ?? 'not set')}</div>` : ''}

  <div class="kind">${tpl.title}</div>
  <div class="rule"></div>
  <div class="row"><span>Receipt</span><span>${esc(r.receiptNo)}</span></div>
  <div class="row"><span>Date</span><span>${esc(when(r.saleDate))}</span></div>
  ${r.cashier ? `<div class="row"><span>Staff</span><span>${esc(r.cashier)}</span></div>` : ''}

  <div class="rule"></div>
  ${items}

  <div class="rule"></div>
  ${r.totals.discount && Number(r.totals.discount) > 0 ? `<div class="row"><span>Discount</span><span>-${money(r.totals.discount)}</span></div>` : ''}
  <div class="row total"><span>TOTAL</span><span>KES ${money(r.totals.total)}</span></div>
  ${vatRegistered ? `<div class="row vat"><span>VAT ${esc(Number(r.totals.vatRate).toFixed(0))}% included</span><span>${money(r.totals.vat)}</span></div>
  <div class="row vat"><span>Net of VAT</span><span>${money(r.totals.net)}</span></div>` : ''}

  <div class="rule"></div>
  ${payments}

  ${barcodeSvg ? `<div class="barcode">${barcodeSvg}<div class="muted">${esc(r.receiptNo)}</div></div>` : ''}

  <div class="rule"></div>
  <div class="center muted">${vatRegistered ? 'All prices include VAT.' : 'Thank you for shopping with us.'}</div>
  ${tpl.policy}
  <div class="center thanks">${tpl.footer}</div>
  ${missing}
  <script>window.onload = function () { window.print(); };</script>
</body></html>`;
}

/** Code 128 barcode for the receipt number, as SVG markup. Browser only. */
export async function receiptBarcodeSvg(value: string): Promise<string> {
  const { default: JsBarcode } = await import('jsbarcode');
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  JsBarcode(svg, value, { format: 'CODE128', displayValue: false, height: 40, width: 1.3, margin: 0 });
  return svg.outerHTML;
}

export async function printReceipt(r: ReceiptData): Promise<boolean> {
  const barcode = await receiptBarcodeSvg(r.receiptNo).catch(() => '');
  const win = window.open('', '_blank', 'width=380,height=720');
  if (!win) return false;
  win.document.open();
  win.document.write(receiptHtml(r, barcode));
  win.document.close();
  return true;
}
