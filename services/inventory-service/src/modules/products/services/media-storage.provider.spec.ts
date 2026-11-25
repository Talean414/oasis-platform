import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { MediaStorageProvider } from './media-storage.provider';

describe('MediaStorageProvider (local)', () => {
  let root: string;
  let provider: MediaStorageProvider;
  const productId = 'a3c84df0-9044-4aa0-9a1d-401c962b4d44';
  const imageId = 'd2db7f12-a9e6-4908-a2f3-0e4a640a67dc';

  beforeEach(async () => {
    root = await mkdtemp(join(tmpdir(), 'oasis-media-'));
    process.env.MEDIA_DRIVER = 'local';
    process.env.MEDIA_LOCAL_ROOT = root;
    process.env.MEDIA_PUBLIC_BASE_URL = 'https://media.shopoasis.ke';
    provider = new MediaStorageProvider();
  });
  afterEach(async () => { await rm(root, { recursive: true, force: true }); });

  it('enforces key/path safety, creates public URLs, writes and deletes image variants', async () => {
    const prefix = `products/${productId}/${imageId}/`;
    const key = `${prefix}medium-1234abcd.webp`;
    await expect(provider.put(key, Buffer.from('webp bytes'))).resolves.toBeUndefined();
    expect(provider.url(key)).toBe(`https://media.shopoasis.ke/${key}`);
    await expect(readFile(join(root, key))).resolves.toEqual(Buffer.from('webp bytes'));
    expect(() => provider.url('../outside.webp')).toThrow();
    await expect(provider.deleteImage('../../')).rejects.toThrow();
    await provider.deleteImage(prefix);
    await expect(readFile(join(root, key))).rejects.toMatchObject({ code: 'ENOENT' });
  });
});
