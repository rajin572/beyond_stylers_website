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
