import { registerAs } from '@nestjs/config';

// Keys stored in env vars have literal "\n" instead of real newlines.
// This helper restores them so RS256 works correctly.
const formatKey = (key: string | undefined): string => {
  if (!key) throw new Error('JWT key is missing from environment');
  return key.replace(/\\n/g, '\n');
};

export default registerAs('jwt', () => ({
  accessToken: {
    privateKey: formatKey(process.env.JWT_ACCESS_PRIVATE_KEY),
    publicKey: formatKey(process.env.JWT_ACCESS_PUBLIC_KEY),
    expiresIn: process.env.ACCESS_TOKEN_TTL,
  },
  refreshToken: {
    privateKey: formatKey(process.env.JWT_REFRESH_PRIVATE_KEY),
    publicKey: formatKey(process.env.JWT_REFRESH_PUBLIC_KEY),
    expiresIn: process.env.REFRESH_TOKEN_TTL,
  },
}));
