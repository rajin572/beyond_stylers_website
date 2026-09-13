"use client";

import { useState } from "react";
import ReuseImageGallery from "../ui/ReuseImageGallery";
import LooksDetailsModal from "../ui/modal/LooksDetailsModal";
import { getServerUrl } from "@/helpers/config/envConfig";
import { AiOutlineHeart, AiFillHeart, AiOutlineComment } from "react-icons/ai";
import { IPortfolioImage, IStylist } from "@/types";
import { AllImages } from "../../../public/assets/AllImages";

interface Props {
    images: IPortfolioImage[];
    stylist: IStylist | null;
}

interface PortfolioRecord {
    image: string;
    name: string;
    id: string;
    profile: string;
    location: string;
    portfolioId: string;
    likesCount: number;
    commentsCount: number;
    isLiked: boolean;
}

const SpecialistPortfolio = ({ images, stylist }: Props) => {
    const [modalRecord, setModalRecord] = useState<PortfolioRecord | null>(null);
    const [localImages, setLocalImages] = useState<IPortfolioImage[]>(images);

    const handleLikeChange = (portfolioId: string, isLiked: boolean, likesCount: number) => {
        setLocalImages((prev) =>
            prev.map((img) => img._id === portfolioId ? { ...img, isLiked, likesCount } : img)
        );
    };

    const handleOpen = (img: IPortfolioImage) => {
        setModalRecord({
            image: `${getServerUrl()}${img.image}`,
            name: stylist?.businessName ?? "",
            id: stylist?.businessName ?? "",
            profile: stylist?.profileImage ? `${getServerUrl()}${stylist.profileImage}` : String(AllImages.dummyProfile),
            location: stylist?.location?.address ?? "",
            portfolioId: img._id,
            likesCount: img.likesCount,
            commentsCount: img.commentsCount,
            isLiked: img.isLiked,
        });
    };

    if (!images.length) {
        return <p className="text-center text-gray-500 py-16">No portfolio images yet.</p>;
    }

    const getCategoryName = (categoryId: IPortfolioImage["categoryId"]): string | null =>
        typeof categoryId === "object" && categoryId !== null ? categoryId.categoryName : null;

    const galleryItems = localImages.map((img) => {
        const catName = getCategoryName(img.categoryId);
        return {
            id: img._id,
            image: `${getServerUrl()}${img.image}`,
            alt: catName ?? stylist?.businessName ?? "portfolio",
            type: "card" as const,
            onClick: () => handleOpen(img),
            bottomContent: (
                <div className="flex flex-col gap-1">
                    {catName && (
                        <span className="text-white text-xs font-medium bg-black/40 backdrop-blur-sm px-2 py-0.5 rounded-full w-fit">
                            {catName}
                        </span>
                    )}
                    <div className="flex items-center gap-3 text-white text-xs">
                        <span className="flex items-center gap-1">
                            {img.isLiked
                                ? <AiFillHeart size={12} className="text-red-400" />
                                : <AiOutlineHeart size={12} />
                            }
                            {img.likesCount}
                        </span>
                        <span className="flex items-center gap-1">
                            <AiOutlineComment size={12} /> {img.commentsCount}
                        </span>
                    </div>
                </div>
            ),
        };
    });

    return (
        <div className="py-10">
            <ReuseImageGallery
                items={galleryItems}
                columns={4}
                withContainer={false}
                className="py-0!"
            />
            <LooksDetailsModal
                open={!!modalRecord}
                onClose={() => setModalRecord(null)}
                record={modalRecord}
                onLikeChange={handleLikeChange}
            />
        </div>
    );
};

export default SpecialistPortfolio;
