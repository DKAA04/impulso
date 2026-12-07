import type { NextConfig } from "next";

const basePath = "/incuba-school";

// Export estático para public_html/incuba-school/ en Hostinger (ver docs/BRIEF.md §4).
// cacheComponents y partialPrefetching no están soportados con output: "export"
// (node_modules/next/dist/docs/app/guides/static-exports.md, "With Cache Components").
const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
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
