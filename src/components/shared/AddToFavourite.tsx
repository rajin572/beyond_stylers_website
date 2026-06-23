"use client";
import React from 'react';
import ReuseButton from '../ui/Button/ReuseButton';
import { HeartIcon } from 'lucide-react';
import { toast } from 'sonner';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import {
    selectIsFavorite,
    selectSelectedStylist,
    toggleFavorite,
} from '@/redux/features/stylist/stylistSlice';

const AddToFavourite = () => {
    const dispatch = useAppDispatch();
    const stylist = useAppSelector(selectSelectedStylist);
    const isFavorite = useAppSelector(selectIsFavorite(stylist?._id));

    const handleToggle = () => {
        if (!stylist) return;
        dispatch(toggleFavorite(stylist));
        toast.success(
            isFavorite ? "Removed from favourites" : "Added to favourites"
        );
    };

    return (
        <ReuseButton
            onClick={handleToggle}
            disabled={!stylist}
            variant="secondary"
            className="!text-sm sm:!text-base lg:!text-lg !px-2 py-1! w-fit "
            icon={<HeartIcon size={20} fill={isFavorite ? "currentColor" : "none"} />}
        >
            {isFavorite ? "Remove From Favourite" : "Add To Favourite"}
        </ReuseButton>
    );
};

export default AddToFavourite;
