/**
 * Canonical public origin, shared by metadataBase, robots, sitemap and the OG image.
 * Resolution order:
 *  1. NEXT_PUBLIC_SITE_URL (explicit custom domain)
 *  2. VERCEL_PROJECT_PRODUCTION_URL (Vercel injects the production domain automatically)
 *  3. http://localhost:3000 (local development)
 */
function resolveSiteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : undefined) ??
    "http://localhost:3000";

  return raw.trim().replace(/\/+$/, "");
}

export const siteUrl = resolveSiteUrl();

/** Host without protocol, or null while running locally (so it is never printed on the OG image). */
export const siteHost: string | null = (() => {
  const { hostname, host } = new URL(siteUrl);
  return hostname === "localhost" || hostname === "127.0.0.1" ? null : host;
})();
