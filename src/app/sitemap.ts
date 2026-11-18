import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/config/site";
import { isIndexingAllowed } from "@/helpers/config/envConfig";
import {
  categoryPath,
  getAllPublicCategories,
  getAllPublicStylists,
  stylistPath,
} from "@/lib/seoData";

// Built per request from the API so new stylists and categories appear immediately.
export const dynamic = "force-dynamic";

const staticPaths = [
  "/",
  "/beauty-pros",
  "/explore",
  "/how-it-works",
  "/about-us",
  "/contact",
  "/terms-of-service",
  "/privacy-policy",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Non-live deployments publish an empty sitemap.
  if (!isIndexingAllowed()) return [];

  // Dynamic entries are best-effort: if the API is down we still emit the static pages.
  const [stylists, categories] = await Promise.all([
    getAllPublicStylists().catch(() => []),
    getAllPublicCategories().catch(() => []),
  ]);

  return [
    ...staticPaths.map((path) => ({ url: absoluteUrl(path) })),
    // The stylist list endpoint has no updated date, so no lastmod (a fake "now" is worse).
    ...stylists.map((s) => ({ url: absoluteUrl(stylistPath(s.businessName)) })),
    ...categories.map((c) => ({
      url: absoluteUrl(categoryPath(c._id)),
      ...(c.updatedAt ? { lastModified: new Date(c.updatedAt) } : {}),
    })),
  ];
}
