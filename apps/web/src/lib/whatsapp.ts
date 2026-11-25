// Owner-provided Kenyan mobile number 0115 590 119 in WhatsApp's international format.
const WHATSAPP_NUMBER = '254115590119';

type BagLine = { name: string; size: string; quantity: number };

/** Creates a draft only; nothing is sent until the customer confirms in WhatsApp. */
export function whatsappLink(purpose: 'contact' | 'delivery' | 'order', bag: BagLine[] = []): string {
  let message: string;
  if (purpose === 'delivery') message = 'Hello Oasis, I would like to enquire about delivery. Please can you help?';
  else if (purpose === 'contact') message = 'Hello Oasis, I have a question. Please can you help?';
  else {
    message = 'Hello Oasis, can I make an order?';
    // Only product selections are shared, never recipient details, local IDs,
    // prices or payment data. Keep the URL usable for large bags.
    if (bag.length) {
      const lines = bag.slice(0, 10).map((item) => {
        const safe = (value: string) => value.replace(/[\r\n\t]+/g, ' ').trim().slice(0, 80);
        return `• ${safe(item.name)} — ${safe(item.size)} × ${item.quantity}`;
      });
      message += `\n\nItems I am interested in:\n${lines.join('\n')}`;
      if (bag.length > 10) message += '\nI have more items to discuss.';
      message += '\n\nPlease confirm availability and pricing.';
    }
  }
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
