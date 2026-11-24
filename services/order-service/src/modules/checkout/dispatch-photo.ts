import { BadRequestException } from '@nestjs/common';
import sharp from 'sharp';

// Fits the default 100 KB JSON body limit, including proof metadata.
const MAX_INPUT_BYTES = 60_000;
export async function sanitizeDispatchPhoto(value: unknown): Promise<Buffer> {
  if (typeof value !== 'string' || value.length > 80_000 || !/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(value)) throw new BadRequestException('Invalid proof image');
  const input = Buffer.from(value, 'base64');
  if (!input.length || input.length > MAX_INPUT_BYTES || input.toString('base64') !== value) throw new BadRequestException('Invalid proof image');
  try {
    const image = sharp(input, { limitInputPixels: 16_000_000, failOn: 'warning', animated: false });
    const meta = await image.metadata();
    if (!['jpeg', 'png', 'webp'].includes(meta.format ?? '') || (meta.pages ?? 1) !== 1 || !meta.width || !meta.height || meta.width < 100 || meta.height < 100) throw new Error('Unsupported image');
    // Decode and re-encode: strips metadata and never serves attacker-supplied bytes.
    const output = await image.rotate().resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true }).jpeg({ quality: 80 }).toBuffer();
    if (output.length > 262144) throw new Error('Image too large');
    return output;
  } catch { throw new BadRequestException('Invalid or unsupported proof image'); }
}
