export type StorefrontVariant = {
  id: string;
  size: string;
  price: string;
};

export type StorefrontProduct = {
  id: string;
  name: string;
  description: string | null;
  category: string;
  image: string | null;
  variants: StorefrontVariant[];
};

type CatalogueResponse = { products?: unknown };

const REVALIDATE_SECONDS = 300;

function catalogueApiUrl() {
  const configuredOrigin =
    process.env.OASIS_GATEWAY_ORIGIN ||
    process.env.NEXT_PUBLIC_GATEWAY_URL ||
    'https://api.shopoasis.ke';
  const origin = configuredOrigin.replace(/\/+$/, '');
  const apiBase = origin.endsWith('/api') ? origin : `${origin}/api`;
  return `${apiBase}/public/storefront/catalogue`;
}

function isProduct(value: unknown): value is StorefrontProduct {
  if (!value || typeof value !== 'object') return false;
  const product = value as Partial<StorefrontProduct>;
  return (
    typeof product.id === 'string' &&
    typeof product.name === 'string' &&
    typeof product.category === 'string' &&
    (product.description === null || typeof product.description === 'string') &&
    (product.image === null || typeof product.image === 'string') &&
    Array.isArray(product.variants) &&
    product.variants.length > 0 &&
    product.variants.every(
      (variant) =>
        !!variant &&
        typeof variant.id === 'string' &&
        typeof variant.size === 'string' &&
        typeof variant.price === 'string' &&
        /^\d{1,8}(\.\d{1,2})?$/.test(variant.price) &&
        Number(variant.price) > 0,
    )
  );
}

/** Fetches only the allowlisted, publicly available catalogue projection. */
export async function getStorefrontProducts(): Promise<StorefrontProduct[] | null> {
  try {
    const response = await fetch(catalogueApiUrl(), {
      headers: { Accept: 'application/json' },
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!response.ok) return null;
    const payload = (await response.json()) as CatalogueResponse;
    if (!Array.isArray(payload.products)) return null;
    return payload.products.filter(isProduct);
  } catch {
    return null;
  }
}

export const STORE_URL = 'https://shopoasis.ke';

export function productPath(productId: string) {
  return `/products/${encodeURIComponent(productId)}`;
}

export function productDescription(product: StorefrontProduct) {
  const description = product.description?.trim();
  if (description) return description.slice(0, 300);
  return `Discover ${product.name} at Oasis Kenya. Browse available sizes and current pricing, and contact us to confirm details.`;
}

export function absoluteProductImage(image: string | null) {
  if (!image) return undefined;
  try {
    const url = new URL(image);
    return url.protocol === 'https:' ? url.toString() : undefined;
  } catch {
    return undefined;
  }
}
