"use client";

import { memo } from "react";
import Image from "next/image";
import type { StaticImageData } from "next/image";
import { LuMapPin } from "react-icons/lu";

interface Props {
    image: string | StaticImageData;
    name: string;
    address: string;
}

const BookingSpecialistCard = ({ image, name, address }: Props) => (
    <div className="flex items-center gap-3 p-3 bg-secondary-color/10 border border-secondary-color rounded-xl">
        <Image
            src={image}
            alt={name}
            width={52}
            height={52}
            className="w-13 h-13 rounded-full object-cover object-top shrink-0"
            priority
            fetchPriority="high"
        />
        <div>
            <p className="font-semibold text-base-color">{name}</p>
            <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-1">
                <LuMapPin size={12} className="shrink-0" />
                {address}
            </p>
        </div>
    </div>
);

export default memo(BookingSpecialistCard);
