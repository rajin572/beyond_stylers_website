import ConversationPage from "@/components/Conversation/ConversationPage";
import TagTypes from "@/helpers/TagTypes";
import { fetchWithAuth } from "@/lib/fetchWraper";
import { IConversation } from "@/types/conversation.type";
import React from "react";

const page = async ({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) => {
  const sp = await searchParams;
  const search = (sp?.search as string) || "";

  // Only the chat list is server-rendered (fast first paint). Messages for the
  // open thread are fetched client-side off the Redux selection — no SSR
  // round-trip per chat switch.
  const res = await fetchWithAuth(`/chats/list`, {
    next: {
      tags: [TagTypes.conversation],
      revalidate: 0,
    },
  });
  const resdata = await res.json();

  const conversation: IConversation[] = resdata?.data?.chats || [];

  console.log(conversation)

  return (
    <div>
      <ConversationPage conversation={conversation} search={search} />
    </div>
  );
};

export default page;
