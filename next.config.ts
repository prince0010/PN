import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets phones/other PCs on the LAN load dev assets.
  allowedDevOrigins: ["192.168.1.12"],
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
