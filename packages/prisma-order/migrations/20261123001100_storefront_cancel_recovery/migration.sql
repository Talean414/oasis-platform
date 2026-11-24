-- Persist cancellation intent before calling inventory so a failed release is retryable.
ALTER TABLE "storefront_orders" ADD COLUMN "cancellationRequestedAt" TIMESTAMPTZ;
ALTER TABLE "storefront_orders" ADD COLUMN "stockReleasedAt" TIMESTAMPTZ;
ALTER TABLE "storefront_orders" ADD CONSTRAINT "storefront_release_after_cancellation" CHECK ("stockReleasedAt" IS NULL OR "cancellationRequestedAt" IS NOT NULL);
CREATE INDEX "storefront_orders_release_pending_idx" ON "storefront_orders" ("cancellationRequestedAt") WHERE "cancellationRequestedAt" IS NOT NULL AND "stockReleasedAt" IS NULL;
