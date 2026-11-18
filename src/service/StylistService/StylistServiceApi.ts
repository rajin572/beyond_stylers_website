import { fetchWithAuth } from "@/lib/fetchWraper";
import { unstable_rethrow } from "next/navigation";

type SearchParams = { [key: string]: string | string[] | undefined };

// ── Explore listing ───────────────────────────────────────────────────────────

export const getAllStylists = async (searchParams: SearchParams = {}) => {
  const params = new URLSearchParams();

  params.set("page", String(searchParams.page ?? 1));
  params.set("limit", String(searchParams.limit ?? 12));

  const keys = ["lat", "long", "range", "workType", "treatments", "minimumRating", "specificDate", "search"];
  keys.forEach((key) => {
    const value = searchParams[key];
    if (value !== undefined && value !== "") params.set(key, String(value));
  });

  try {
    const res = await fetchWithAuth(`/stylist-services/all?${params.toString()}`, { cache: "no-store" });
    return await res.json();
  } catch (error) {
    unstable_rethrow(error);
    return null;
  }
};

// ── Details: header ───────────────────────────────────────────────────────────

export const getStylistDetails = async (userId: string) => {
  try {
    const res = await fetchWithAuth(`/stylist-services/all/${userId}`, { cache: "no-store" });
    return await res.json();
  } catch (error) {
    unstable_rethrow(error);
    return null;
  }
};

// ── Details: services tab ─────────────────────────────────────────────────────

export const getStylistServices = async (stylistId: string, page = 1, limit = 10) => {
  try {
    const res = await fetchWithAuth(`/stylist-services/stylist/${stylistId}?page=${page}&limit=${limit}`, { cache: "no-store" });
    return await res.json();
  } catch (error) {
    unstable_rethrow(error);
    return null;
  }
};

// ── Details: portfolio tab ────────────────────────────────────────────────────

export const getStylistPortfolio = async (stylistId: string) => {
  try {
    const res = await fetchWithAuth(`/profile/style-gallery-images/${stylistId}`, { cache: "no-store" });
    return await res.json();
  } catch (error) {
    unstable_rethrow(error);
    return null;
  }
};

// ── Details: business-info tab ────────────────────────────────────────────────

export const getStylistBusinessInfo = async (stylistId: string) => {
  try {
    const res = await fetchWithAuth(`/profile/get-business-details-with-availability/${stylistId}`, { cache: "no-store" });
    return await res.json();
  } catch (error) {
    unstable_rethrow(error);
    return null;
  }
};

// ── Details: reviews tab ──────────────────────────────────────────────────────

export const getRatingOverview = async (stylistId: string) => {
  try {
    const res = await fetchWithAuth(`/service-reviews/rating-breakdown/${stylistId}`, { cache: "no-store" });
    return await res.json();
  } catch (error) {
    unstable_rethrow(error);
    return null;
  }
};

// sort: undefined = newest (API default), "createdAt" = oldest first
export const getStylistReviews = async (stylistId: string, sort?: string) => {
  const query = sort ? `?sort=${sort}` : "";
  try {
    const res = await fetchWithAuth(`/service-reviews/all/${stylistId}${query}`, { cache: "no-store" });
    return await res.json();
  } catch (error) {
    unstable_rethrow(error);
    return null;
  }
};

// ── Legal content ─────────────────────────────────────────────────────────────

export const getLegalContent = async (type: "termsCondition" | "privacyPolicy") => {
  try {
    // The only cached read on the site: legal text rarely changes (5 min, product decision).
    const res = await fetchWithAuth(`/legal?type=${type}`, { next: { revalidate: 300 } });
    return await res.json();
  } catch (error) {
    unstable_rethrow(error);
    return null;
  }
};

// ── Home: top-rated stylists ──────────────────────────────────────────────────

export const getTopRatedStylists = async () => {
  try {
    const res = await fetchWithAuth(`/profile/top-rated-stylist`, { cache: "no-store" });
    return await res.json();
  } catch (error) {
    unstable_rethrow(error);
    return null;
  }
};

// ── Home: top-liked portfolio ─────────────────────────────────────────────────

export const getTopLikedPortfolio = async () => {
  try {
    const res = await fetchWithAuth(`/profile/get-top-liked-verified-portfolio`, { cache: "no-store" });
    return await res.json();
  } catch (error) {
    unstable_rethrow(error);
    return null;
  }
};

// ── Portfolio categories ───────────────────────────────────────────────────────

export const getCategories = async (page = 1, searchTerm?: string, limit?: number) => {
  try {
    const params = new URLSearchParams();
    params.set("page", String(page));
    if (limit) params.set("limit", String(limit));
    if (searchTerm) params.set("searchTerm", searchTerm);
    const res = await fetchWithAuth(`/categories?${params.toString()}`, { cache: "no-store" });
    return await res.json();
  } catch (error) {
    unstable_rethrow(error);
    return null;
  }
};

// ── Portfolio items by category ───────────────────────────────────────────────

export const getPortfolioByCategory = async (categoryId: string, page = 1) => {
  try {
    const res = await fetchWithAuth(`/profile/get-portfolio-list-by-category/${categoryId}?page=${page}`, { cache: "no-store" });
    return await res.json();
  } catch (error) {
    unstable_rethrow(error);
    return null;
  }
};
