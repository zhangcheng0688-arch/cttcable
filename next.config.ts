import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'img.cttcable.com' },
      { protocol: 'https', hostname: 'cdn.sanity.io' },
    ],
  },
  // Skip Sanity type checking during build for now
  typescript: {
    ignoreBuildErrors: false,
  },
};

export default nextConfig;
