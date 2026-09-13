import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import {
  getAllStylists,
  getCategories,
} from "@/service/StylistService/StylistServiceApi";
import { IStylist, ICategory } from "@/types";

type ChangeFreq = MetadataRoute.Sitemap[number]["changeFrequency"];

const staticRoutes: {
  path: string;
  priority: number;
  changeFrequency: ChangeFreq;
}[] = [
    { path: "/", priority: 1, changeFrequency: "daily" },
    { path: "/beauty-pros", priority: 0.9, changeFrequency: "daily" },
    { path: "/explore", priority: 0.8, changeFrequency: "weekly" },
    { path: "/about-us", priority: 0.5, changeFrequency: "monthly" },
    { path: "/how-it-works", priority: 0.5, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.4, changeFrequency: "monthly" },
    { path: "/terms-of-service", priority: 0.2, changeFrequency: "yearly" },
    { path: "/privacy-policy", priority: 0.2, changeFrequency: "yearly" },
  ];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const base: MetadataRoute.Sitemap = staticRoutes.map((r) => ({
    url: `${siteConfig.url}${r.path}`,
    lastModified: now,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));

  // Dynamic entries are best-effort — if the API is unreachable at build/request
  // time we still emit a valid sitemap of the static pages.
  let stylistUrls: MetadataRoute.Sitemap = [];
  try {
    const res = await getAllStylists({ page: "1", limit: "100" });
    const stylists: IStylist[] = res?.data ?? [];
    stylistUrls = stylists.map((s) => ({
      url: `${siteConfig.url}/beauty-pros/${encodeURIComponent(s.businessName)}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    }));
  } catch {
    stylistUrls = [];
  }

  let portfolioUrls: MetadataRoute.Sitemap = [];
  try {
    const res = await getCategories(1, undefined, 100);
    const categories: ICategory[] = res?.data?.categories ?? [];
    portfolioUrls = categories.map((c) => ({
      url: `${siteConfig.url}/explore/${c._id}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.6,
    }));
  } catch {
    portfolioUrls = [];
  }

  return [...base, ...stylistUrls, ...portfolioUrls];
}
