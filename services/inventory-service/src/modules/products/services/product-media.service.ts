import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { createHash, randomUUID } from 'node:crypto';
import sharp from 'sharp';
import { PrismaService } from '../../../prisma/prisma.service';
import { MediaStorageProvider } from './media-storage.provider';

const MAX_BYTES = 10 * 1024 * 1024;
const ALLOWED_FORMATS = new Set(['jpeg', 'png', 'webp', 'avif']);
const WIDTHS = { thumb: 400, medium: 800, full: 1200 } as const;

type Variant = keyof typeof WIDTHS;

@Injectable()
export class ProductMediaService {
  private activeJobs = 0;
  private readonly waiters: Array<() => void> = [];

  constructor(private readonly prisma: PrismaService, private readonly storage: MediaStorageProvider) {}

  private async withSlot<T>(job: () => Promise<T>): Promise<T> {
    if (this.activeJobs >= 2) await new Promise<void>((resolve) => this.waiters.push(resolve));
    this.activeJobs++;
    try { return await job(); }
    finally { this.activeJobs--; this.waiters.shift()?.(); }
  }

  private storedImagePrefix(url: string) {
    try {
      const parsed = new URL(url);
      if (parsed.origin !== this.storage.publicBaseUrl) return null;
      const key = decodeURIComponent(parsed.pathname.replace(/^\//, ''));
      const match = key.match(/^(products\/[0-9a-f-]{36}\/[0-9a-f-]{36})\/(?:thumb|medium|full)-[a-f0-9]{8}\.webp$/i);
      return match?.[1] ? `${match[1]}/` : null;
    } catch { return null; }
  }

  async upload(productId: string, file?: Express.Multer.File, replaceImageId?: string) {
    if (!/^[0-9a-f-]{36}$/i.test(productId)) throw new BadRequestException('Invalid product id');
    if (!file?.buffer || file.size === 0 || file.buffer.length === 0) throw new BadRequestException('Image file is empty');
    if (file.size > MAX_BYTES || file.buffer.length > MAX_BYTES) throw new BadRequestException('Image must be 10 MB or smaller');
    if (replaceImageId && !/^[0-9a-f-]{36}$/i.test(replaceImageId)) throw new BadRequestException('Invalid image id');

    const product = await this.prisma.product.findUnique({ where: { id: productId }, select: { id: true, images: true } });
    if (!product) throw new NotFoundException('Product not found');

    let metadata: sharp.Metadata;
    try { metadata = await sharp(file.buffer, { failOn: 'error', limitInputPixels: 40_000_000 }).metadata(); }
    catch { throw new BadRequestException('File is not a valid image'); }
    if (!metadata.format || !ALLOWED_FORMATS.has(metadata.format)) throw new BadRequestException('Only JPEG, PNG, WebP and AVIF images are supported');

    return this.withSlot(async () => {
      const imageId = randomUUID();
      const hash = createHash('sha256').update(file.buffer).digest('hex').slice(0, 8);
      const prefix = `products/${productId}/${imageId}/`;
      const urls: Record<Variant, string> = {} as Record<Variant, string>;
      try {
        for (const variant of Object.keys(WIDTHS) as Variant[]) {
          const output = await sharp(file.buffer, { failOn: 'error', limitInputPixels: 40_000_000 })
            .rotate()
            .resize({ width: WIDTHS[variant], withoutEnlargement: true })
            .webp({ quality: 82, effort: 4 })
            .toBuffer();
          const key = `${prefix}${variant}-${hash}.webp`;
          await this.storage.put(key, output);
          urls[variant] = this.storage.url(key);
        }
      } catch (error) {
        await this.storage.deleteImage(prefix).catch(() => undefined);
        if (error instanceof BadRequestException) throw error;
        throw new BadRequestException('Image could not be processed');
      }

      const existing = (product.images || '').split(',').map((value) => value.trim()).filter(Boolean);
      let replacedPrefix: string | null = null;
      let next: string[];
      if (replaceImageId) {
        const expectedPrefix = `products/${productId}/${replaceImageId}/`;
        const index = existing.findIndex((url) => this.storedImagePrefix(url) === expectedPrefix);
        if (index < 0) {
          await this.storage.deleteImage(prefix);
          throw new NotFoundException('Image to replace was not found');
        }
        replacedPrefix = this.storedImagePrefix(existing[index]);
        next = [...existing];
        next[index] = urls.medium;
      } else {
        next = [...existing, urls.medium];
      }
      try {
        await this.prisma.product.update({ where: { id: productId }, data: { images: next.join(',') || null } });
      } catch (error) {
        await this.storage.deleteImage(prefix).catch(() => undefined);
        throw error;
      }
      if (replacedPrefix && replacedPrefix !== prefix) await this.storage.deleteImage(replacedPrefix);
      return { id: imageId, ...urls, width: metadata.width, height: metadata.height };
    });
  }

  async delete(productId: string, imageId: string) {
    if (!/^[0-9a-f-]{36}$/i.test(imageId)) throw new BadRequestException('Invalid image id');
    const product = await this.prisma.product.findUnique({ where: { id: productId }, select: { id: true, images: true } });
    if (!product) throw new NotFoundException('Product not found');
    const expectedPrefix = `products/${productId}/${imageId}/`;
    const existing = (product.images || '').split(',').map((value) => value.trim()).filter(Boolean);
    const target = existing.find((url) => this.storedImagePrefix(url) === expectedPrefix);
    if (!target) throw new NotFoundException('Product image not found');
    const prefix = this.storedImagePrefix(target);
    await this.prisma.product.update({ where: { id: productId }, data: { images: existing.filter((url) => url !== target).join(',') || null } });
    if (prefix) await this.storage.deleteImage(prefix);
    return { deleted: true, imageId };
  }
}
