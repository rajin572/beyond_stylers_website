import ConversationPage from "@/components/Conversation/ConversationPage";
import { getChatList } from "@/service/ConversationService/ConversationGetApi";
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
  // open thread are fetched client-side off the Redux selection.
  const resdata = await getChatList();
  const conversation: IConversation[] = resdata?.data?.chats || [];

  return (
    <div>
      <ConversationPage conversation={conversation} search={search} />
    </div>
  );
};

export default page;
