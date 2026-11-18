import { Injectable, Logger } from '@nestjs/common';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import {
  ALL_OFF_FILE,
  FeatureFile,
  parseFeatureFile,
  resolveAllFlags,
  resolveFlag,
} from './feature-flags';

/** How long a loaded flag file is reused before re-reading from disk. */
export const FEATURE_CACHE_TTL_MS = 30_000;

/**
 * Loads config/features.json with a short cache, so an edit takes effect
 * within ~30 seconds without a rebuild or restart.
 *
 * Path: FEATURES_FILE env var, or <repo>/config/features.json relative to the
 * service directory (works in dev and in the Docker image layout).
 *
 * If a reload fails (missing file, bad JSON, invalid schema), the last good
 * file is kept and an error is logged. If none has ever loaded, every flag
 * is OFF.
 */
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

  private load(): FeatureFile {
    const path =
      process.env.FEATURES_FILE ??
      resolve(process.cwd(), '../../config/features.json');
    try {
      const file = parseFeatureFile(JSON.parse(readFileSync(path, 'utf8')));
      this.lastGood = file;
      return file;
    } catch (err) {
      this.logger.error(
        `Feature flags not reloaded from ${path}: ${(err as Error).message}. ` +
          (this.lastGood
            ? 'Keeping last good file.'
            : 'No good file yet, all features OFF.'),
      );
      return this.lastGood ?? ALL_OFF_FILE;
    }
  }
}
