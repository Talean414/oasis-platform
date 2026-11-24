import type { NextConfig } from 'next';

// Vercel server-side rewrite; browser requests stay same-origin. Set to the
// HTTPS gateway origin (without /api) in Vercel; never put secrets here.
const gateway = process.env.OASIS_GATEWAY_ORIGIN?.replace(/\/$/, '');
const nextConfig: NextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return gateway ? [{ source: '/api/:path*', destination: `${gateway}/api/:path*` }] : [];
  },
};
export default nextConfig;
