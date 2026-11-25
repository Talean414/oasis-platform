// Integer-cent checkout arithmetic only. This is not a VAT or tax policy.
const MAX_CENTS = 999999999999; // Decimal(12,2)
function amount(value: number): number {
  if (!Number.isSafeInteger(value) || value < 0 || value > MAX_CENTS) throw new Error('Invalid storefront amount');
  return value;
}

/** Reconciles immutable product and delivery totals; discounts never reduce shipping. */
export function storefrontAccounting(input: {
  lines: readonly { quantity: number; unitPriceCents: number; lineTotalCents: number }[];
  discountCents: number;
  delivery: { carrierFeeCents: number; handlingFeeCents: number; totalCents: number } | null;
}) {
  if (!Array.isArray(input.lines) || !input.lines.length) throw new Error('Storefront order needs products');
  let productSubtotalCents = 0;
  for (const line of input.lines) {
    if (!Number.isSafeInteger(line.quantity) || line.quantity < 1) throw new Error('Invalid quantity');
    const unit = amount(line.unitPriceCents);
    const lineTotal = amount(line.lineTotalCents);
    if (unit === 0 || !Number.isSafeInteger(unit * line.quantity) || unit * line.quantity !== lineTotal) throw new Error('Product line total does not match');
    productSubtotalCents = amount(productSubtotalCents + lineTotal);
  }
  const discountCents = amount(input.discountCents);
  if (discountCents > productSubtotalCents) throw new Error('Discount exceeds product subtotal');
  const carrierFeeCents = input.delivery ? amount(input.delivery.carrierFeeCents) : 0;
  const handlingFeeCents = input.delivery ? amount(input.delivery.handlingFeeCents) : 0;
  const deliveryCents = amount(carrierFeeCents + handlingFeeCents);
  if (input.delivery && amount(input.delivery.totalCents) !== deliveryCents) throw new Error('Delivery total does not match');
  const totalCents = amount(productSubtotalCents - discountCents + deliveryCents);
  return { productSubtotalCents, discountCents, carrierFeeCents, handlingFeeCents, deliveryCents, totalCents };
}
