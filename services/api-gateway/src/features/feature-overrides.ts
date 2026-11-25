import { z } from 'zod';
import { FeatureFile, parseFeatureFile } from './feature-flags';

export const FEATURE_BRANCHES = ['boutique', 'kisii', 'oyugis'] as const;
export type FeatureBranch = (typeof FEATURE_BRANCHES)[number];

/** Guardrails for capabilities that are not approved/ready to enable live. */
export const FEATURE_FLAG_LOCKS: Record<string, string> = {
  'storefront.enabled':
    'Online storefront and checkout remain disabled for the boutique-only launch.',
  'payments.mpesa_stk':
    'Locked until KCB production approval and payment-reconciliation safeguards are complete.',
  'payments.mpesa_c2b':
    'C2B payment confirmation is not implemented for production.',
  'pos.multi_tender': 'Card and split tender are not implemented.',
  'pos.z_report':
    'Not applicable: this business has no physical till or cash drawer.',
  'etax.etims': 'eTIMS is deferred pending KRA onboarding and testing.',
};

const flagKey = z.string().regex(/^[a-z][a-z0-9_]*(\.[a-z][a-z0-9_]*)+$/);
const branchOverrides = z.record(z.string().min(1), z.boolean());

export const featureAuditEventSchema = z.object({
  id: z.string().uuid(),
  changedAt: z.string().datetime(),
  actorUserId: z.string().min(1),
  actorEmail: z.string().email().nullable().optional(),
  actorBranchId: z.string().nullable(),
  flagKey,
  branchId: z.string().min(1),
  previousOverride: z.boolean().nullable(),
  nextOverride: z.boolean().nullable(),
  previousEnabled: z.boolean(),
  nextEnabled: z.boolean(),
});

export const featureOverridesSchema = z
  .object({
    version: z.literal(1),
    overrides: z.record(
      flagKey,
      z.object({ branches: branchOverrides }).strict(),
    ),
    audit: z.array(featureAuditEventSchema).max(500),
  })
  .strict();

export type FeatureAuditEvent = z.infer<typeof featureAuditEventSchema>;
export type FeatureOverrides = z.infer<typeof featureOverridesSchema>;

export const EMPTY_FEATURE_OVERRIDES: FeatureOverrides = {
  version: 1,
  overrides: {},
  audit: [],
};

export function parseFeatureOverrides(raw: unknown): FeatureOverrides {
  return featureOverridesSchema.parse(raw);
}

/** Apply runtime branch overrides without mutating the version-controlled base. */
export function applyFeatureOverrides(
  base: FeatureFile,
  overrides: FeatureOverrides,
): FeatureFile {
  const merged = JSON.parse(JSON.stringify(base)) as FeatureFile;
  for (const [key, entry] of Object.entries(overrides.overrides)) {
    if (!merged.flags[key]) {
      throw new Error(
        `Runtime override refers to unknown feature flag: ${key}`,
      );
    }
    merged.flags[key].branches = {
      ...merged.flags[key].branches,
      ...entry.branches,
    };
  }
  // A live toggle must never bypass release guardrails, including stale or
  // hand-edited override data left on the persistent volume.
  for (const key of Object.keys(FEATURE_FLAG_LOCKS)) {
    const rule = merged.flags[key];
    if (!rule) continue;
    rule.default = false;
    if (rule.branches) {
      for (const branchId of Object.keys(rule.branches))
        rule.branches[branchId] = false;
    }
  }
  return parseFeatureFile(merged);
}
