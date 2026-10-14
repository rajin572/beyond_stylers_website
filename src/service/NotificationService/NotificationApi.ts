import { fetchWithAuth } from "@/lib/fetchWraper";
import { unstable_rethrow } from "next/navigation";

// GET /notifications/my-notifications → data.{ notification[], meta }
// Server-side fetch for the SSR notifications page.
export const getMyNotifications = async (page = 1, limit = 10) => {
  try {
    const res = await fetchWithAuth(
      `/notifications/my-notifications?page=${page}&limit=${limit}`,
      { cache: "no-store" }
    );
    return await res.json();
  } catch (error) {
    unstable_rethrow(error);
    return null;
  }
};
