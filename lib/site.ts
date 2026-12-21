const DEFAULT_PRODUCTION_URL = "https://skiconstruction.in";

function normalizeSiteUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim().replace(/\/$/, "");
  if (!trimmed) return DEFAULT_PRODUCTION_URL;
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

/** Absolute site origin used for canonical URLs, sitemap and Open Graph. */
export const siteUrl = normalizeSiteUrl(
  process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    DEFAULT_PRODUCTION_URL,
);
