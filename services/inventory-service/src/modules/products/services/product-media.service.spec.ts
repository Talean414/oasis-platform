import sharp from 'sharp';
import { BadRequestException, NotFoundException } from '@nestjs/common';
import { ProductMediaService } from './product-media.service';
import { MediaStorageProvider } from './media-storage.provider';

const PRODUCT_ID = 'a3c84df0-9044-4aa0-9a1d-401c962b4d44';
const IMAGE_ID = 'd2db7f12-a9e6-4908-a2f3-0e4a640a67dc';

function uploadFile(buffer: Buffer, format = 'image/jpeg'): Express.Multer.File {
  return { buffer, size: buffer.length, mimetype: format, originalname: 'product.jpg', fieldname: 'file', encoding: '7bit', destination: '', filename: '', path: '', stream: null as any };
}

describe('ProductMediaService', () => {
  let images: string | null;
  let storage: jest.Mocked<Pick<MediaStorageProvider, 'put' | 'url' | 'deleteImage' | 'publicBaseUrl'>>;
  let prisma: any;
  let service: ProductMediaService;
  let source: Buffer;

  beforeEach(async () => {
    images = null;
    source = await sharp({ create: { width: 1600, height: 900, channels: 3, background: '#d5a05f' } }).jpeg().toBuffer();
    storage = {
      publicBaseUrl: 'https://media.shopoasis.ke',
      put: jest.fn().mockResolvedValue(undefined),
      url: jest.fn((key: string) => `https://media.shopoasis.ke/${key}`),
      deleteImage: jest.fn().mockResolvedValue(undefined),
    };
    prisma = {
      product: {
        findUnique: jest.fn().mockImplementation(async ({ where }: any) => where.id === PRODUCT_ID ? { id: PRODUCT_ID, images } : null),
        update: jest.fn().mockImplementation(async ({ data }: any) => { images = data.images; return { id: PRODUCT_ID, images }; }),
      },
    };
    service = new ProductMediaService(prisma, storage as unknown as MediaStorageProvider);
  });

  it('rejects empty, oversized, corrupt, and unsupported payloads', async () => {
    await expect(service.upload(PRODUCT_ID, uploadFile(Buffer.alloc(0)))).rejects.toBeInstanceOf(BadRequestException);
    await expect(service.upload(PRODUCT_ID, uploadFile(Buffer.alloc(10 * 1024 * 1024 + 1)))).rejects.toBeInstanceOf(BadRequestException);
    await expect(service.upload(PRODUCT_ID, uploadFile(Buffer.from('not an image')))).rejects.toBeInstanceOf(BadRequestException);
    const gif = await sharp({ create: { width: 2, height: 2, channels: 3, background: '#ffffff' } }).gif().toBuffer();
    await expect(service.upload(PRODUCT_ID, uploadFile(gif, 'image/gif'))).rejects.toBeInstanceOf(BadRequestException);
    expect(storage.put).not.toHaveBeenCalled();
  });

  it('writes deterministic hash-suffixed WebP variants without enlarging small originals', async () => {
    const small = await sharp({ create: { width: 240, height: 120, channels: 3, background: '#123456' } }).png().toBuffer();
    const result = await service.upload(PRODUCT_ID, uploadFile(small, 'image/png'));
    expect(result.width).toBe(240);
    expect(result.height).toBe(120);
    expect(storage.put).toHaveBeenCalledTimes(3);
    const keys = storage.put.mock.calls.map(([key]) => key);
    expect(keys.map((key) => key.split('/').at(-1)?.split('-')[0]).sort()).toEqual(['full', 'medium', 'thumb']);
    const hash = require('node:crypto').createHash('sha256').update(small).digest('hex').slice(0, 8);
    expect(keys.every((key) => key.endsWith(`-${hash}.webp`))).toBe(true);
    for (const [, buffer] of storage.put.mock.calls) {
      const metadata = await sharp(buffer).metadata();
      expect(metadata.format).toBe('webp');
      expect(metadata.width).toBeLessThanOrEqual(240);
      expect(metadata.height).toBeLessThanOrEqual(120);
    }
    expect(images).toBe(result.medium);
  });

  it('replaces and deletes images while cleaning obsolete storage variants', async () => {
    const oldPrefix = `products/${PRODUCT_ID}/${IMAGE_ID}/`;
    images = `https://media.shopoasis.ke/${oldPrefix}medium-1234abcd.webp`;
    const replacement = await service.upload(PRODUCT_ID, uploadFile(source), IMAGE_ID);
    expect(storage.deleteImage).toHaveBeenCalledWith(oldPrefix);
    expect(images).toBe(replacement.medium);

    const replacementId = replacement.id;
    await service.delete(PRODUCT_ID, replacementId);
    expect(images).toBeNull();
    expect(storage.deleteImage).toHaveBeenLastCalledWith(`products/${PRODUCT_ID}/${replacementId}/`);
  });

  it('rejects invalid paths and missing product/image records', async () => {
    await expect(service.upload('../escape', uploadFile(source))).rejects.toBeInstanceOf(BadRequestException);
    await expect(service.upload('11111111-1111-1111-1111-111111111111', uploadFile(source))).rejects.toBeInstanceOf(NotFoundException);
    await expect(service.delete(PRODUCT_ID, IMAGE_ID)).rejects.toBeInstanceOf(NotFoundException);
  });
});
