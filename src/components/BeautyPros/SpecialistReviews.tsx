"use client";

import { FaStar } from "react-icons/fa";
import { StarFilled } from "@ant-design/icons";
import Image from "next/image";
import { useTransition } from "react";
import { Select } from "antd";
import PendingBar from "../shared/PendingBar";
import { usePathname, useRouter } from "next/navigation";
import { getServerUrl } from "@/helpers/config/envConfig";
import { AllImages } from "../../../public/assets/AllImages";
import { IRatingOverview, IReview } from "@/types";

interface Props {
    overview: IRatingOverview | null;
    reviews: IReview[];
    sort?: string;
}

const STAR_KEYS = ["5", "4", "3", "2", "1"] as const;

const SpecialistReviews = ({ overview, reviews, sort }: Props) => {
    const router = useRouter();
    const pathname = usePathname();
    const [isPending, startTransition] = useTransition();

    const totalReview = overview?.totalReviews ?? 0;
    const rating = overview ?? { "1": 0, "2": 0, "3": 0, "4": 0, "5": 0 };
    const averageRating = (overview?.averageRating ?? 0).toFixed(1);

    const handleSortChange = (val: string) => {
        const url =
            val === "oldest"
                ? `${pathname}?tab=reviews&sort=oldest`
                : `${pathname}?tab=reviews`;
        startTransition(() => {
            router.replace(url, { scroll: false });
        });
    };

    return (
        <div className="flex flex-col lg:flex-row gap-6 py-10">
            <PendingBar pending={isPending} label="Sorting reviews…" />
            {/* Left — Summary */}
            <div className="lg:w-96 shrink-0 flex flex-col gap-4">
                <div className="bg-secondary-color text-primary-color border border-gray-200 rounded-xl p-5 shadow-sm text-center">
                    <p className="text-4xl font-bold">{averageRating}</p>
                    <div className="flex justify-center gap-1 mt-2">
                        {[...Array(5)].map((_, i) => (
                            <FaStar
                                key={i}
                                className={i < Math.round(Number(averageRating)) ? "text-primary-color" : "text-gray-400"}
                                size={18}
                            />
                        ))}
                    </div>
                    <p className="text-gray-200 text-sm mt-2">{totalReview} reviews</p>
                </div>

                <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
                    <h3 className="font-bold text-base-color text-base sm:text-lg lg:text-xl mb-4">
                        Rating Breakdown
                    </h3>
                    <div className="flex flex-col gap-3">
                        {STAR_KEYS.map((star) => {
                            const count = rating[star] ?? 0;
                            const pct = totalReview > 0 ? ((count / totalReview) * 100).toFixed(1) : "0";
                            return (
                                <div key={star} className="flex items-center gap-3">
                                    <div className="flex items-center gap-1">
                                        <FaStar className="text-secondary-color shrink-0" size={14} />
                                        <span className="text-sm lg:text-base font-extrabold text-base-color">{star}</span>
                                    </div>
                                    <div className="flex-1 bg-gray-200 rounded-full h-3">
                                        <div
                                            className="bg-secondary-color h-3 rounded-full"
                                            style={{ width: `${pct}%` }}
                                        />
                                    </div>
                                    <span className="text-xs text-gray-400 w-7 text-right">({count})</span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Right — Reviews list */}
            <div className="flex-1 flex flex-col gap-4">
                <div className="flex justify-between items-center">
                    <h3 className="font-bold text-base-color text-lg">{totalReview} Reviews</h3>
                    <Select
                        value={sort === "oldest" ? "oldest" : "newest"}
                        onChange={handleSortChange}
                        className="w-36"
                        options={[
                            { label: "Newest", value: "newest" },
                            { label: "Oldest", value: "oldest" },
                        ]}
                    />
                </div>

                {reviews.length === 0 && (
                    <p className="text-center text-gray-500 py-10">No reviews yet.</p>
                )}

                {reviews.map((review) => {
                    const profileSrc = review.userId?.profileImage
                        ? `${getServerUrl()}${review.userId.profileImage}`
                        : AllImages.dummyProfile;
                    const date = new Date(review.createdAt).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                    });
                    return (
                        <div key={review._id} className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
                            <div className="flex items-center gap-3 mb-3">
                                <Image
                                    src={profileSrc}
                                    alt={review.userId?.fullName ?? "Reviewer"}
                                    width={44}
                                    height={44}
                                    loading="lazy"
                                    className="rounded-full w-11 h-11 object-cover border border-gray-200"
                                />
                                <div>
                                    <p className="font-semibold text-base-color text-sm">{review.userId?.fullName ?? "Anonymous"}</p>
                                    <p className="text-gray-400 text-xs">{date}</p>
                                </div>
                                <div className="ml-auto flex gap-0.5">
                                    {[...Array(5)].map((_, i) => (
                                        <StarFilled
                                            key={i}
                                            className={i < review.rating ? "text-secondary-color!" : "text-gray-200!"}
                                        />
                                    ))}
                                </div>
                            </div>
                            <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">{review.comment}</p>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default SpecialistReviews;
