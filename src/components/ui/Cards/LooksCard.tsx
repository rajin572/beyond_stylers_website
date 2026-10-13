import Image from "next/image";
import Link from "next/link";
import React from "react";
import { getServerUrl } from "@/helpers/config/envConfig";
import { ICategory } from "@/types";

const LooksCard = ({ look }: { look: ICategory }) => {
    return (
        <Link
            href={`/explore/${look?._id}`}
            className="relative rounded-2xl overflow-hidden aspect-square cursor-pointer group"
        >
            <Image
                src={`${getServerUrl()}${look?.categoryImage}`}
                alt={look?.categoryName ?? ""}
                fill
                sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw"
                loading="lazy"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
            <span className="absolute bottom-3 left-0 right-0 text-center text-white font-semibold text-lg sm:text-xl lg:text-2xl xl:text-3xl text-shadow text-shadow-base-color">
                {look?.categoryName}
            </span>
        </Link>
    );
};

export default LooksCard;
