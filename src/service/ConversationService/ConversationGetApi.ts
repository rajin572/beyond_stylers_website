import { fetchWithAuth } from "@/lib/fetchWraper";

// ── Chat list ─────────────────────────────────────────────────────────────────

// GET /chats/list → data.chats (the current user's conversations)
export const getChatList = async () => {
  try {
    const res = await fetchWithAuth(`/chats/list`, { cache: "no-store" });
    return await res.json();
  } catch {
    return null;
  }
};
