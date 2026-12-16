import type { NextConfig } from 'next';
const APIOrigin = process.env.APIOrigin?.trim().replace(/\/+$/, '');
if (!APIOrigin) throw new Error('Missing Environment Variable APIOrigin');
const production = process.env.NODE_ENV === 'production';
const uploadOrigin = process.env.uploadOrigin?.trim().replace(/\/+$/, '');
const contentSecurityPolicy = `default-src 'self'; script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https://qr.sepay.vn; font-src 'self' data:; media-src 'self' blob:; connect-src 'self' ${uploadOrigin} https://cloudflareinsights.com; frame-src 'self'; frame-ancestors 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; upgrade-insecure-requests`;
const securityHeaders = [
  { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  { key: 'Content-Security-Policy', value: contentSecurityPolicy },
];
const config: NextConfig = {
  output: 'standalone',
  poweredByHeader: false,
  agentRules: false,
  htmlLimitedBots: /./,
  experimental: { agentUpgrade: false },
  async headers() {
    if (!production) return [];
    if (!uploadOrigin) throw new Error('Missing Environment Variable uploadOrigin');
    return [{ source: '/:path*', headers: securityHeaders }];
  },
  async rewrites() {
    return production ? [] : [{ source: '/api/:path*', destination: `${APIOrigin}/api/:path*` }];
  },
};
export default config;