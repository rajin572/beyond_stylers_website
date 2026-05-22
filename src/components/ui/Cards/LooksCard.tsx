/* eslint-disable @typescript-eslint/no-explicit-any */
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const LooksCard = ({ look }: { look: any }) => {
    return (
        <Link
            href={`/portfolio/${look.label}`}
            className="relative rounded-2xl overflow-hidden aspect-square cursor-pointer group"
        >
            <Image
                src={look.image}
                alt={look.label}
                fill
                fetchPriority='high'
                priority={true}
                className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            {/* Bottom gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <span className="absolute bottom-3 left-0 right-0 text-center text-white font-semibold text-lg sm:text-xl lg:text-2xl xl:text-3xl text-shadow text-shadow-base-color">
                {look.label}
            </span>
        </Link>
    );
};

export default LooksCard;