import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow next/image to load images from placehold.co (placeholder images)
  // Replace this with your actual image host once you add real photos
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "placehold.co",
      },
    ],
  },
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
