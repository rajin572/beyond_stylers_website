"use client";
import React from "react";
import ReuseButton from "../ui/Button/ReuseButton";
import { TbMessageCircle } from "react-icons/tb";
import { useGetUserData } from "@/context/useGetUserData";
import { useRouter } from "next/navigation";

const CreateMessageButton = () => {
    const user = useGetUserData();
    const router = useRouter();

    const handleClick = () => {
        if (!user) {
            router.push("/sign-in");
            return;
        }
        // TODO: open message dialog
    };

    return (
        <ReuseButton
            onClick={handleClick}
            variant="secondary"
            className="text-sm! sm:text-base! lg:text-lg! px-2! py-1! w-fit"
            icon={<TbMessageCircle size={20} />}
        >
            Message
        </ReuseButton>
    );
};

export default CreateMessageButton;
