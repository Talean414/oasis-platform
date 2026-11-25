import { Injectable } from '@nestjs/common';
import { DeleteObjectsCommand, ListObjectsV2Command, PutObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { mkdir, unlink } from 'node:fs/promises';
import { dirname, resolve, sep } from 'node:path';

const KEY_PATTERN = /^products\/[0-9a-f-]{36}\/[0-9a-f-]{36}\/(?:thumb|medium|full)-[a-f0-9]{8}\.webp$/i;
const IMAGE_PREFIX_PATTERN = /^products\/[0-9a-f-]{36}\/[0-9a-f-]{36}\/$/i;

@Injectable()
export class MediaStorageProvider {
  readonly publicBaseUrl = (process.env.MEDIA_PUBLIC_BASE_URL || 'https://media.shopoasis.ke').replace(/\/$/, '');
  private readonly driver = (process.env.MEDIA_DRIVER || 'local').toLowerCase();
  private readonly root = resolve(process.env.MEDIA_LOCAL_ROOT || '/var/lib/oasis/media');
  private readonly bucket = process.env.R2_BUCKET || '';
  private readonly s3?: S3Client;

  constructor() {
    if (this.driver !== 'local' && this.driver !== 'r2') throw new Error('MEDIA_DRIVER must be local or r2');
    if (this.driver === 'r2') {
      const endpoint = process.env.R2_ENDPOINT;
      const accessKeyId = process.env.R2_ACCESS_KEY_ID;
      const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY;
      if (!endpoint || !accessKeyId || !secretAccessKey || !this.bucket) throw new Error('R2_ENDPOINT, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY and R2_BUCKET are required for MEDIA_DRIVER=r2');
      this.s3 = new S3Client({ endpoint, region: 'auto', credentials: { accessKeyId, secretAccessKey } });
    }
  }

  private safeKey(key: string) {
    if (!KEY_PATTERN.test(key)) throw new Error('Unsafe media key');
    const target = resolve(this.root, key);
    if (!target.startsWith(`${this.root}${sep}`)) throw new Error('Unsafe media path');
    return target;
  }

  url(key: string) {
    this.safeKey(key);
    return `${this.publicBaseUrl}/${key.split('/').map(encodeURIComponent).join('/')}`;
  }

  async put(key: string, body: Buffer) {
    const contentType = 'image/webp';
    if (this.driver === 'r2') {
      await this.s3!.send(new PutObjectCommand({ Bucket: this.bucket, Key: key, Body: body, ContentType: contentType, CacheControl: 'public, max-age=31536000, immutable' }));
      return;
    }
    const path = this.safeKey(key);
    await mkdir(dirname(path), { recursive: true });
    const { writeFile } = await import('node:fs/promises');
    await writeFile(path, body, { mode: 0o644 });
  }

  async deleteImage(prefix: string) {
    if (!IMAGE_PREFIX_PATTERN.test(prefix)) throw new Error('Unsafe media prefix');
    if (this.driver === 'r2') {
      let continuationToken: string | undefined;
      do {
        const page = await this.s3!.send(new ListObjectsV2Command({ Bucket: this.bucket, Prefix: prefix, ContinuationToken: continuationToken }));
        const keys = (page.Contents || []).map((object) => object.Key).filter((key): key is string => !!key && key.startsWith(prefix) && KEY_PATTERN.test(key));
        for (let index = 0; index < keys.length; index += 1000) {
          const batch = keys.slice(index, index + 1000);
          await this.s3!.send(new DeleteObjectsCommand({ Bucket: this.bucket, Delete: { Objects: batch.map((Key) => ({ Key })) } }));
        }
        continuationToken = page.IsTruncated ? page.NextContinuationToken : undefined;
      } while (continuationToken);
      return;
    }
    for (const variant of ['thumb', 'medium', 'full']) {
      for (const hash of await this.localHashes(prefix, variant)) {
        await unlink(this.safeKey(`${prefix}${variant}-${hash}.webp`)).catch((error: NodeJS.ErrnoException) => { if (error.code !== 'ENOENT') throw error; });
      }
    }
  }

  private async localHashes(prefix: string, variant: string): Promise<string[]> {
    const { readdir } = await import('node:fs/promises');
    // Enumerate only the validated image directory; never accept a caller path.
    const directory = resolve(this.root, prefix);
    if (!directory.startsWith(`${this.root}${sep}`)) throw new Error('Unsafe media path');
    const names = await readdir(directory).catch((error: NodeJS.ErrnoException) => { if (error.code === 'ENOENT') return []; throw error; });
    return names.map((name) => name.match(new RegExp(`^${variant}-([a-f0-9]{8})\\.webp$`, 'i'))?.[1]).filter((hash): hash is string => !!hash);
  }
}
