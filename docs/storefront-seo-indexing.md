# Storefront SEO and search indexing

The storefront now publishes crawlable product URLs, metadata, structured product information, `robots.txt`, and a dynamic sitemap. Product pages are included in the sitemap only when they appear in the public catalogue projection (active, priced, and in stock at the boutique shelf).

## After deploying the storefront to Vercel

Check these public URLs:

- `https://shopoasis.ke/` — page title, description, canonical URL, social preview metadata.
- `https://shopoasis.ke/robots.txt` — allows public storefront crawling and advertises the sitemap.
- `https://shopoasis.ke/sitemap.xml` — home plus currently public, in-stock product pages.
- `https://shopoasis.ke/products/<product-id>` — server-rendered product page, canonical URL, Product and BreadcrumbList JSON-LD.

Product pages use the product IDs returned by the public catalogue. They return not-found when a product is not in the public catalogue; the storefront feature/settings gates and positive boutique shelf stock must therefore be in place before product URLs can be listed and crawled. Sitemap and public product data are revalidated on a five-minute interval.

## Submit the site to search engines

1. Open Google Search Console and add a **Domain** property for `shopoasis.ke`.
2. Copy the TXT verification value Search Console supplies. Add that exact TXT record at the authoritative DNS provider (Cloudflare, if it hosts the zone). Do not substitute an invented value. Wait for DNS propagation and click **Verify** in Search Console.
3. In Search Console, open **Sitemaps**, submit `https://shopoasis.ke/sitemap.xml`, and check the processing/report status.
4. Use **URL inspection** for the home page and a live product page; run **Test live URL** and request indexing once both render correct public content.
5. Optionally repeat site verification and sitemap submission in Bing Webmaster Tools.

Search engines decide when and whether to index pages; successful submission or a request for indexing is not a guarantee. Keep product names, descriptions, categories, prices, availability, and image alt text accurate. Do not request indexing for products that are not ready for public sale.

Checkout and online payments are separate from crawl/index settings and remain disabled unless explicitly enabled in a later release.
