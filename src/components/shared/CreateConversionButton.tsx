"use client";
import { createConversation } from "@/service/ConversationService/ConversationServiceApi";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import React from "react";
import ReuseButton from "../ui/Button/ReuseButton";
import { AiFillMessage } from "react-icons/ai";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { useGetUserData } from "@/context/useGetUserData";

const CreateConversionButton = ({
  userId,
  name,
  label = "Message",
  className,
}: {
  // The other party to start a chat with.
  userId?: string;
  // Their name — used to filter the message page after redirect (?search=<name>).
  name?: string;
  label?: React.ReactNode;
  className?: string;
}) => {
  const router = useRouter();
  const user = useGetUserData();

  const createChat = async () => {
    if (!userId) return;

    // Messaging requires auth — send guests to sign in first.
    if (!user) {
      router.push("/sign-in");
      return;
    }

    const res = await tryCatchWrapper(
      createConversation,
      { body: { targetId: userId } },
      {
        /* toastLoadingMessage: "Creating Conversation..." */
        toastLoadingMessage: "Vytváranie konverzácie...",
        /* toastSuccessMessage: "Conversation Created Successfully!" */
        toastSuccessMessage: "Konverzácia bola vytvorená!",
        /* toastErrorMessage: "Something went wrong! Please try again" */
        toastErrorMessage: "Niečo sa pokazilo! Skúste to znova.",
      }
    );

    if (res?.success) {
      // Land on the conversation list — the new chat is included after the
      // tag revalidation in createConversation.
      const search = name ? `?search=${encodeURIComponent(name)}` : "";
      router.push(`/conversation${search}`);
    }
  };

  return (
    <ReuseButton
      variant="secondary"
      className={cn(
        "py-4.5! px-4! text-sm! sm:text-sm! lg:text-base! flex items-center gap-1",
        className
      )}
      onClick={createChat}
    >
      <AiFillMessage /> {label}
    </ReuseButton>
  );
};

export default CreateConversionButton;
