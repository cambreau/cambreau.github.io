/**
 * @file Site-wide configuration.
 */

/**
 * Public URL of the deployed site, without a trailing slash. Used to build
 * absolute URLs (canonical, `hreflang`, Open Graph).
 *
 * Set `NEXT_PUBLIC_SITE_URL` at build time (e.g. in the Vercel project
 * settings); falls back to the local dev server.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/$/, "");
