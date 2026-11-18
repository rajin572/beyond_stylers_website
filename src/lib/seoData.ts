import { getAllStylists, getCategories } from "@/service/StylistService/StylistServiceApi";
import { ICategory, IStylist } from "@/types";

// Public records for the sitemap and llms-full.txt. Fetched per request (never a build-time
// snapshot) and paged through the whole API, capped so a huge catalogue can't hang the route.
const PAGE_SIZE = 100;
const MAX_PAGES = 20;

/** Stylist profile URL. Stylist pages are keyed by business name, not `_id`. */
export const stylistPath = (businessName: string) =>
  `/beauty-pros/${encodeURIComponent(businessName)}`;

export const categoryPath = (categoryId: string) => `/explore/${categoryId}`;

export async function getAllPublicStylists(): Promise<IStylist[]> {
  const all: IStylist[] = [];
  for (let page = 1; page <= MAX_PAGES; page++) {
    const res = await getAllStylists({ page: String(page), limit: String(PAGE_SIZE) });
    const batch: IStylist[] = res?.data ?? [];
    all.push(...batch.filter((s) => s?.businessName));
    const totalPage = Number(res?.meta?.totalPage ?? 1);
    if (!batch.length || page >= totalPage) break;
  }
  return all;
}

export async function getAllPublicCategories(): Promise<ICategory[]> {
  const all: ICategory[] = [];
  for (let page = 1; page <= MAX_PAGES; page++) {
    const res = await getCategories(page, undefined, PAGE_SIZE);
    const batch: ICategory[] = res?.data?.categories ?? [];
    all.push(...batch);
    const totalPage = Number(res?.data?.meta?.totalPage ?? 1);
    if (!batch.length || page >= totalPage) break;
  }
  return all;
}
