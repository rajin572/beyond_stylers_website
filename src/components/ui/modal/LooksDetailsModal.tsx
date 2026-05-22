/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import Image from "next/image";
import { useState } from "react";
import { Modal, Input, Button } from "antd";
import { HiOutlineLocationMarker } from "react-icons/hi";
import { AiOutlineHeart, AiOutlineComment } from "react-icons/ai";
import { FaStar, FaFacebook, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { IoCopyOutline } from "react-icons/io5";
import { AllImages } from "../../../../public/assets/AllImages";
import Link from "next/link";

const mockComments = [
    {
        id: 1,
        user: "KaiB",
        date: "22 Jul,2026",
        text: "KaiB was amazing with our cats! 🐱🐱🐱 This was our first time using a pet-sitting service, so we were naturally quite anxious. We took a chance on Kai and completely lucked out! We booked Kai to come twice a day for three days. Kai spent a considerable amount of time playing and engaging with our cats. She also sent...",
        avatar: AllImages.model9,
    },
    {
        id: 2,
        user: "KaiB",
        date: "22 Jul,2026",
        text: "KaiB was amazing with our cats! 🐱🐱🐱 This was our first time using a pet-sitting service, so we were naturally quite anxious. We took a chance on Kai and completely lucked out! We booked Kai to come twice a day for three days. Kai spent a considerable amount of time playing and engaging with our cats. She als...",
        avatar: AllImages.model9,
    },
    {
        id: 3,
        user: "KaiB",
        date: "22 Jul,2026",
        text: "KaiB was amazing with our cats! 🐱🐱🐱 This was our first time using a pet-sitting service, so we were naturally quite anxious. We took a chance on Kai and completely lucked out! We booked Kai to come twice a day for three days. Kai spent a considerable amount of time playing and engaging with our cats. She als...",
        avatar: AllImages.model9,
    },
    {
        id: 4,
        user: "KaiB",
        date: "22 Jul,2026",
        text: "KaiB was amazing with our cats! 🐱🐱🐱 This was our first time using a pet-sitting service, so we were naturally quite anxious. We took a chance on Kai and completely lucked out! We booked Kai to come twice a day for three days. Kai spent a considerable amount of time playing and engaging with our cats. She als...",
        avatar: AllImages.model9,
    },
    {
        id: 5,
        user: "KaiB",
        date: "22 Jul,2026",
        text: "KaiB was amazing with our cats! 🐱🐱🐱 This was our first time using a pet-sitting service, so we were naturally quite anxious. We took a chance on Kai and completely lucked out! We booked Kai to come twice a day for three days. Kai spent a considerable amount of time playing and engaging with our cats. She als...",
        avatar: AllImages.model9,
    },
];

interface LooksDetailsModalProps {
    open: boolean;
    onClose: () => void;
    record: any;
}

const LooksDetailsModal = ({
    open,
    onClose,
    record,
}: LooksDetailsModalProps) => {
    const [comment, setComment] = useState("");
    const [copied, setCopied] = useState(false);

    const getShareUrl = () =>
        typeof window !== "undefined" ? window.location.href : "";

    const handleCopyLink = () => {
        navigator.clipboard.writeText(getShareUrl());
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const shareLinks = [
        {
            label: "Facebook",
            icon: <FaFacebook size={40} className="text-[#1877F2]" />,
            href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(getShareUrl())}`,
        },
        {
            label: "Instagram",
            icon: <FaInstagram size={40} className="text-[#E1306C]" />,
            href: `https://www.instagram.com/`,
        },
        {
            label: "X",
            icon: (
                <span className="flex items-center justify-center w-10 h-10 rounded-full bg-black">
                    <FaXTwitter size={22} className="text-white" />
                </span>
            ),
            href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(getShareUrl())}`,
        },
        {
            label: "WhatsApp",
            icon: <FaWhatsapp size={40} className="text-[#25D366]" />,
            href: `https://wa.me/?text=${encodeURIComponent(getShareUrl())}`,
        },
    ];

    if (!record) return null;

    return (
        <Modal
            open={open}
            onCancel={onClose}
            footer={null}
            centered
            className="w-[90%]! lg:w-[900px]!"
        >
            <div className="mt-6  p-1 overflow-y-auto max-h-[90vh]">
                <Image
                    src={record.image}
                    alt={record.name}
                    width={1000}
                    height={1000}
                    fetchPriority="high"
                    priority={true}
                    className="object-cover  aspect-video rounded-lg "
                />

                <div className="px-2 py-4 flex flex-col gap-4">
                    {/* Like / Comment actions */}
                    <div className="flex items-center gap-4 text-gray-600 text-sm lg:text-base">
                        <button className="flex items-center gap-1 hover:text-secondary-color transition-colors">
                            <AiOutlineHeart size={20} /> Like
                        </button>
                        <button className="flex items-center gap-1 hover:text-secondary-color transition-colors">
                            <AiOutlineComment size={20} /> Comment
                        </button>
                    </div>

                    {/* Profile info */}
                    <Link href={`/explore/${record.id}`} className="flex items-center gap-3">
                        <Image
                            src={record.profile}
                            alt={record.name}
                            width={1000} height={1000} fetchPriority='high' priority={true}
                            className="object-cover w-12 h-12 rounded-full shrink-0"
                        />
                        <div>
                            <p className="text-sm sm:text-base lg:text-lg font-semibold">
                                {record.name}
                            </p>
                            <p className="text-xs lg:text-sm text-base-color/70 flex items-center gap-1">
                                <HiOutlineLocationMarker className="shrink-0 size-4" />
                                {record.location}
                            </p>
                            <p className="text-xs lg:text-sm text-base-color/70 flex items-center  gap-1 mt-1">
                                <FaStar className="text-yellow-400" />
                                4.9 (206 reviews)
                            </p>
                        </div>
                    </Link>

                    {/* Comments */}
                    <div>
                        <p className="font-semibold text-sm text-gray-900 mb-3">Comments</p>
                        <div className="flex flex-col gap-4 max-h-52 overflow-y-auto pr-1">
                            {mockComments.map((c) => (
                                <div
                                    key={c.id}
                                    className="flex gap-3 bg-black/5 rounded-lg p-3"
                                >
                                    <Image
                                        src={c.avatar}
                                        alt={c.user}
                                        width={1000} height={1000} fetchPriority='high' priority={true}
                                        className="object-cover  w-8 h-8 rounded-full shrink-0 mt-0.5"
                                    />
                                    <div>
                                        <p className="text-xs text-gray-400">
                                            <span className="font-semibold text-gray-800">
                                                {c.user}
                                            </span>{" "}
                                            · {c.date}
                                        </p>
                                        <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                                            {c.text}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Comment input */}
                    <div className="flex items-center gap-2 border-t pt-3">
                        <Input.TextArea
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            placeholder="Type your comment here..."
                            className="flex-1 rounded-lg text-sm"
                            variant="borderless"
                        />
                        <Button
                            type="primary"
                            size="small"
                            className="!bg-secondary-color !border-secondary-color rounded-lg px-4"
                            onClick={() => setComment("")}
                        >
                            Comment
                        </Button>
                    </div>

                    {/* Share section */}
                    <div className="border-t pt-4">
                        <p className="text-center font-semibold text-gray-900 mb-4">Share</p>
                        <div className="flex items-center justify-center gap-6">
                            {/* Copy Link */}
                            <button
                                onClick={handleCopyLink}
                                className="flex flex-col items-center gap-1 group"
                            >
                                <span className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-100 group-hover:bg-gray-200 transition-colors">
                                    <IoCopyOutline size={22} className="text-gray-600" />
                                </span>
                                <span className="text-xs text-gray-500">
                                    {copied ? "Copied!" : "Copy Link"}
                                </span>
                            </button>

                            {/* Social share links */}
                            {shareLinks.map((item) => (
                                <a
                                    key={item.label}
                                    href={item.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex flex-col items-center gap-1"
                                >
                                    {item.icon}
                                    <span className="text-xs text-gray-500">{item.label}</span>
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </Modal>
    );
};

export default LooksDetailsModal;
