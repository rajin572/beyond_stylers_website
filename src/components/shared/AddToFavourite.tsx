"use client";
import React from "react";
import ReuseButton from "../ui/Button/ReuseButton";
import { HeartIcon } from "lucide-react";
import { toast } from "sonner";
import { useFavorites } from "@/hooks/useFavorites";
import { useGetUserData } from "@/context/useGetUserData";
import { useRouter } from "next/navigation";
import { IStylist } from "@/types";

const AddToFavourite = ({ stylist }: { stylist: IStylist | null }) => {
    const { isFavorite, toggleFavorite } = useFavorites();
    const user = useGetUserData();
    const router = useRouter();
    const saved = stylist ? isFavorite(stylist._id) : false;

    const handleToggle = () => {
        if (!stylist) return;
        if (!user) {
            router.push("/sign-in");
            return;
        }
        toggleFavorite(stylist);
        toast.success(saved ? "Removed from favourites" : "Added to favourites");
    };

    return (
        <ReuseButton
            onClick={handleToggle}
            disabled={!stylist}
            variant="secondary"
            className="text-sm! sm:text-base! lg:text-lg! px-2! py-1! w-fit"
            icon={<HeartIcon size={20} fill={saved ? "currentColor" : "none"} />}
        >
            {saved ? "Remove From Favourite" : "Add To Favourite"}
        </ReuseButton>
    );
};

export default AddToFavourite;
