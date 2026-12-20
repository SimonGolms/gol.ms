import type { NextConfig } from 'next';

const securityHeaders = [
  // Only framing is restricted; a script policy would need nonces for the inline theme and JSON-LD scripts
  { key: 'Content-Security-Policy', value: "frame-ancestors 'none'" },
  { key: 'Permissions-Policy', value: 'camera=(), geolocation=(), microphone=()' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
];

const nextConfig: NextConfig = {
  headers: async () => [{ headers: securityHeaders, source: '/:path*' }],
  poweredByHeader: false,
  trailingSlash: true,
};

export default nextConfig;
