import type { NextConfig } from "next";
import { SITE_URL, WWW_HOST } from "./constants/site";

const nextConfig: NextConfig = {
  // A package-lock.json in the home folder makes Next guess the wrong workspace root
  turbopack: { root: process.cwd() },
  // www → apex, one permanent hop, path and query kept. Vercel must serve the apex as primary
  // (Domains: flucks.in primary, www redirecting to it), or the two redirects loop.
  async redirects() {
    // Never redirect www to itself (if NEXT_PUBLIC_SITE_URL is ever set to the www host)
    if (new URL(SITE_URL).host === WWW_HOST) return [];
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: WWW_HOST }],
        destination: `${SITE_URL}/:path*`,
        statusCode: 301,
      },
    ];
  },
  images: {
    // AVIF encoding is very CPU-heavy and dev re-encodes on every cache miss, pinning every core.
    // Production keeps AVIF; dev uses WebP, which is many times cheaper to encode.
    formats: process.env.NODE_ENV === "development" ? ["image/webp"] : ["image/avif", "image/webp"],
    minimumCacheTTL: 2678400,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
};

export default nextConfig;
