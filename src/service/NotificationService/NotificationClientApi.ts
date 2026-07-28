import { clientFetch } from "@/lib/clientFetch";

// Client-side notification calls (used by the navbar bell + interactive lists).

// GET /notifications/my-unread-notifications → data.unreadCount
export const getUnreadCount = async () => {
  try {
    const res = await clientFetch(`/notifications/my-unread-notifications`, {
      cache: "no-store",
    });
    return await res.json();
  } catch {
    return null;
  }
};

// GET /notifications/my-notifications → data.{ notification[], meta }
export const getRecentNotifications = async (page = 1, limit = 6) => {
  try {
    const res = await clientFetch(
      `/notifications/my-notifications?page=${page}&limit=${limit}`,
      { cache: "no-store" }
    );
    return await res.json();
  } catch {
    return null;
  }
};

// PATCH /notifications/mark-read/:id
export const markNotificationRead = async (id: string) => {
  try {
    const res = await clientFetch(`/notifications/mark-read/${id}`, {
      method: "PATCH",
    });
    return await res.json();
  } catch {
    return null;
  }
};

// PATCH /notifications/read-all
export const markAllNotificationsRead = async () => {
  try {
    const res = await clientFetch(`/notifications/read-all`, {
      method: "PATCH",
    });
    return await res.json();
  } catch {
    return null;
  }
};
