// Pure flag-resolution logic for inventory-service. Mirror of the api-gateway
// implementation (same semantics, same file) — kept local so services don't
// share code just for this. See config/features.json for the flag map and
// resolution rules. Keep the two in sync if the schema ever changes.
import { z } from 'zod';

const FLAG_KEY = /^[a-z][a-z0-9_]*(\.[a-z][a-z0-9_]*)+$/;

export const featureFileSchema = z.object({
  version: z.literal(1),
  flags: z.record(
    z.string().regex(FLAG_KEY, 'flag keys look like "area.name"'),
    z.object({
      default: z.boolean(),
      branches: z.record(z.string().min(1), z.boolean()).optional(),
      description: z.string().optional(),
    }),
  ),
});

export type FeatureFile = z.infer<typeof featureFileSchema>;

/** Used when no valid file has ever been loaded: every feature is OFF. */
export const ALL_OFF_FILE: FeatureFile = { version: 1, flags: {} };

export function parseFeatureFile(raw: unknown): FeatureFile {
  return featureFileSchema.parse(raw);
}

/**
 * A flag is ON for a branch when the branch has an explicit override,
 * otherwise the flag's default applies. Unknown flags are OFF.
 */
export function resolveFlag(
  file: FeatureFile,
  key: string,
  branchId?: string,
): boolean {
  const rule = file.flags[key];
  if (!rule) return false;
  if (branchId && rule.branches && branchId in rule.branches) {
    return rule.branches[branchId];
  }
  return rule.default;
}

export function resolveAllFlags(
  file: FeatureFile,
  branchId?: string,
): Record<string, boolean> {
  const out: Record<string, boolean> = {};
  for (const key of Object.keys(file.flags)) {
    out[key] = resolveFlag(file, key, branchId);
  }
  return out;
}
