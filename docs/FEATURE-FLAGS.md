# Admin feature flags

The gateway combines the tracked `config/features.json` defaults with persistent per-branch overrides in `feature-data/overrides.json`. The base config is never edited by the admin UI. The gateway writes the runtime file by validating the complete candidate, writing a mode-0600 temporary file, then atomically renaming it. The audit list is kept in the same file (most recent 500 changes); structured application logs also record each change, including the authenticated actor ID and email.

Only `SUPER_ADMIN` can read the manager snapshot or write overrides. A `null` override means inherit from the tracked base. Unknown flags and branches are rejected. Runtime override data is schema-validated; invalid data does not replace the last known-good configuration. Gateway and inventory cache effective flags for up to 30 seconds.

## Launch safety

- `storefront.enabled` is the Boutique catalogue flag and may be enabled for catalogue browsing and price/delivery estimates. It does not create orders: customer checkout/order submission is not available in the storefront.
- Online payment flags remain locked OFF in both the gateway and inventory resolver, even if a stale runtime override or base config says `true`.
- `payments.mpesa_stk`, `payments.mpesa_c2b`, `pos.multi_tender`, `pos.z_report`, and `etax.etims` are locked OFF even if a stale runtime override or base config says `true`.
- New feature enablements through the management API are restricted to `boutique`; other branches may be explicitly turned off or returned to inheritance.
- The admin asks for confirmation before every enable action. These UX safeguards do not replace the server-side locks.
- The checked-in `payments.mpesa_stk` Boutique override is false. Do not deploy or enable flags as part of implementation work.

## Persistent Docker data directory

Compose mounts the repository's `feature-data/` into the gateway read/write and inventory read-only. On a VPS before starting the updated compose stack, ensure the directory is writable by the service UID (1001) and private:

```sh
cd /home/ubuntu/oasis-platform
sudo mkdir -p feature-data
sudo chown 1001:1001 feature-data
sudo chmod 0700 feature-data
```

If `overrides.json` already exists, preserve it; do not replace it blindly. It is runtime state and is intentionally ignored by Git. Back it up securely along with the rest of application data before production changes. The implementation does not itself deploy, restart services, or change production flags.

## Verification

From the repository root, run:

```sh
pnpm --filter api-gateway exec jest --runInBand
pnpm --filter api-gateway build
pnpm --filter inventory-service exec jest --runInBand
pnpm --filter inventory-service build
pnpm --filter @oasis/admin build
```

The feature management HTTP routes are `GET /api/features/manage` and `PATCH /api/features/manage/:flagKey/:branchId` with JSON `{ "enabled": true | false | null }`. The ordinary authenticated `GET /api/features` remains the caller's resolved flag map.
