import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  webpack: (config) => {
    // Prevent Webpack scope-hoisting bug on Next.js 16 `next/og` CJS export:
    // `Cannot get final name for export "ImageResponse" of next/dist/server/og/image-response.js`
    config.optimization = config.optimization || {};
    config.optimization.concatenateModules = false;
    return config;
  },
};

export default nextConfig;
