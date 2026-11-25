import type { MetadataRoute } from 'next';
import { STORE_URL } from '../lib/storefront-seo';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/'],
    },
    sitemap: `${STORE_URL}/sitemap.xml`,
    host: STORE_URL,
  };
}
