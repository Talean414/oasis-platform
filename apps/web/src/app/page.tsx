'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { DeliveryLocations } from './DeliveryLocations';
import { whatsappLink } from '../lib/whatsapp';

type Variant = { id: string; size: string; price: string };
type Product = { id: string; name: string; description: string | null; category: string; image: string | null; variants: Variant[] };
type CartItem = { productId: string; variantId: string; quantity: number };
type Quote = { items: { variantId: string; name: string; quantity: number; unitPriceCents: number; lineTotalCents: number }[]; subtotalCents: number };
const money = (amount: number) => `KES ${amount.toLocaleString('en-KE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export default function Storefront() {
  const [products, setProducts] = useState<Product[]>([]);
  const [state, setState] = useState<'loading' | 'ready' | 'unavailable'>('loading');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartReady, setCartReady] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [selected, setSelected] = useState<Record<string, string>>({});
  const [category, setCategory] = useState('ALL');
  const [quote, setQuote] = useState<{ key: string; data: Quote } | null>(null);
  const [quoteError, setQuoteError] = useState('');
  const [quoting, setQuoting] = useState(false);
  const [deliveryStatus, setDeliveryStatus] = useState<'loading' | 'off' | 'on' | 'unavailable'>('loading');
  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem('oasis-cart') ?? '[]');
      if (Array.isArray(stored)) setCart(stored.filter((x) => typeof x?.productId === 'string' && typeof x?.variantId === 'string' && Number.isInteger(x?.quantity) && x.quantity > 0 && x.quantity <= 99));
    } catch { /* ignore corrupt local cart */ }
    setCartReady(true);
    fetch('/api/public/storefront/catalogue', { cache: 'no-store' }).then((r) => { if (!r.ok) throw new Error('unavailable'); return r.json(); }).then((data) => { if (!Array.isArray(data.products)) throw new Error('unavailable'); setProducts(data.products); setState('ready'); }).catch(() => setState('unavailable'));
  }, []);
  useEffect(() => { if (cartReady) localStorage.setItem('oasis-cart', JSON.stringify(cart)); }, [cart, cartReady]);
  useEffect(() => {
    if (!showCart || state !== 'ready') return;
    let active = true;
    setDeliveryStatus('loading');
    (async () => {
      try {
        const statusResponse = await fetch('/api/public/storefront/delivery-status', { cache: 'no-store' });
        if (!statusResponse.ok) throw new Error('status unavailable');
        const status = await statusResponse.json();
        if (typeof status.deliveryEnabled !== 'boolean') throw new Error('invalid status');
        if (!status.deliveryEnabled) { if (active) setDeliveryStatus('off'); return; }
        if (active) setDeliveryStatus('on');
      } catch { if (active) setDeliveryStatus('unavailable'); }
    })();
    return () => { active = false; };
  }, [showCart, state]);
  const lines = useMemo(() => cart.map((line) => { const product = products.find((p) => p.id === line.productId); return { ...line, product, variant: product?.variants.find((v) => v.id === line.variantId) }; }), [cart, products]);
  const subtotal = lines.reduce((sum, line) => sum + (line.variant ? Number(line.variant.price) * line.quantity : 0), 0);
  const count = cart.reduce((sum, line) => sum + line.quantity, 0);
  const categories = ['ALL', ...Array.from(new Set(products.map((p) => p.category)))];
  const cartKey = JSON.stringify(cart.map(({ variantId, quantity }) => ({ variantId, quantity })));
  const currentQuote = quote?.key === cartKey ? quote.data : null;
  async function checkBag() {
    const key = cartKey;
    setQuoting(true); setQuoteError('');
    try {
      const response = await fetch('/api/public/storefront/quote', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items: JSON.parse(key) }) });
      if (!response.ok) {
        if (response.status === 409) throw new Error('An item is unavailable in the requested quantity or has no current price. Please update your bag.');
        throw new Error('We could not check your bag. Please try again later.');
      }
      const data = await response.json();
      setQuote({ key, data });
    } catch (error) { setQuote(null); setQuoteError(error instanceof Error ? error.message : 'We could not check your bag.'); }
    finally { setQuoting(false); }
  }
  function add(product: Product) {
    const id = selected[product.id] ?? product.variants[0]?.id;
    if (!id) return;
    setCart((old) => { const existing = old.find((x) => x.variantId === id); return existing ? old.map((x) => x.variantId === id ? { ...x, quantity: Math.min(99, x.quantity + 1) } : x) : [...old, { productId: product.id, variantId: id, quantity: 1 }]; });
    setShowCart(true);
  }
  return <main>
    <div className="announcement">A little everyday luxury, thoughtfully chosen <span>✳</span> Welcome to Oasis</div>
    <header className="header"><a href="#top" className="logo">OASIS<span>®</span></a><nav><a href="#collection">Shop the collection</a><a href="#story">Our story</a></nav><button className="bag" onClick={() => setShowCart(true)} aria-label={`Open bag, ${count} items`}>Your bag <span>{count}</span></button></header>
    <section className="hero" id="top"><div className="hero-copy"><div className="eyebrow"><span /> THE OASIS EDIT · 01</div><h1>Good things<br /><em>start here.</em></h1><p>Considered pieces for wherever the day takes you. Find your next favourite, right here at Oasis.</p><a className="primary" href="#collection">Explore the collection <span>↗</span></a><div className="hero-note"><strong>MADE FOR YOUR EVERYDAY</strong><span>Beautiful finds, made easy.</span></div></div><div className="hero-image" role="img" aria-label="Tan loafers in a warm editorial setting"><div className="image-label"><span>THE EVERYDAY EDIT</span><strong>A little more<br />you.</strong></div><div className="image-counter">01 / 01</div></div></section>
    <section className="marquee" aria-label="Store values"><span>GOOD FINDS</span><i>✳</i><span>EVERYDAY STYLE</span><i>✳</i><span>THOUGHTFULLY CHOSEN</span><i>✳</i><span>YOUR KIND OF OASIS</span></section>
    <section className="collection" id="collection"><div className="section-head"><div><div className="eyebrow"><span /> THE GOOD STUFF</div><h2>Find your <em>favourite.</em></h2><p>A little something for every kind of day.</p></div><span className="section-number">THE COLLECTION / 01</span></div>
      {state === 'loading' && <div className="empty">Finding the collection for you…</div>}
      {state === 'unavailable' && <div className="empty"><strong>Our online collection is taking a moment.</strong><p>Please check back soon. Nothing has been charged or ordered.</p></div>}
      {state === 'ready' && <><div className="filters">{categories.map((c) => <button key={c} onClick={() => setCategory(c)} className={category === c ? 'active' : ''}>{c === 'ALL' ? 'Everything' : c.toLowerCase()}</button>)}</div>
        {products.length === 0 ? <div className="empty"><strong>Good things are on their way.</strong><p>Our online collection is being prepared. Check back soon.</p></div> : <div className="grid">{products.filter((p) => category === 'ALL' || p.category === category).map((p) => { const variant = p.variants.find((v) => v.id === selected[p.id]) ?? p.variants[0]; return <article className="product" key={p.id}><div className="product-image"><Link className="product-image-link" href={`/products/${encodeURIComponent(p.id)}`} aria-label={`View ${p.name}`}>{p.image ? <img src={p.image} alt={p.name} loading="lazy" decoding="async" /> : <div className="image-placeholder">O<span>✳</span></div>}</Link><span className="product-badge">OASIS EDIT</span></div><div className="product-details"><div><span className="product-category">{p.category}</span><h3><Link href={`/products/${encodeURIComponent(p.id)}`}>{p.name}</Link></h3></div><strong>{variant && money(Number(variant.price))}</strong></div><div className="product-actions"><label>Size <select value={variant?.id ?? ''} onChange={(e) => setSelected({ ...selected, [p.id]: e.target.value })}>{p.variants.map((v) => <option value={v.id} key={v.id}>{v.size === 'DEFAULT' ? 'One size' : v.size}</option>)}</select></label><button onClick={() => add(p)}>Add to bag <span>＋</span></button></div></article>; })}</div>}</>}
    </section>
    <section className="story" id="story"><div className="eyebrow"><span /> A NOTE FROM OASIS</div><h2>Made for the<br /><em>moments in between.</em></h2><p>The everyday deserves a little extra. We’re here to make finding your favourites feel easy, personal, and a little more special.</p><a href="#collection">Come explore ↗</a></section>
    <footer><a href="#top" className="footer-logo">OASIS<span>®</span></a><div>YOUR KIND OF EVERYDAY.</div><p>© {new Date().getFullYear()} Oasis. Thoughtfully yours.</p><a className="footer-contact" href={whatsappLink('contact')} target="_blank" rel="noopener noreferrer">Contact us on WhatsApp ↗</a><a href="#top">Back to top ↑</a></footer>
    {showCart && <div className="overlay" onClick={() => setShowCart(false)}><aside className="drawer" aria-label="Shopping bag" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}><div className="drawer-head"><div><div className="eyebrow"><span /> YOUR OASIS</div><h2>Your bag <em>({count})</em></h2></div><button onClick={() => setShowCart(false)} aria-label="Close bag">×</button></div>
      {lines.length === 0 ? <div className="bag-empty"><span>✳</span><h3>A little empty in here.</h3><p>Let’s find something you love.</p><button onClick={() => setShowCart(false)}>Explore the collection ↗</button></div> : <div className="bag-lines">{lines.map((line) => <div className="bag-line" key={line.variantId}><div><strong>{line.product?.name ?? 'Item unavailable'}</strong><p>{line.variant ? `Size ${line.variant.size} · ${money(Number(line.variant.price))}` : 'Please remove this item; it is no longer available.'}</p><div className="quantity"><button onClick={() => setCart((old) => old.flatMap((x) => x.variantId !== line.variantId ? [x] : x.quantity > 1 ? [{ ...x, quantity: x.quantity - 1 }] : []))}>−</button><span>{line.quantity}</span><button onClick={() => setCart((old) => old.map((x) => x.variantId === line.variantId ? { ...x, quantity: Math.min(99, x.quantity + 1) } : x))}>＋</button></div></div><button className="remove" onClick={() => setCart((old) => old.filter((x) => x.variantId !== line.variantId))}>Remove</button></div>)}</div>}
      <div className="drawer-bottom"><div className="subtotal"><span>{currentQuote ? 'Checked product subtotal' : 'Estimated subtotal'}</span><strong>{currentQuote ? money(currentQuote.subtotalCents / 100) : state === 'ready' ? money(subtotal) : '—'}</strong></div>
      {currentQuote && <div className="quote-lines"><p>Current boutique prices:</p>{currentQuote.items.map((item) => <div key={item.variantId}>{item.name} × {item.quantity} <strong>{money(item.lineTotalCents / 100)}</strong></div>)}</div>}
      {quoteError && <p role="alert">{quoteError}</p>}
      <p>Checking your bag does not reserve stock. Delivery is not included; prices and availability can change.</p>
      <button className="check-bag" disabled={!cart.length || quoting || state !== 'ready'} onClick={checkBag}>{quoting ? 'Checking…' : 'Check current prices & availability'}</button>
      {cart.length > 0 && deliveryStatus === 'off' && <p>For deliveries, <a className="text-link" href={whatsappLink('delivery')} target="_blank" rel="noopener noreferrer">contact us on WhatsApp</a>.</p>}
      {cart.length > 0 && deliveryStatus === 'unavailable' && <p>Delivery information is temporarily unavailable. <a className="text-link" href={whatsappLink('delivery')} target="_blank" rel="noopener noreferrer">Ask us on WhatsApp</a>.</p>}
      {deliveryStatus === 'on' && cart.length > 0 && <DeliveryLocations cartKey={cartKey} />}
      {cart.length > 0 && <><a className="whatsapp-order" href={whatsappLink('order', lines.filter((line) => line.product && line.variant).map((line) => ({ name: line.product!.name, size: line.variant!.size === 'DEFAULT' ? 'One size' : `Size ${line.variant!.size}`, quantity: line.quantity })))} target="_blank" rel="noopener noreferrer">Enquire about your bag on WhatsApp ↗</a><p className="notice">Opens a message with available bag items. Please send it to ask about an order; stock and prices need confirmation.</p></>}
      <button className="checkout" disabled>Online checkout coming soon</button><p className="notice">Online ordering is not open yet. Your bag is saved on this device; no order or payment has been made.</p></div></aside></div>}
  </main>;
}
