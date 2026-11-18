/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { Card, Layout, Tooltip } from "antd";
import { Content } from "antd/es/layout/layout";
import { useCallback, useEffect, useRef, useState } from "react";
import { MdOutlineArrowBackIosNew } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import { useSocket } from "../../context/socket-context";
import {
  selectSelectedChatUser,
  setSelectedChatUser,
} from "../../redux/features/conversation/conversationSlice";
import ConversationMessageCard from "./ConversationMessageCard";
import ConversationSendMessage from "./ConversationSendMessage";
import Image from "next/image";
import Link from "next/link";
import { getStylistBusinessName } from "@/service/StylistService/StylistClientApi";
import { getServerUrl } from "@/helpers/config/envConfig";
import {
  getSenderId,
  IMessage,
  IReceiveMessagePayload,
} from "@/types/conversation.type";
import { ISignInUser } from "@/types";
import { AllImages } from "../../../public/assets/AllImages";
import { clientFetch } from "@/lib/clientFetch";
import SpinLoader from "../ui/SpinLoader";

// Wraps the chat header's avatar + name: a link to the pro's page when we know it,
// otherwise a plain container.
const ParticipantLink = ({
  href,
  className,
  children,
}: {
  href: string | null;
  className: string;
  children: React.ReactNode;
}) =>
  href ? (
    <Link href={href} className={className} title="View profile">
      {children}
    </Link>
  ) : (
    <div className={className}>{children}</div>
  );

