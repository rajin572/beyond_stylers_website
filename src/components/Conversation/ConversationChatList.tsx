/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useEffect, useState, useMemo, useCallback, useRef } from "react";
import ConversationChatListCard from "./ConversationChatListCard";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import {
  selectSelectedChatUser,
  setOnlineUsers,
  addOnlineUser,
  removeOnlineUser,
} from "../../redux/features/conversation/conversationSlice";
import { useSocket } from "../../context/socket-context";
import { IConversation, IReceiveMessagePayload } from "@/types/conversation.type";
import SearchInput from "../ui/Form/ReuseSearchInput";

const ConversationChatList = ({
  conversation,
  onlineUsers,
  search,
}: {
  conversation: IConversation[];
  onlineUsers: any;
  search: string;
}) => {
  const socket = useSocket()?.socket;
  const dispatch = useAppDispatch();

  const seletedConversation = useAppSelector(selectSelectedChatUser);
  const [chatList, setChatList] = useState<IConversation[]>([]);

  // Keep the currently-open chat id in a ref so the socket handler (registered
  // once) always reads the latest value without re-subscribing.
  const selectedIdRef = useRef<string | undefined>(undefined);
  selectedIdRef.current = seletedConversation?._id;

  // Live update the list from the `receiveMessage` event: bump the matching
  // chat's last message + unread count and float it to the top.
  const handleReceive = useCallback((payload: IReceiveMessagePayload) => {
    const chatId = payload?.chatId;
    const last = payload?.lastMessage;
    if (!chatId || !last) return;

    setChatList((prev) => {
      const idx = prev.findIndex((c) => c._id === chatId);
      // Unknown chat (e.g. first message of a brand-new conversation): leave it
      // to the next server refetch, which carries the populated participant.
      if (idx === -1) return prev;

      const isOpen = selectedIdRef.current === chatId;
      const updated: IConversation = {
        ...prev[idx],
        lastMessage: last,
        updatedAt: last.createdAt || new Date().toISOString(),
        unreadCount: isOpen ? 0 : (prev[idx].unreadCount || 0) + 1,
      };
      const rest = prev.filter((_, i) => i !== idx);
      return [updated, ...rest];
    });
  }, []);

  useEffect(() => {
    if (!socket) return;
    if (!socket.connected) socket.connect();

    socket.on("receiveMessage", handleReceive);
    socket.on("userOnline", ({ userId }: { userId: string }) => {
      dispatch(addOnlineUser(userId));
    });
    socket.on("userOffline", ({ userId }: { userId: string }) => {
      dispatch(removeOnlineUser(userId));
    });

    return () => {
      socket.off("receiveMessage", handleReceive);
      socket.off("userOnline");
      socket.off("userOffline");
    };
  }, [dispatch, handleReceive, socket]);

  useEffect(() => {
    if (!conversation) return;
    setChatList(conversation);
    // Seed the online set from the list's presence snapshot; socket
    // userOnline/userOffline events keep it live afterwards.
    const onlineIds = conversation
      .filter((c) => c.isOnline)
      .map((c) => c.userId?._id)
      .filter(Boolean);
    dispatch(setOnlineUsers(onlineIds));
  }, [conversation, dispatch]);

  // Zero the unread badge locally once a chat is opened.
  useEffect(() => {
    const openId = seletedConversation?._id;
    if (!openId) return;
    setChatList((prev) =>
      prev.map((c) =>
        c._id === openId && c.unreadCount ? { ...c, unreadCount: 0 } : c
      )
    );
  }, [seletedConversation?._id]);

  // Client-side search (the list endpoint returns everything) + newest first.
  const filteredConversations = useMemo(() => {
    const term = search.trim().toLowerCase();
    return chatList
      ?.slice()
      ?.filter((c) =>
        term ? c.userId?.fullName?.toLowerCase().includes(term) : true
      )
      ?.sort((a, b) => {
        const dateA = new Date(
          a?.lastMessage?.createdAt || a?.updatedAt || 0
        ).getTime();
        const dateB = new Date(
          b?.lastMessage?.createdAt || b?.updatedAt || 0
        ).getTime();
        return dateB - dateA;
      });
  }, [chatList, search]);

  return (
    <div
      className={`w-full lg:w-[400px] shrink-0 overflow-y-auto px-3 border-r-2 border-secondary-color/20 ${seletedConversation ? "hidden lg:block" : "block lg:block"
        }`}
    >
      <div className="sticky top-0 z-20   pt-5 !bg-primary-color">
        <div className=" flex justify-between items-center pe-4  text-base sm:text-xl md:text-2xl lg:text-3xl text-secondary-color font-bold mt-3">
          Messages
        </div>
        <div className="mt-3 w-full">
          <SearchInput
            placeholder="Search Conversations"
            className="!w-full gap-0 "
            isPage={false}
            formClassName="!w-full !-mb-2 !h-fit"
            inputClassName="!w-full !bg-[#EFEFEF] text-base-color !py-3 !px-2 w-full !mb-0"
          />
        </div>
      </div>
      <div className="h-fit mb-3">
        <div className=" text-gray-300 bg-white   ">
          {filteredConversations?.length === 0 && (
            <p className="text-center text-gray-400 py-10 text-sm">
              {chatList.length === 0 ? "No message yet" : "No conversations found."}
            </p>
          )}
          {filteredConversations?.map((conversation: IConversation) => (
            <ConversationChatListCard
              key={conversation?._id}
              conversation={conversation}
              onlineUsers={onlineUsers}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ConversationChatList;
