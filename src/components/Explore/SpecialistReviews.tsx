"use client";

import { useState } from "react";
import { FaStar } from "react-icons/fa";
import { StarFilled } from "@ant-design/icons";
import { AllImages } from "../../../public/assets/AllImages";
import Image from "next/image";
import { Select } from "antd";

type Review = {
    id: string;
    name: string;
    date: string;
    rating: number;
    comment: string;
};

const reviews: Review[] = [
    { id: "1", name: "Róbert Píroh", date: "22 Jul 2026", rating: 5, comment: "We recently had the pleasure of working with Zuzana for our wedding photography, and we couldn't be happier with the results. From the moment we met, her passion for photography was clear, and she made us feel so comfortable throughout the entire process..." },
    { id: "2", name: "Jana Horváthová", date: "15 Aug 2026", rating: 4, comment: "Working with Andrej for our family portraits was an absolute delight. He brought a creative flair that transformed our ideas into stunning imagery. His ability to engage with our children made the session enjoyable..." },
    { id: "3", name: "Petr Novák", date: "10 Sep 2026", rating: 5, comment: "I had the pleasure of collaborating with Katka for a corporate event. Her professionalism and attention to detail were impressive. The photographers captured the essence of the day flawlessly..." },
    { id: "4", name: "Lucia Šimková", date: "5 Oct 2026", rating: 5, comment: "Our experience with Michal for our engagement session was nothing short of magical. He knew just how to bring out the chemistry in every shot. The locations he suggested were breathtaking..." },
    { id: "5", name: "Martin Kováč", date: "20 Oct 2026", rating: 4, comment: "We hired Eva for our new product launch, and she exceeded all expectations. Her innovative approach to photography brought our brand to life in a way we hadn't imagined..." },
    { id: "6", name: "Simona Černáková", date: "30 Oct 2026", rating: 5, comment: "Having Jozef at our photography for a family reunion was a fantastic choice. He captured candid moments that truly reflected our family's spirit. His friendly demeanor made everyone feel at ease..." },
];

const ratingBreakdown = [
    { star: 5, count: 120 },
    { star: 4, count: 96 },
    { star: 3, count: 50 },
    { star: 2, count: 20 },
    { star: 1, count: 20 },
];

const totalRatings = ratingBreakdown.reduce((sum, r) => sum + r.count, 0);
const averageRating = (
    ratingBreakdown.reduce((sum, r) => sum + r.star * r.count, 0) / totalRatings
).toFixed(1);

const SpecialistReviews = () => {
    const [filterRating, setFilterRating] = useState<number | null>(null);

    const filtered = filterRating
        ? reviews.filter((r) => r.rating === filterRating)
        : reviews;

    return (
        <div className="flex flex-col lg:flex-row gap-6 py-10">
            {/* Left — Summary */}
            <div className="lg:w-96 shrink-0 flex flex-col gap-4">
                <div className="bg-secondary-color text-primary-color border border-gray-200 rounded-xl p-5 shadow-sm text-center">
                    <p className="text-4xl font-bold ">{averageRating}</p>
                    <div className="flex justify-center gap-1 mt-2">
                        {[...Array(5)].map((_, i) => (
                            <FaStar
                                key={i}
                                className={i < Math.round(Number(averageRating)) ? "text-primary-color" : "text-gray-400"}
                                size={18}
                            />
                        ))}
                    </div>
                    <p className="text-gray-200 text-sm mt-2">{totalRatings} reviews</p>
                </div>

                <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
                    <h3 className="font-bold text-base-color text-base sm:text-lg lg:text-xl mb-4">Rating Breakdown</h3>
                    <div className="flex flex-col gap-3">
                        {ratingBreakdown.map(({ star, count }) => (
                            <div key={star} className="flex items-center gap-3">
                                <div className="flex items-center gap-1">
                                    <FaStar className="text-secondary-color shrink-0" size={14} />
                                    <span className="text-sm lg:text-base font-extrabold text-base-color">{star}</span>
                                </div>
                                <div className="flex-1 bg-gray-200 rounded-full h-3">
                                    <div
                                        className="bg-secondary-color h-3 rounded-full"
                                        style={{ width: `${((count / totalRatings) * 100).toFixed(1)}%` }}
                                    />
                                </div>
                                <span className="text-xs text-gray-400 w-7 text-right">({count})</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Right — Reviews list */}
            <div className="flex-1 flex flex-col gap-4">
                {/* Filter */}
                <div className="flex justify-between items-center">
                    <h3 className="font-bold text-base-color text-lg">
                        {totalRatings} Reviews
                    </h3>
                    <Select
                        defaultValue=""
                        onChange={(val) => setFilterRating(val === "" ? null : Number(val))}
                        className="w-36"
                        options={[
                            { label: "Newest", value: "" },
                            { label: "5 Stars", value: "5" },
                            { label: "4 Stars", value: "4" },
                            { label: "3 Stars", value: "3" },
                            { label: "2 Stars", value: "2" },
                            { label: "1 Star", value: "1" },
                        ]}
                    />
                </div>

                {filtered.map((review) => (
                    <div key={review.id} className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
                        <div className="flex items-center gap-3 mb-3">
                            <Image
                                src={AllImages.dummyProfile}
                                alt={review.name}
                                width={1000}
                                height={1000}
                                fetchPriority='high'
                                priority={true}
                                className="rounded-full w-11 h-11 object-cover border border-gray-200"
                            />
                            <div>
                                <p className="font-semibold text-base-color text-sm">{review.name}</p>
                                <p className="text-gray-400 text-xs">{review.date}</p>
                            </div>
                            <div className="ml-auto flex gap-0.5">
                                {[...Array(5)].map((_, i) => (
                                    <StarFilled
                                        key={i}
                                        className={i < review.rating ? "!text-secondary-color" : "!text-gray-200"}
                                    />
                                ))}
                            </div>
                        </div>
                        <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">{review.comment}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SpecialistReviews;
