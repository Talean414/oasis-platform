# Cloudflare Origin CA certificate

Only used when `CADDYFILE=./Caddyfile.cloudflare` is set in
`infrastructure/docker/.env` — i.e. when the two hostnames are proxied
through Cloudflare and Let's Encrypt cannot issue.

Place two files here (the whole directory is git-ignored):

- `origin.pem` — the Origin Certificate from Cloudflare
- `origin.key` — its private key, `chmod 600`

Create them at: Cloudflare dashboard → SSL/TLS → Origin Server →
Create Certificate. Hostnames `*.shopoasis.ke` and `shopoasis.ke`,
15-year validity. Then set the zone's encryption mode to **Full (strict)**.

If `CADDYFILE` is left at the default `./Caddyfile`, this directory is
unused and may stay empty.
