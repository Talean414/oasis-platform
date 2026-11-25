import { z } from 'zod';
import { FeatureFile, parseFeatureFile } from './feature-flags';

const overrideSchema = z
  .object({
    version: z.literal(1),
    overrides: z.record(
      z.string().regex(/^[a-z][a-z0-9_]*(\.[a-z][a-z0-9_]*)+$/),
      z.object({ branches: z.record(z.string().min(1), z.boolean()) }).strict(),
    ),
    audit: z.array(z.unknown()).max(500),
  })
  .strict();

// Keep the same fail-closed list as the gateway. Runtime data is shared, so
// each service that resolves flags must independently enforce these locks.
const LOCKED_FLAGS = new Set([
  'storefront.enabled',
  'payments.mpesa_stk',
  'payments.mpesa_c2b',
  'pos.multi_tender',
  'pos.z_report',
  'etax.etims',
]);

export function applyFeatureOverrides(
  base: FeatureFile,
  rawOverrides: unknown,
): FeatureFile {
  const parsed = overrideSchema.parse(rawOverrides);
  const merged = JSON.parse(JSON.stringify(base)) as FeatureFile;
  for (const [key, entry] of Object.entries(parsed.overrides)) {
    if (!merged.flags[key])
      throw new Error(
        `Runtime override refers to unknown feature flag: ${key}`,
      );
    merged.flags[key].branches = {
      ...merged.flags[key].branches,
      ...entry.branches,
    };
  }
  for (const key of LOCKED_FLAGS) {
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
