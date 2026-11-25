# Product image media: deploy and verify

This change adds authenticated product-image uploads through the API gateway and inventory service. The inventory service validates and transforms uploads; Caddy serves the resulting immutable WebP files from the same host directory. Product creation and branch/global inventory operations remain usable without images. Do not enable catalogue settings or storefront feature switches until deployment and media checks below pass. Checkout and online payments remain disabled.

## Runtime configuration

`infrastructure/docker/.env.example` documents these settings. Keep the production `.env` private and do not put credentials in Git.

| Variable | Default / requirement | Purpose |
| --- | --- | --- |
| `MEDIA_DRIVER` | `local` | Select `local` or `r2`. |
| `MEDIA_HOST_ROOT` | `/var/lib/oasis/media` | VPS directory mounted read-write in inventory-service and read-only in Caddy. |
| `MEDIA_PUBLIC_BASE_URL` | `https://media.shopoasis.ke` | Public origin used in product URLs. |
| `R2_ENDPOINT` | required for R2 | Cloudflare R2 S3-compatible endpoint. |
| `R2_ACCESS_KEY_ID` | required for R2 | R2 access key. |
| `R2_SECRET_ACCESS_KEY` | required for R2 | R2 secret. |
| `R2_BUCKET` | required for R2 | Bucket name. |
| `CADDYFILE` | `./Caddyfile` in the example | Set to `./Caddyfile.cloudflare` when using the Cloudflare Origin CA setup. |

Uploads are limited to 10 MiB. The server verifies actual image metadata (JPEG, PNG, WebP, AVIF only), auto-orients, strips metadata, and writes 400/800/1200-pixel maximum-width WebP variants at quality 82 / effort 4. Smaller sources are not enlarged. Product records continue storing the ordered medium-variant URLs in the existing images column, which the public catalogue serves as the storefront image. For R2, configure `MEDIA_PUBLIC_BASE_URL` to a public R2 custom domain/bucket origin that serves those object keys; the Caddy read-only filesystem site described below is the local-driver delivery path and cannot serve objects that exist only in R2.

## VPS deployment

Run these commands on the VPS for the intended active branch. The commands assume the checkout lives at `/opt/oasis-platform`, Compose files at `infrastructure/docker`, and that the origin certificate files are already installed at `infrastructure/docker/certs/origin.pem` and `origin.key`. If the real checkout path differs, substitute that path consistently. Do not run this until the deployment window is approved and any VPS-only local changes have been reviewed.

```bash
cd /opt/oasis-platform
sudo install -d -o 1001 -g 1001 -m 0755 /var/lib/oasis/media
sudo chown -R 1001:1001 /var/lib/oasis/media
sudo find /var/lib/oasis/media -type d -exec chmod 0755 {} +
sudo find /var/lib/oasis/media -type f -exec chmod 0644 {} +

git fetch origin arena/930dd301-oasis-platform
git checkout arena/930dd301-oasis-platform
git pull --ff-only origin arena/930dd301-oasis-platform
```

Set `CADDYFILE=./Caddyfile.cloudflare`, `MEDIA_DRIVER=local`, `MEDIA_HOST_ROOT=/var/lib/oasis/media`, and `MEDIA_PUBLIC_BASE_URL=https://media.shopoasis.ke` in `infrastructure/docker/.env`. Leave the R2 settings empty for local storage. If choosing R2 instead, set `MEDIA_DRIVER=r2` and all four R2 values before starting inventory-service; do not paste secrets into shell history or commit them.

Validate Compose and the Cloudflare Caddy configuration before recreating services:

```bash
cd /opt/oasis-platform/infrastructure/docker
docker compose --env-file .env -f docker-compose.yml config --quiet
docker compose --env-file .env -f docker-compose.yml run --rm --no-deps caddy validate --config /etc/caddy/Caddyfile --adapter caddyfile
```

Then restart the required application service and reload Caddy:

```bash
docker compose --env-file .env -f docker-compose.yml up -d --build inventory-service api-gateway
docker compose --env-file .env -f docker-compose.yml up -d caddy
docker compose --env-file .env -f docker-compose.yml exec -T caddy caddy reload --config /etc/caddy/Caddyfile --adapter caddyfile
```

Confirm container health before testing a real uploaded image:

```bash
docker compose --env-file .env -f docker-compose.yml ps
```

Upload a test image via the authenticated admin product-image form (or an existing test product) and copy the returned `full` URL's path, beginning `products/`, into `MEDIA_KEY` below. Keep catalogue switches off while validating. The Cloudflare DNS record for `media.shopoasis.ke` must be proxied, Cloudflare SSL/TLS mode must be **Full (strict)**, and the Origin CA certificate must cover the hostname.

Run the two HEAD checks (first request may be `MISS`; the second should become `HIT` once Cloudflare has cached the object):

```bash
MEDIA_KEY='products/<product-uuid>/<image-uuid>/full-<hash8>.webp'
curl -sSI --http2 "https://media.shopoasis.ke/${MEDIA_KEY}"
curl -sSI --http2 "https://media.shopoasis.ke/${MEDIA_KEY}"
```

For both requests, verify `HTTP/2 200`, `Content-Type: image/webp`, and `Cache-Control: public, max-age=31536000, immutable`. On the second request, verify `CF-Cache-Status: HIT`. If the second request is not a HIT, check Cloudflare proxy/cache rules and retry after the configured edge TTL; do not report cache verification as passed until the response actually says `HIT`. Confirm an invalid/nonexistent media path is not a directory listing.

Only after successful upload, origin response, and Cloudflare cache verification should the catalogue be enabled for a separate storefront-readiness check. This runbook does not enable checkout or online payments. No VPS deployment, upload, Caddy validation, HTTP/2 response check, or Cloudflare HIT has been performed by this repository change.
