import type { MetadataRoute } from 'next';
import { getStorefrontProducts, productPath, STORE_URL } from '../lib/storefront-seo';

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getStorefrontProducts();
  const entries: MetadataRoute.Sitemap = [
    {
      url: `${STORE_URL}/`,
      changeFrequency: 'weekly',
      priority: 1,
    },
  ];

  for (const product of products ?? []) {
    entries.push({
      url: `${STORE_URL}${productPath(product.id)}`,
      changeFrequency: 'weekly',
      priority: 0.8,
    });
  }

  return entries;
}
