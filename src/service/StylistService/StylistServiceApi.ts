/* eslint-disable @typescript-eslint/no-explicit-any */
import { fetchWithAuth } from "@/lib/fetchWraper";

type SearchParams = { [key: string]: string | string[] | undefined };

// Plain server-side read (no "use server"): used from Server Components for SSR.
export const getAllStylists = async (searchParams: SearchParams = {}) => {
  const params = new URLSearchParams();

  // pagination defaults
  params.set("page", String(searchParams.page ?? 1));
  params.set("limit", String(searchParams.limit ?? 10));

  // forward filter params only when present
  const keys = [
    "lat",
    "long",
    "range",
    "workType",
    "treatments",
    "minimumRating",
    "specificDate",
    "search",
  ];
  keys.forEach((key) => {
    const value = searchParams[key];
    if (value !== undefined && value !== "") {
      params.set(key, String(value));
    }
  });

  try {
    const res = await fetchWithAuth(`/stylist-services/all?${params.toString()}`, {
      cache: "no-store",
    });
    return await res.json();
  } catch (error: any) {
    return Error(error);
  }
};