const ConversationMessage = ({
  userData,
  onlineUsers,
}: {
  userData: ISignInUser;
  onlineUsers: any;
}) => {
  const imageUrl = getServerUrl();
  const socket = useSocket()?.socket;
  const dispatch = useDispatch();
  const selectedConversation = useSelector(selectSelectedChatUser);
  const messagesContainerRef = useRef<HTMLDivElement | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const [messages, setMessages] = useState<IMessage[]>([]);
  const [cursor, setCursor] = useState<string | null>(null);
  const [isInitialLoading, setIsInitialLoading] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const roomId = selectedConversation?._id;
  const participant = selectedConversation?.userId;

  console.log(participant)

  // The chat only carries the pro's user id, but stylist pages are addressed by business
  // name, so look it up once per opened chat. Stays null (header not clickable) if the
  // other person has no business profile or the lookup fails.
  const participantId = participant?._id;
  const [profileLink, setProfileLink] = useState<{ id: string; href: string } | null>(null);
  useEffect(() => {
    if (!participantId) return;
    let cancelled = false;
    getStylistBusinessName(participantId).then((name) => {
      if (!cancelled && name) {
        setProfileLink({ id: participantId, href: `/beauty-pros/${encodeURIComponent(name)}` });
      }
    });
    return () => {
      cancelled = true;
    };
  }, [participantId]);
  // Only use a link that belongs to the chat that is open now (not the previous one).
  const profileHref = profileLink && profileLink.id === participantId ? profileLink.href : null;

  const handleBack = () => {
    dispatch(setSelectedChatUser(null));
  };

  // Optimistic send: show the bubble immediately (dimmed) with a temp id, then
  // let the server's `receiveMessage` echo swap in the confirmed message.
  const handleOptimisticSend = useCallback(
    ({ text, file }: { text?: string; file?: string[] }) => {
      if (!roomId) return;
      const optimistic: IMessage = {
        _id: `temp-${Date.now()}-${Math.random().toString(36).slice(2)}`,
        chatId: roomId,
        sender: userData?.userId,
        text: text ?? "",
        file: file ?? [],
        createdAt: new Date().toISOString(),
        pending: true,
      };
      setMessages((prev) => [...prev, optimistic]);
      setTimeout(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
      }, 60);
    },
    [roomId, userData?.userId]
  );

  // Load the thread whenever a chat is opened (client-side — no SSR round-trip).
  useEffect(() => {
    if (!roomId) {
      setMessages([]);
      setCursor(null);
      return;
    }
    let cancelled = false;
    setIsInitialLoading(true);
    (async () => {
      try {
        const res = await clientFetch(`/chats/${roomId}/messages?limit=75`, {
          cache: "no-store",
        });
        const data = await res.json();
        if (cancelled) return;
        setMessages(data?.data?.messages || []);
        setCursor(data?.data?.nextCursor ?? null);
      } catch {
        if (!cancelled) {
          setMessages([]);
          setCursor(null);
        }
      } finally {
        if (!cancelled) {
          setIsInitialLoading(false);
          setTimeout(() => {
            messagesEndRef.current?.scrollIntoView({ behavior: "auto" });
          }, 50);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [roomId]);

  // Load older messages (cursor pagination) when scrolled to the top.
  const loadOlder = useCallback(async () => {
    if (!roomId || !cursor || isLoadingMore) return;
    setIsLoadingMore(true);

    const container = messagesContainerRef.current;
    const prevScrollHeight = container?.scrollHeight || 0;

    try {
      const res = await clientFetch(
        `/chats/${roomId}/messages?limit=75&cursor=${encodeURIComponent(cursor)}`,
        { cache: "no-store" }
      );
      const data = await res.json();
      const older: IMessage[] = data?.data?.messages || [];
      const next: string | null = data?.data?.nextCursor ?? null;

      setMessages((prev) => {
        const seen = new Set(prev.map((m) => m._id));
        return [...older.filter((m) => !seen.has(m._id)), ...prev];
      });
      setCursor(next);

      // Preserve scroll position so the viewport doesn't jump.
      setTimeout(() => {
        if (container) {
          container.scrollTop = container.scrollHeight - prevScrollHeight;
        }
      }, 50);
    } finally {
      setIsLoadingMore(false);
    }
  }, [roomId, cursor, isLoadingMore]);

  useEffect(() => {
    const container = messagesContainerRef.current;
    if (!container) return;
    const handleScroll = () => {
      if (container.scrollTop === 0) loadOlder();
    };
    container.addEventListener("scroll", handleScroll);
    return () => container.removeEventListener("scroll", handleScroll);
  }, [loadOlder]);

  // Live incoming messages for the open thread.
  const handleReceive = useCallback(
    (payload: IReceiveMessagePayload) => {
      if (!payload?.message || payload.chatId !== roomId) return;
      const real = payload.message;
      setMessages((prev) => {
        // Already confirmed this one.
        if (prev.some((m) => m._id === real._id)) return prev;

        // If this is the echo of one of my optimistic sends, swap the pending
        // bubble in place (keeps position, drops the dim) instead of appending.
        const realSender = getSenderId(real.sender);
        const pendingIdx = prev.findIndex(
          (m) =>
            m.pending &&
            getSenderId(m.sender) === realSender &&
            m.text === real.text &&
            (m.file?.length || 0) === (real.file?.length || 0)
        );
        if (pendingIdx !== -1) {
          const copy = [...prev];
          copy[pendingIdx] = real;
          return copy;
        }

        return [...prev, real];
      });
      setTimeout(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
      }, 80);
    },
    [roomId]
  );

  useEffect(() => {
    if (!socket) return;
    if (!socket.connected) socket.connect();
    socket.on("receiveMessage", handleReceive);
    return () => {
      socket.off("receiveMessage", handleReceive);
    };
  }, [socket, handleReceive]);

  // Ensure chronological order (oldest first, newest at the bottom).
  const orderedMessages = [...messages].sort(
    (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
  );

  return (
    <div
      className={`flex-1 min-w-0 ${selectedConversation ? "block lg:block" : "hidden lg:block"
        }`}
    >
      {selectedConversation ? (
        <Layout className={`bg-[#FFFAF5]! lg:col-span-3 xl:col-span-4 h-full`}>
          {/* Header */}
          <div className="bg-[#FFFFFF]! p-2 lg:p-3 border-b-2 border-secondary-color/20 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="flex items-center mr-2">
                <MdOutlineArrowBackIosNew
                  onClick={handleBack}
                  className="text-2xl cursor-pointer text-secondary-color"
                />
              </div>
              <ParticipantLink
                href={profileHref}
                className="flex justify-center items-center gap-2"
              >
                <Image
                  width={2000}
                  height={2000}
                  className="h-12 w-12 object-cover rounded-full"
                  src={
                    participant?.profileImage
                      ? `${imageUrl}${participant.profileImage}`
                      : AllImages?.dummyProfile
                  }
                  alt={participant?.fullName ? `${participant.fullName} profile` : "Profile"}
                />
                <div>
                  <span
                    className={`font-bold text-base sm:text-lg lg:text-xl flex items-center gap-1 ${profileHref ? "hover:text-secondary-color transition-colors" : ""}`}
                  >
                    {participant?.fullName}
                    {onlineUsers?.includes(participant?._id) && (
                      <Tooltip title="Online">
                        <div className="size-2 rounded-full bg-green-500"></div>
                      </Tooltip>
                    )}
                  </span>
                </div>
              </ParticipantLink>
            </div>
          </div>

          {/* Message List */}
          <Content className="bg-white flex flex-col gap-5 relative!">
            <div className="h-full flex flex-col justify-end relative! ">
              <Card
                className="border-0! pb-5! relative! overflow-y-auto border-none h-full overflow-x-hidden mb-5!"
                ref={messagesContainerRef}
              >
                {isInitialLoading ? (
                  <div className="flex items-center justify-center h-full">
                    <SpinLoader />
                  </div>
                ) : (
                  <>
                    {isLoadingMore && (
                      <div className="flex items-center justify-center py-3">
                        <SpinLoader />
                      </div>
                    )}

                    {orderedMessages.length === 0 ? (
                      <div className="flex items-center justify-center h-full text-gray-400 text-sm">
                        No messages yet. Say hello 👋
                      </div>
                    ) : (
                      orderedMessages.map((msg: IMessage) => (
                        <ConversationMessageCard
                          key={msg._id}
                          msg={msg}
                          userData={userData}
                          imageUrl={imageUrl as string}
                          pending={msg.pending}
                        />
                      ))
                    )}
                    <div ref={messagesEndRef} />
                  </>
                )}
              </Card>
            </div>

            <ConversationSendMessage
              socket={socket}
              room={roomId as string}
              onOptimistic={handleOptimisticSend}
            />
          </Content>
        </Layout>
      ) : (
        <div className="flex-1 flex items-center justify-center bg-gray-50 h-full">
          <div className="text-center">
            <div className="w-24 h-24 bg-[#EFEFEF] rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-12 h-12 text-secondary-color"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-medium text-gray-900 mb-2">
              Welcome to Messages
            </h3>
            <p className="text-gray-600 max-w-md mx-auto leading-relaxed">
              Select a conversation from the sidebar to start messaging.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ConversationMessage;
