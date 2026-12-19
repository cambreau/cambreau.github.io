import type { NextConfig } from "next";

/**
 * Configuration Next.js du portfolio.
 *
 * Le site est un export 100 % statique (`output: "export"`) : aucun serveur
 * Node n'est nécessaire en production, le dossier `out/` peut être servi par
 * n'importe quel hébergeur statique (Vercel, GitHub Pages, Netlify…).
 *
 * Conséquences de l'export statique :
 * - `cacheComponents` et `partialPrefetching` ne sont pas supportés et
 *   restent donc désactivés ;
 * - pas de Proxy/Middleware, de redirections serveur ni de Server Actions ;
 * - l'optimisation d'images par défaut est désactivée (`unoptimized`).
 *
 * @see node_modules/next/dist/docs/app/guides/static-exports.md
 */
const nextConfig: NextConfig = {
  output: "export",
  /** Génère `/fr/projects/index.html`, plus simple à servir sur un hôte statique. */
  trailingSlash: true,
  images: {
    unoptimized: true,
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
