// Builds a printable receipt for a complete sale and opens the browser print
// dialog. All text from the server is HTML-escaped; nothing is injected raw.

export interface ReceiptData {
  receiptNo: string;
  saleDate: string;
  business: { name: string | null; kraPin: string | null; vatNumber: string | null; address: string | null; phone: string | null };
  businessDetailsComplete: boolean;
  missingBusinessDetails: string[];
  lines: { name: string; sku: string; size: string | null; quantity: number; unitPrice: string; lineTotal: string }[];
  totals: { vatRate: string; net: string; vat: string; total: string };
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

function kes(value: string): string {
  return Number(value).toLocaleString('en-KE', { minimumFractionDigits: 2 });
}

export function receiptHtml(r: ReceiptData): string {
  const b = r.business;
  const warning = r.businessDetailsComplete
    ? ''
    : `<p class="warn">Not a valid tax receipt yet. Missing: ${esc(r.missingBusinessDetails.join(', '))}.</p>`;
  const lines = r.lines
    .map(
      (l) => `<tr><td>${esc(l.name)}${l.size ? ` sz ${esc(l.size)}` : ''}<br><span class="sku">${esc(l.sku)}</span></td>
        <td class="r">${l.quantity} × ${kes(l.unitPrice)}</td><td class="r">${kes(l.lineTotal)}</td></tr>`,
    )
    .join('');
  const pays = r.payments
    .map(
      (p) => `<tr><td>${esc(p.method)}</td><td class="r">Tendered ${kes(p.tendered)}</td><td class="r">Change ${kes(p.change)}</td></tr>`,
    )
    .join('');
  return `<!doctype html><html><head><meta charset="utf-8"><title>${esc(r.receiptNo)}</title>
<style>
  body { font-family: monospace; width: 300px; margin: 12px auto; color: #000; font-size: 12px; }
  h1 { font-size: 15px; text-align: center; margin: 4px 0; }
  .c { text-align: center; } .r { text-align: right; } .sku { font-size: 10px; }
  table { width: 100%; border-collapse: collapse; } td { padding: 3px 0; vertical-align: top; }
  .rule { border-top: 1px dashed #000; margin: 6px 0; }
  .tot td { font-weight: bold; }
  .warn { border: 1px solid #000; padding: 4px; font-size: 11px; }
</style></head><body>
  <h1>${esc(b.name ?? 'Shop name not set')}</h1>
  <div class="c">${esc(b.address ?? '')}</div>
  <div class="c">${b.phone ? `Tel ${esc(b.phone)}` : ''}</div>
  <div class="c">KRA PIN: ${esc(b.kraPin ?? 'not set')}</div>
  <div class="c">VAT No: ${esc(b.vatNumber ?? 'not set')}</div>
  <div class="rule"></div>
  <div>Receipt: ${esc(r.receiptNo)}</div>
  <div>Date: ${esc(new Date(r.saleDate).toLocaleString('en-KE', { timeZone: 'Africa/Nairobi' }))}</div>
  <div class="rule"></div>
  <table>${lines}</table>
  <div class="rule"></div>
  <table>
    <tr><td>Net (excl. VAT)</td><td class="r">${kes(r.totals.net)}</td></tr>
    <tr><td>VAT ${esc(Number(r.totals.vatRate).toFixed(0))}%</td><td class="r">${kes(r.totals.vat)}</td></tr>
    <tr class="tot"><td>TOTAL (incl. VAT)</td><td class="r">KES ${kes(r.totals.total)}</td></tr>
  </table>
  <div class="rule"></div>
  <table>${pays}</table>
  <div class="rule"></div>
  <div class="c">Prices include VAT. Thank you.</div>
  ${warning}
  <script>window.onload = function () { window.print(); };</script>
</body></html>`;
}

export function printReceipt(r: ReceiptData): boolean {
  const win = window.open('', '_blank', 'width=360,height=640');
  if (!win) return false;
  win.document.open();
  win.document.write(receiptHtml(r));
  win.document.close();
  return true;
}
