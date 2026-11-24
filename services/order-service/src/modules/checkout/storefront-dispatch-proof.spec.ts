import sharp from 'sharp';
import { sanitizeDispatchPhoto } from './dispatch-photo';

describe('private dispatch photo processing', () => {
  it('decodes and re-encodes supported images without metadata', async () => {
    const input = await sharp({ create: { width: 200, height: 150, channels: 3, background: '#ab34ac' } }).jpeg().withMetadata().toBuffer();
    const result = await sanitizeDispatchPhoto(input.toString('base64'));
    const meta = await sharp(result).metadata();
    expect(meta.format).toBe('jpeg'); expect(meta.exif).toBeUndefined();
  });
  it('rejects invalid content, small images and oversized or noncanonical input', async () => {
    await expect(sanitizeDispatchPhoto(Buffer.from('<svg></svg>').toString('base64'))).rejects.toThrow();
    await expect(sanitizeDispatchPhoto('a'.repeat(80004))).rejects.toThrow();
    await expect(sanitizeDispatchPhoto('YQ')).rejects.toThrow();
    const tiny = await sharp({ create: { width: 20, height: 20, channels: 3, background: '#fff' } }).jpeg().toBuffer();
    await expect(sanitizeDispatchPhoto(tiny.toString('base64'))).rejects.toThrow();
  });
});
