const DEFAULT_PRODUCTION_URL = "https://skiconstruction.vercel.app";

function normalizeSiteUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim().replace(/\/$/, "");
  if (!trimmed) return DEFAULT_PRODUCTION_URL;
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

/**
 * Centralized, environment-aware site origin used for canonical URLs,
 * sitemap, robots.txt, Open Graph, Twitter cards, and JSON-LD schemas.
 * Supports custom domains via NEXT_PUBLIC_SITE_URL without touching page files.
 */
export const siteUrl = normalizeSiteUrl(
  process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    DEFAULT_PRODUCTION_URL,
);

/** Disables search engine indexing on Vercel preview/staging deployments. */
export const isPreviewOrStaging =
  process.env.VERCEL_ENV === "preview" ||
  process.env.NEXT_PUBLIC_ALLOW_INDEXING === "false";
