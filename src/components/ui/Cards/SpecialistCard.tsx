"use client";
import Image from "next/image";
import React from "react";
import { HiOutlineLocationMarker } from "react-icons/hi";
import { FaStar } from "react-icons/fa";
import Link from "next/link";
import { getServerUrl } from "@/helpers/config/envConfig";
import { useAppDispatch } from "@/redux/hooks";
import { setSelectedStylist } from "@/redux/features/stylist/stylistSlice";
import { IStylist } from "@/types";
import { AllImages } from "../../../../public/assets/AllImages";

const SpecialistCard = ({ specialist }: { specialist: IStylist }) => {
    const dispatch = useAppDispatch();

    const coverImage = specialist.coverPhoto
        ? `${getServerUrl()}${specialist.coverPhoto}`
        : AllImages.partners1;
    const profileImage = specialist.profileImage
        ? `${getServerUrl()}${specialist.profileImage}`
        : AllImages.model9;

    // The API returns "unknown" when the user hasn't shared their location.
    const hasDistance = specialist.distance && specialist.distance !== "unknown";

    return (
        <Link
            href={`/explore/${specialist._id}`}
            onClick={() => dispatch(setSelectedStylist(specialist))}
        >
            <div className="bg-white rounded-2xl overflow-hidden shadow-[0px_1px_1px_-0.5px_rgba(0,0,0,0.03)] outline outline-offset-[-1px] outline-slate-200 duration-300 cursor-pointer ">
                {/* Cover Image */}
                <div className="relative  m-2  shadow-[0px_1px_1px_-0.5px_rgba(0,0,0,0.03)]">
                    <Image
                        src={coverImage}
                        alt={specialist.businessName}
                        width={1000}
                        height={1000}
                        fetchPriority="high"
                        priority={true}
                        className="object-cover rounded-xl aspect-video w-full h-auto"
                    />
                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                        <span className="bg-success text-white text-xs px-2 py-0.5 rounded">
                            {specialist.isOpenShop ? "Open" : "Closed"}
                        </span>
                        {hasDistance && (
                            <span className="bg-white text-black text-xs px-2 py-0.5 rounded">
                                {specialist.distance} KM
                            </span>
                        )}
                    </div>
                </div>

                {/* Profile + Info */}
                <div className="px-4 pb-4 pt-0 relative">
                    {/* Profile image overlapping cover */}
                    <Image
                        src={profileImage}
                        alt={specialist.businessName}
                        width={1000}
                        height={1000}
                        fetchPriority="high"
                        priority={true}
                        className="object-cover w-14 h-14 rounded-full -mt-7 mb-2 border-2 border-white shadow"
                    />

                    <h3 className="font-bold text-base lg:text-lg text-gray-900 leading-tight">
                        {specialist.businessName}
                    </h3>

                    <p className="text-gray-500 text-sm flex items-center gap-1 mt-0.5">
                        <HiOutlineLocationMarker className="shrink-0 text-gray-400" />
                        {specialist.location?.address}
                    </p>

                    <p className="text-sm flex items-center gap-1 mt-1 font-semibold text-gray-800">
                        <FaStar className="text-yellow-400 shrink-0" />
                        {specialist.averageRating?.toFixed(1)}
                        <span className="text-gray-400 font-normal">
                            ({specialist.totalReview} reviews)
                        </span>
                    </p>
                </div>
            </div>
        </Link>
    );
};

export default SpecialistCard;
