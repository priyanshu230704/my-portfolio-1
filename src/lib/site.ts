/**
 * Public URL of the site, used for canonical links, the sitemap and share images.
 * Order: explicit env var → Vercel's stable production domain → fallback.
 * VERCEL_URL is deliberately not used: it is the per-deployment address
 * (…-abc123.vercel.app), which would leak into canonicals and the sitemap.
 */
export function getSiteUrl() {
  const url =
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://priyanshuchavda.vercel.app");

  return url.replace(/\/$/, "");
}
