"use client";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import ConversationChatList from "./ConversationChatList";
import ConversationMessage from "./ConversationMessage";
import { IConversation } from "@/types/conversation.type";
import { ISignInUser } from "@/types";
import { useGetUserData } from "@/context/useGetUserData";
import { useEffect } from "react";
import { setSelectedChatUser } from "@/redux/features/conversation/conversationSlice";

const ConversationPage = ({
  conversation,
  search,
}: {
  conversation: IConversation[];
  search: string;
}) => {
  const userData = useGetUserData();
  const onlineUsers = useAppSelector((state) => state.conversation.onlineUser);
  const dispatch = useAppDispatch();

  // Always start on the list (the message pane is driven by Redux selection).
  useEffect(() => {
    dispatch(setSelectedChatUser(null));
  }, [dispatch]);

  return (
    <div className="">
      <div className="flex h-[calc(100svh-4.5rem)] lg:h-[93vh] relative overflow-hidden">
        <ConversationChatList
          conversation={conversation}
          onlineUsers={onlineUsers}
          search={search}
        />
        <ConversationMessage
          userData={userData as ISignInUser}
          onlineUsers={onlineUsers}
        />
      </div>
    </div>
  );
};

export default ConversationPage;
