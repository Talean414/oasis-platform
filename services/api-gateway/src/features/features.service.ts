import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  Logger,
  NotFoundException,
  ServiceUnavailableException,
} from '@nestjs/common';
import {
  existsSync,
  mkdirSync,
  readFileSync,
  renameSync,
  unlinkSync,
  writeFileSync,
} from 'fs';
import { dirname, resolve } from 'path';
import { randomUUID } from 'crypto';
import {
  ALL_OFF_FILE,
  FeatureFile,
  parseFeatureFile,
  resolveAllFlags,
  resolveFlag,
} from './feature-flags';
import {
  applyFeatureOverrides,
  EMPTY_FEATURE_OVERRIDES,
  FEATURE_BRANCHES,
  FEATURE_FLAG_LOCKS,
  FeatureAuditEvent,
  FeatureOverrides,
  parseFeatureOverrides,
} from './feature-overrides';

/** How long a loaded flag file is reused before re-reading from disk. */
export const FEATURE_CACHE_TTL_MS = 30_000;
const AUDIT_LIMIT = 500;

@Injectable()
export class FeatureFlagsService {
  private readonly logger = new Logger(FeatureFlagsService.name);
  private cached: { file: FeatureFile; loadedAt: number } | null = null;
  private lastGood: FeatureFile | null = null;

  getFile(now: number = Date.now()): FeatureFile {
    if (this.cached && now - this.cached.loadedAt < FEATURE_CACHE_TTL_MS) {
      return this.cached.file;
    }
    const file = this.load();
    this.cached = { file, loadedAt: now };
    return file;
  }

  isEnabled(key: string, branchId?: string): boolean {
    return resolveFlag(this.getFile(), key, branchId);
  }

  resolveAll(branchId?: string): Record<string, boolean> {
    return resolveAllFlags(this.getFile(), branchId);
  }

  getAdminSnapshot() {
    const base = this.readBaseFile();
    const overrides = this.readOverrides();
    const effective = applyFeatureOverrides(base, overrides);
    const guardedBase = applyFeatureOverrides(base, EMPTY_FEATURE_OVERRIDES);

    return {
      branches: FEATURE_BRANCHES,
      flags: Object.entries(base.flags).map(([key, rule]) => ({
        key,
        description: rule.description ?? '',
        defaultEnabled: rule.default,
        lockedReason: FEATURE_FLAG_LOCKS[key] ?? null,
        branches: FEATURE_BRANCHES.map((branchId) => ({
          branchId,
          enabled: resolveFlag(effective, key, branchId),
          // null means there is no runtime override; the base config decides.
          override: overrides.overrides[key]?.branches[branchId] ?? null,
          baseEnabled: resolveFlag(guardedBase, key, branchId),
        })),
      })),
      audit: [...overrides.audit].reverse().slice(0, 100),
    };
  }

  updateBranchOverride(
    key: string,
    branchId: string,
    enabled: boolean | null,
    actorUserId: string,
    actorEmail: string | null,
    actorBranchId: string | null,
  ) {
    if (!(FEATURE_BRANCHES as readonly string[]).includes(branchId)) {
      throw new BadRequestException('Unknown branch');
    }
    if (enabled !== null && typeof enabled !== 'boolean') {
      throw new BadRequestException(
        'enabled must be true, false, or null to inherit',
      );
    }

    const base = this.readBaseFile();
    if (!base.flags[key]) throw new NotFoundException('Unknown feature flag');
    const lockedReason = FEATURE_FLAG_LOCKS[key];
    if (enabled === true && lockedReason) {
      throw new ForbiddenException(lockedReason);
    }
    if (enabled === true && branchId !== 'boutique') {
      throw new ForbiddenException(
        'Feature enablement is restricted to the boutique launch branch.',
      );
    }

    const current = this.readOverrides();
    const previousOverride = current.overrides[key]?.branches[branchId] ?? null;
    if (previousOverride === enabled) return this.getAdminSnapshot();

    const before = applyFeatureOverrides(base, current);
    const next: FeatureOverrides = {
      version: 1,
      overrides: JSON.parse(
        JSON.stringify(current.overrides),
      ) as FeatureOverrides['overrides'],
      audit: [...current.audit],
    };

    if (enabled === null) {
      const flagOverrides = next.overrides[key];
      if (flagOverrides) {
        delete flagOverrides.branches[branchId];
        if (Object.keys(flagOverrides.branches).length === 0)
          delete next.overrides[key];
      }
    } else {
      next.overrides[key] ??= { branches: {} };
      next.overrides[key].branches[branchId] = enabled;
    }

    const after = applyFeatureOverrides(base, next);
    const event: FeatureAuditEvent = {
      id: randomUUID(),
      changedAt: new Date().toISOString(),
      actorUserId,
      actorEmail,
      actorBranchId,
      flagKey: key,
      branchId,
      previousOverride,
      nextOverride: enabled,
      previousEnabled: resolveFlag(before, key, branchId),
      nextEnabled: resolveFlag(after, key, branchId),
    };
    next.audit = [...next.audit, event].slice(-AUDIT_LIMIT);

    this.writeOverrides(next);
    this.cached = { file: after, loadedAt: Date.now() };
    this.lastGood = after;
    this.logger.warn(
      JSON.stringify({
        event: 'feature_flag.override_changed',
        actorUserId,
        actorEmail,
        actorBranchId,
        flagKey: key,
        targetBranchId: branchId,
        previousEnabled: event.previousEnabled,
        nextEnabled: event.nextEnabled,
        override: enabled,
      }),
    );

    return this.getAdminSnapshot();
  }

  private load(): FeatureFile {
    try {
      const merged = applyFeatureOverrides(
        this.readBaseFile(),
        this.readOverrides(),
      );
      this.lastGood = merged;
      return merged;
    } catch (err) {
      this.logger.error(
        `Feature flags not reloaded: ${(err as Error).message}. ` +
          (this.lastGood
            ? 'Keeping last good file.'
            : 'No good file yet, all features OFF.'),
      );
      return this.lastGood ?? ALL_OFF_FILE;
    }
  }

  private readBaseFile(): FeatureFile {
    const path =
      process.env.FEATURES_FILE ??
      resolve(process.cwd(), '../../config/features.json');
    return parseFeatureFile(JSON.parse(readFileSync(path, 'utf8')));
  }

  private readOverrides(): FeatureOverrides {
    const path = this.overridesPath();
    if (!existsSync(path)) return EMPTY_FEATURE_OVERRIDES;
    return parseFeatureOverrides(JSON.parse(readFileSync(path, 'utf8')));
  }

  private overridesPath(): string {
    return (
      process.env.FEATURE_OVERRIDES_FILE ??
      resolve(process.cwd(), '../../feature-data/overrides.json')
    );
  }

  private writeOverrides(overrides: FeatureOverrides): void {
    const path = this.overridesPath();
    const tempPath = `${path}.${process.pid}.${randomUUID()}.tmp`;
    try {
      mkdirSync(dirname(path), { recursive: true });
      writeFileSync(tempPath, `${JSON.stringify(overrides, null, 2)}\n`, {
        mode: 0o600,
      });
      renameSync(tempPath, path);
    } catch (err) {
      try {
        if (existsSync(tempPath)) unlinkSync(tempPath);
      } catch {
        // Preserve the original write error.
      }
      throw new ServiceUnavailableException(
        `Could not persist feature flag changes: ${(err as Error).message}`,
      );
    }
  }
}
