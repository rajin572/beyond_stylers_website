/* eslint-disable @typescript-eslint/no-explicit-any */
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { BsStarFill } from 'react-icons/bs';

const PartnersCard = ({ partner }: { partner: any }) => {
    return (
        <Link
            href={`/beauty-pros/${encodeURIComponent(partner?.name ?? "")}`}
            className="relative rounded-2xl overflow-hidden aspect-3/4 w-full max-w-[320px] sm:max-w-100 cursor-pointer group"
        >
            <Image
                src={partner.image}
                alt={partner.name}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
                loading="lazy"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            {/* Bottom gradient overlay */}
            <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent" />
            {/* Text */}
            <div className="absolute bottom-0 left-0 right-0 p-4">
                <p className="text-white font-bold font-cagliari text-base sm:text-lg leading-tight">
                    {partner.name}
                </p>
                <p className="text-white/80 text-xs sm:text-sm flex items-center gap-1 mt-1">
                    <BsStarFill className="shrink-0 text-warning" />
                    {Number(partner.rating ?? 0).toFixed(1)}
                    <span className="text-white/60">({partner.totalReviews ?? 0} reviews)</span>
                </p>
            </div>
        </Link>
    );
};

export default PartnersCard;