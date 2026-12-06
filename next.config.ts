import type { NextConfig } from "next";

/**
 * Two build modes:
 *  - default (`npm run dev` / `npm run build`): full Next.js with Cache Components.
 *  - GitHub Pages (`PAGES_BASE_PATH=/repo-name npm run build`): a fully static export served from a sub-path.
 *    Static export doesn't support Cache Components / Partial Prefetching yet, so they're switched off there.
 */
const pagesBase = process.env.PAGES_BASE_PATH;
const isPages = pagesBase !== undefined;

const nextConfig: NextConfig = {
  ...(isPages
    ? {
        output: "export",
        basePath: pagesBase || undefined,
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {
        cacheComponents: true,
        partialPrefetching: true,
      }),
  env: { NEXT_PUBLIC_BASE_PATH: pagesBase ?? "" },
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
