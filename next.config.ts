import type { NextConfig } from "next";

/**
 * Next.js configuration for the portfolio.
 *
 * The site is a fully static export (`output: "export"`): no Node server is
 * needed in production, and the `out/` folder can be served by any static
 * host (GitHub Pages, Netlify, any web server…).
 *
 * Consequences of the static export:
 * - `cacheComponents` and `partialPrefetching` are not supported, so they
 *   stay disabled;
 * - no Proxy/Middleware, server redirects or Server Actions;
 * - the default image optimizer is disabled (`unoptimized`).
 *
 * @see node_modules/next/dist/docs/app/guides/static-exports.md
 */
const nextConfig: NextConfig = {
  output: "export",
  /** Emits `/fr/projects/index.html`, which is simpler to serve from a static host. */
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  experimental: {
    /**
     * The site has several root layouts (`app/[locale]` and the language
     * choice page), so unmatched URLs use `app/global-not-found.tsx`.
     */
    globalNotFound: true,
  },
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
