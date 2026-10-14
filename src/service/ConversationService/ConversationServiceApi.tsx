"use server";
/* eslint-disable @typescript-eslint/no-explicit-any */
import TagTypes from "@/helpers/TagTypes";
import { fetchWithAuth } from "@/lib/fetchWraper";
import { updateTag } from "next/cache";
import { unstable_rethrow } from "next/navigation";

// POST /chats/create — body: { targetId }
export const createConversation = async (req: { body: any; params?: any }) => {
  try {
    const { body } = req;
    const res = await fetchWithAuth(`/chats/create`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body) as any,
    });
    const result = await res.json();
    updateTag(TagTypes.conversation);

    return result;
  } catch (error: any) {
    unstable_rethrow(error);
    return Error(error);
  }
};

// POST /chat/upload-chat-document — multipart form field: uploadChatDocument
export const sendFiles = async (req: { body: any; params?: any }) => {
  try {
    const { body } = req;
    const res = await fetchWithAuth(`/chats/upload-chat-document`, {
      method: "POST",
      // headers: {
      //   "Content-Type": "multipart/form-data", // Let the browser set this automatically
      // },
      body: body,
    });
    const result = await res.json();

    return result;
  } catch (error: any) {
    unstable_rethrow(error);
    return Error(error);
  }
};
