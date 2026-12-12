import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A package-lock.json in the home folder makes Next guess the wrong workspace root
  turbopack: { root: process.cwd() },
  images: {
    formats: ["image/avif", "image/webp"],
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
