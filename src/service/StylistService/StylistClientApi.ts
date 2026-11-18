import { clientFetch } from "@/lib/clientFetch";

// Client-side stylist calls (used by interactive modals, e.g. reschedule).

// GET /profile/get-stylist-availability-by-userId/:stylistId → data[0] is the availability doc
export const getStylistAvailability = async (stylistId: string) => {
  try {
    const res = await clientFetch(`/profile/get-stylist-availability-by-userId/${stylistId}`, {
      cache: "no-store",
    });
    return await res.json();
  } catch {
    return null;
  }
};

// Business name for a stylist's user id (stylist pages are addressed by business name).
// GET /profile/get-business-details-with-availability/:stylistId → data.businessDetails.businessName
export const getStylistBusinessName = async (stylistId: string): Promise<string | null> => {
  try {
    const res = await clientFetch(`/profile/get-business-details-with-availability/${stylistId}`, {
      cache: "no-store",
    });
    const json = await res.json();
    const name = json?.data?.businessDetails?.businessName;
    return typeof name === "string" && name.trim() ? name : null;
  } catch {
    return null;
  }
};
