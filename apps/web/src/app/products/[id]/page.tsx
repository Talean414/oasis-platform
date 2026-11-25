import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  absoluteProductImage,
  getStorefrontProducts,
  productDescription,
  productPath,
  STORE_URL,
} from '../../../lib/storefront-seo';

type PageProps = { params: Promise<{ id: string }> };

async function findProduct(id: string) {
  const products = await getStorefrontProducts();
  return products?.find((product) => product.id === id) ?? null;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const product = await findProduct(id);
  if (!product) {
    return {
      title: 'Product unavailable',
      robots: { index: false, follow: false },
    };
  }

  const description = productDescription(product);
  const image = absoluteProductImage(product.image);
  const canonical = `${STORE_URL}${productPath(product.id)}`;
  return {
    title: `${product.name} – Shop online in Kenya`,
    description,
    alternates: { canonical },
    openGraph: {
      type: 'website',
      locale: 'en_KE',
      siteName: 'Oasis Kenya',
      title: `${product.name} | Oasis Kenya`,
      description,
      url: canonical,
      ...(image ? { images: [{ url: image, alt: product.name }] } : {}),
    },
    twitter: {
      card: image ? 'summary_large_image' : 'summary',
      title: `${product.name} | Oasis Kenya`,
      description,
      ...(image ? { images: [image] } : {}),
    },
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { id } = await params;
  const product = await findProduct(id);
  if (!product) notFound();

  const description = productDescription(product);
  const image = absoluteProductImage(product.image);
  const canonical = `${STORE_URL}${productPath(product.id)}`;
  const prices = product.variants.map((variant) => Number(variant.price));
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description,
    category: product.category,
    brand: { '@type': 'Brand', name: 'Oasis' },
    url: canonical,
    ...(image ? { image: [image] } : {}),
    offers: product.variants.map((variant) => ({
      '@type': 'Offer',
      name: `${product.name} — ${variant.size === 'DEFAULT' ? 'One size' : `Size ${variant.size}`}`,
      price: Number(variant.price).toFixed(2),
      priceCurrency: 'KES',
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
      url: canonical,
    })),
  };
  const breadcrumbData = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: STORE_URL },
      { '@type': 'ListItem', position: 2, name: product.name, item: canonical },
    ],
  };
  const safeJson = (value: unknown) => JSON.stringify(value).replace(/</g, '\\u003c');
  const lowPrice = Math.min(...prices);
  const highPrice = Math.max(...prices);
  const priceLabel = lowPrice === highPrice
    ? `KES ${lowPrice.toLocaleString('en-KE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
    : `KES ${lowPrice.toLocaleString('en-KE')} – ${highPrice.toLocaleString('en-KE')}`;

  return (
    <main className="product-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJson(structuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJson(breadcrumbData) }} />
      <div className="product-page-top">
        <Link href="/#collection">← Back to the collection</Link>
        <Link className="product-page-logo" href="/">OASIS<span>®</span></Link>
      </div>
      <nav className="product-breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link><span aria-hidden="true">/</span><span>{product.name}</span>
      </nav>
      <article className="product-detail">
        <div className="product-detail-image">
          {image ? <img src={image} alt={product.name} fetchPriority="high" /> : <div className="image-placeholder">O<span>✳</span></div>}
        </div>
        <div className="product-detail-copy">
          <p className="product-category">{product.category}</p>
          <h1>{product.name}</h1>
          <p className="product-detail-price">{priceLabel}</p>
          <p className="product-detail-description">{product.description?.trim() || description}</p>
          <h2>Available sizes</h2>
          <ul className="product-size-list">
            {product.variants.map((variant) => (
              <li key={variant.id}>{variant.size === 'DEFAULT' ? 'One size' : variant.size}</li>
            ))}
          </ul>
          <p className="product-availability">Available at Oasis Boutique. Contact us to confirm current availability and delivery options.</p>
          <Link className="product-detail-link" href="/#collection">Explore the collection</Link>
        </div>
      </article>
      <footer className="product-page-footer">
        <Link href="/">OASIS<span>®</span></Link>
        <span>Thoughtfully chosen everyday style · Kenya</span>
      </footer>
    </main>
  );
}
