"use client";

import { useState, useEffect, useRef, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { getServerUrl } from "@/helpers/config/envConfig";
import Container from "../ui/Container";
import LooksDetailsCard from "../ui/Cards/LooksDetailsCard";
import LooksDetailsModal from "../ui/modal/LooksDetailsModal";
import BackToPreviousPage from "../ui/BackToPreviousPage";
import ReusePagination, { IMeta } from "../ui/ReusePagination";
import { AllImages } from "../../../public/assets/AllImages";
import { IPortfolioCategoryItem } from "@/types";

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
    shareUrl: string;
}

interface Props {
    categoryId: string;
    /** Page heading (h1), e.g. "Braids looks". */
    heading: string;
    portfolios: IPortfolioCategoryItem[];
    meta: IMeta | null;
}

const LooksDetailsInner = ({ categoryId, heading, portfolios, meta }: Props) => {
    const [modalRecord, setModalRecord] = useState<PortfolioRecord | null>(null);
    const [localPortfolios, setLocalPortfolios] = useState<IPortfolioCategoryItem[]>(portfolios);
    const searchParams = useSearchParams();
    const hasAutoOpenedRef = useRef(false);

    const handleOpen = (item: IPortfolioCategoryItem) => {
        setModalRecord({
            image: `${getServerUrl()}${item?.image}`,
            name: item?.userId?.businessDetailsId?.businessName ?? "",
            id: item?.userId?._id ?? "",
            profile: item?.userId?.profileImage
                ? `${getServerUrl()}${item.userId.profileImage}`
                : String(AllImages.dummyProfile),
            location: "",
            portfolioId: item?._id ?? "",
            likesCount: item?.likesCount ?? 0,
            commentsCount: item?.commentsCount ?? 0,
            isLiked: item?.isLiked ?? false,
            shareUrl: `${window.location.origin}/explore/${categoryId}?portfolioId=${item?._id}`,
        });
    };

    const handleLikeChange = (portfolioId: string, isLiked: boolean, likesCount: number) => {
        setLocalPortfolios((prev) =>
            prev.map((item) => item?._id === portfolioId ? { ...item, isLiked, likesCount } : item)
        );
    };

    // Deep-link support: /explore/:categoryId?portfolioId=:id auto-opens that image's modal.
    useEffect(() => {
        const targetId = searchParams.get("portfolioId");
        if (hasAutoOpenedRef.current || !targetId) return;

        const match = localPortfolios.find((item) => item?._id === targetId);
        if (match) {
            handleOpen(match);
            hasAutoOpenedRef.current = true;
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [searchParams, localPortfolios]);

    return (
        <Container className="py-16 lg:py-20 mt-10 lg:mt-14">
            <BackToPreviousPage />
            <h1 className="mt-4 mb-8 text-3xl lg:text-4xl xl:text-5xl font-extrabold font-cagliari text-base-color">
                {heading}
            </h1>

            {!localPortfolios?.length ? (
                <p className="text-center text-gray-500 py-16">No portfolio items in this category yet.</p>
            ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-5 gap-y-8">
                    {localPortfolios.map((item) => (
                        <LooksDetailsCard
                            key={item?._id}
                            post={{
                                image: `${getServerUrl()}${item?.image}`,
                                name: item?.userId?.businessDetailsId?.businessName ?? "",
                                location: "",
                                profile: item?.userId?.profileImage
                                    ? `${getServerUrl()}${item.userId.profileImage}`
                                    : String(AllImages.dummyProfile),
                            }}
                            onClick={() => handleOpen(item)}
                        />
                    ))}
                </div>
            )}

            {meta && (
                <Suspense>
                    <ReusePagination meta={meta} />
                </Suspense>
            )}

            <LooksDetailsModal
                open={!!modalRecord}
                onClose={() => setModalRecord(null)}
                record={modalRecord}
                onLikeChange={handleLikeChange}
            />
        </Container>
    );
};

const LooksDetails = (props: Props) => (
    <Suspense>
        <LooksDetailsInner {...props} />
    </Suspense>
);

export default LooksDetails;
