/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { getServerUrl } from "@/helpers/config/envConfig";
import {
  selectSelectedChatUser,
  setSelectedChatUser,
} from "../../redux/features/conversation/conversationSlice";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { formatDateTime } from "../../utils/dateFormet";
import Image from "next/image";
import { IConversation } from "@/types/conversation.type";
import { AllImages } from "../../../public/assets/AllImages";

interface IConversationChatListCardProps {
  conversation: IConversation;
  onlineUsers: any[];
}

const ConversationChatListCard = ({
  conversation,
  onlineUsers,
}: IConversationChatListCardProps) => {
  const serverUrl = getServerUrl();
  const dispatch = useAppDispatch();
  const selectedConversation = useAppSelector(selectSelectedChatUser);

  const participant = conversation?.userId;
  const isSelected = conversation?._id === selectedConversation?._id;
  const imageSrc = participant?.profileImage
    ? `${serverUrl}${participant.profileImage}`
    : AllImages?.dummyProfile;

  const name = participant?.fullName ?? "Unknown";
  const displayName = name.length > 15 ? `${name.slice(0, 15)}...` : name;

  const lastText = conversation?.lastMessage?.text
    ? conversation.lastMessage.text
    : conversation?.lastMessage?.file?.length
      ? "📎 Attachment"
      : "";
  const lastPreview =
    lastText.length > 20 ? `${lastText.slice(0, 20)}...` : lastText;

  const lastTime =
    conversation?.lastMessage?.createdAt || conversation?.updatedAt;

  const handleConversationSelect = () => {
    dispatch(setSelectedChatUser(conversation));
  };

  return (
    <div
      onClick={handleConversationSelect}
      className={`m-1 rounded border-b border-secondary-color/10 bg-secondary-color/10 text-black ${isSelected ? "!bg-secondary-color text-white" : ""
        }`}
    >
      <div className="py-4 px-2 cursor-pointer">
        <div className="flex items-center gap-2">
          <Image
            className="rounded-full aspect-square h-12 w-12 object-cover relative shrink-0"
            src={imageSrc}
            width={100}
            height={100}
            alt="Profile"
            priority={true}
            fetchPriority="high"
          />
          <div className="w-full mt-1 min-w-0">
            <div className="flex items-center gap-1 text-xl">
              <div className="flex items-center gap-1">
                <p>{displayName}</p>
                {onlineUsers?.includes(participant?._id) && (
                  <div className="size-2 rounded-full bg-green-500"></div>
                )}
              </div>
            </div>
            <div className="flex justify-between items-center w-full gap-2">
              <div className="text-sm truncate">{lastPreview}</div>
              <div className="flex items-center gap-2 shrink-0">
                {conversation?.unreadCount > 0 && !isSelected && (
                  <span className="bg-secondary-color text-white text-[10px] font-semibold rounded-full min-w-5 h-5 px-1.5 flex items-center justify-center">
                    {conversation.unreadCount}
                  </span>
                )}
                <div className="text-xs">
                  {lastTime ? formatDateTime(lastTime) : ""}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConversationChatListCard;
