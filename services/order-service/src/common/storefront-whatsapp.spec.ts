import { whatsappLink } from '../../../../apps/web/src/lib/whatsapp';

describe('storefront WhatsApp drafts', () => {
  function text(url: string) { const parsed = new URL(url); expect(parsed.origin + parsed.pathname).toBe('https://wa.me/254115590119'); return parsed.searchParams.get('text')!; }
  it('uses purpose-specific messages', () => {
    expect(text(whatsappLink('delivery'))).toContain('enquire about delivery');
    expect(text(whatsappLink('contact'))).toContain('I have a question');
    expect(text(whatsappLink('order'))).toContain('can I make an order?');
  });
  it('includes only provided items, escapes text and asks for confirmation', () => {
    const url = whatsappLink('order', [{ name: 'Shoe & Bag', size: 'Size 40', quantity: 2 }]);
    expect(text(url)).toContain('Shoe & Bag — Size 40 × 2');
    expect(text(url)).toContain('confirm availability and pricing');
    expect(new URL(url).searchParams.get('text')).toBe(text(url));
  });
  it('limits item count and strips line breaks from product text', () => {
    const draft = text(whatsappLink('order', Array.from({ length: 11 }, (_, i) => ({ name: `Item\n${i}`, size: 'M', quantity: 1 }))));
    expect(draft).toContain('Item 0 — M'); expect(draft).not.toContain('Item 10');
    expect(draft).toContain('more items to discuss');
  });
});
