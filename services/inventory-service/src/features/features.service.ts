import { Injectable, Logger } from '@nestjs/common';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import {
  ALL_OFF_FILE,
  FeatureFile,
  parseFeatureFile,
  resolveFlag,
} from './feature-flags';

/** How long a loaded flag file is reused before re-reading from disk. */
export const FEATURE_CACHE_TTL_MS = 30_000;

/**
 * Loads config/features.json with a short cache, so an edit takes effect
 * within ~30 seconds without a rebuild or restart.
 *
 * Path: FEATURES_FILE env var, or <repo>/config/features.json relative to the
 * service directory (works in dev and in the Docker image layout — the
 * compose file mounts config/ read-only for the same reason as the gateway).
 *
 * FAIL CLOSED: if the file can't be read or parsed, the last good file is
 * kept; if none has ever loaded, every flag is OFF.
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
    const path =
      process.env.FEATURES_FILE ??
      resolve(process.cwd(), '../../config/features.json');
    try {
      const file = parseFeatureFile(JSON.parse(readFileSync(path, 'utf8')));
      this.lastGood = file;
      return file;
    } catch (err) {
      const msg = (err as Error).message;
      this.logger.error(
        `Feature flags not reloaded from ${path}: ${msg}. ` +
          (this.lastGood ? 'Keeping last good file.' : 'All flags OFF.'),
      );
      return this.lastGood ?? ALL_OFF_FILE;
    }
  }
}
