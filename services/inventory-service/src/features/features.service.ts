import { Injectable, Logger } from '@nestjs/common';
import { existsSync, readFileSync } from 'fs';
import { resolve } from 'path';
import {
  ALL_OFF_FILE,
  FeatureFile,
  parseFeatureFile,
  resolveFlag,
} from './feature-flags';
import { applyFeatureOverrides } from './feature-overrides';

/** How long a loaded flag file is reused before re-reading from disk. */
export const FEATURE_CACHE_TTL_MS = 30_000;

/**
 * Loads base flags plus gateway-managed branch overrides. The override file
 * is mounted read-only here and writable only by the gateway.
 */
@Injectable()
export class InventoryFeatureFlagsService {
  private readonly logger = new Logger(InventoryFeatureFlagsService.name);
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
    try {
      return resolveFlag(this.getFile(), key, branchId);
    } catch {
      return false;
    }
  }

  private load(): FeatureFile {
    const basePath =
      process.env.FEATURES_FILE ??
      resolve(process.cwd(), '../../config/features.json');
    const overridesPath =
      process.env.FEATURE_OVERRIDES_FILE ??
      resolve(process.cwd(), '../../feature-data/overrides.json');
    try {
      const base = parseFeatureFile(JSON.parse(readFileSync(basePath, 'utf8')));
      const overrides = existsSync(overridesPath)
        ? JSON.parse(readFileSync(overridesPath, 'utf8'))
        : { version: 1, overrides: {}, audit: [] };
      const file = applyFeatureOverrides(base, overrides);
      this.lastGood = file;
      return file;
    } catch (err) {
      const msg = (err as Error).message;
      this.logger.error(
        `Feature flags not reloaded: ${msg}. ` +
          (this.lastGood ? 'Keeping last good file.' : 'All flags OFF.'),
      );
      return this.lastGood ?? ALL_OFF_FILE;
    }
  }
}
