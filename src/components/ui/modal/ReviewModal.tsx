"use client";

import { useState } from "react";
import { Modal, Input } from "antd";
import { useRouter } from "next/navigation";
import { FaStar } from "react-icons/fa";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import { createReview } from "@/service/BookingService/BookingApi";

interface Props {
    open: boolean;
    onClose: () => void;
    bookingId: string;
    onSuccess?: () => void;
}

const ReviewModal = ({ open, onClose, bookingId, onSuccess }: Props) => {
    const router = useRouter();
    const [rating, setRating] = useState(0);
    const [hoveredStar, setHoveredStar] = useState(0);
    const [comment, setComment] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const canSubmit = rating > 0 && !!comment.trim();

    const handleSubmit = async () => {
        if (!canSubmit) return;
        setSubmitting(true);
        const res = await tryCatchWrapper(
            createReview,
            { body: { bookingId, rating, comment: comment.trim() } },
            {
                toastLoadingMessage: "Submitting your review...",
                toastSuccessMessage: "Review submitted successfully!",
            }
        );
        setSubmitting(false);
        console.log(res)
        if (res?.success) {
            setRating(0);
            setComment("");
            onClose();
            onSuccess?.();
            router.refresh();
        }
    };

    const handleClose = () => {
        setRating(0);
        setComment("");
        onClose();
    };

    return (
        <Modal
            open={open}
            onCancel={handleClose}
            footer={null}
            title="Leave a Review"
            centered
            className="w-[90%]! sm:w-md!"
        >
            <div className="flex flex-col gap-5 mt-4">
                <div>
                    <p className="text-sm font-medium text-base-color mb-2">Rating</p>
                    <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <button
                                key={star}
                                type="button"
                                onMouseEnter={() => setHoveredStar(star)}
                                onMouseLeave={() => setHoveredStar(0)}
                                onClick={() => setRating(star)}
                                className="cursor-pointer transition-transform hover:scale-110"
                            >
                                <FaStar
                                    size={28}
                                    className={
                                        star <= (hoveredStar || rating)
                                            ? "text-secondary-color"
                                            : "text-gray-300"
                                    }
                                />
                            </button>
                        ))}
                    </div>
                </div>

                <div>
                    <p className="text-sm font-medium text-base-color mb-1.5">Comment</p>
                    <Input.TextArea
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder="Share your experience..."
                        rows={4}
                    />
                </div>

                <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={submitting || !canSubmit}
                    className="w-full bg-secondary-color text-white text-sm font-semibold py-3 rounded-xl hover:opacity-90 transition-opacity cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {submitting ? "Submitting..." : "Submit Review"}
                </button>
            </div>
        </Modal>
    );
};

export default ReviewModal;
