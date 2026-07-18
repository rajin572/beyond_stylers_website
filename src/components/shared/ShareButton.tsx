"use client";

import { Popover } from "antd";
import { toast } from "sonner";
import { IoShareSocialOutline } from "react-icons/io5";
import { FaFacebook, FaInstagram, FaXTwitter, FaWhatsapp } from "react-icons/fa6";
import { LuCopy } from "react-icons/lu";

interface Props {
    url: string;
    className?: string;
}

const openShareWindow = (shareUrl: string) => {
    window.open(shareUrl, "_blank", "noopener,noreferrer,width=600,height=500");
};

const ShareButton = ({ url, className }: Props) => {
    const handleCopyLink = async () => {
        await navigator.clipboard.writeText(url);
        toast.success("Link copied!");
    };

    const handleInstagram = async () => {
        // Instagram has no public web-share intent for arbitrary links —
        // copy is the standard fallback so the user can paste it into a post/story.
        await navigator.clipboard.writeText(url);
        toast.success("Link copied! Paste it into your Instagram post or story.");
    };

    const options = [
        {
            key: "copy",
            label: "Copy Link",
            icon: <LuCopy size={18} />,
            bg: "bg-gray-100 text-gray-600",
            onClick: handleCopyLink,
        },
        {
            key: "facebook",
            label: "Facebook",
            icon: <FaFacebook size={18} />,
            bg: "bg-[#1877F2] text-white",
            onClick: () => openShareWindow(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`),
        },
        {
            key: "instagram",
            label: "Instagram",
            icon: <FaInstagram size={18} />,
            bg: "bg-linear-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white",
            onClick: handleInstagram,
        },
        {
            key: "x",
            label: "X",
            icon: <FaXTwitter size={18} />,
            bg: "bg-black text-white",
            onClick: () => openShareWindow(`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}`),
        },
        {
            key: "whatsapp",
            label: "WhatsApp",
            icon: <FaWhatsapp size={18} />,
            bg: "bg-[#25D366] text-white",
            onClick: () => openShareWindow(`https://wa.me/?text=${encodeURIComponent(url)}`),
        },
    ];

    const content = (
        <div className="flex flex-col gap-3 p-1 w-max">
            <p className="text-sm font-semibold text-base-color text-center">Share</p>
            <div className="flex items-start gap-4">
                {options.map((opt) => (
                    <button
                        key={opt.key}
                        type="button"
                        onClick={opt.onClick}
                        className="flex flex-col items-center gap-1.5 cursor-pointer group"
                    >
                        <span className={`w-10 h-10 rounded-full flex items-center justify-center ${opt.bg} group-hover:opacity-90 transition-opacity`}>
                            {opt.icon}
                        </span>
                        <span className="text-[11px] text-gray-500">{opt.label}</span>
                    </button>
                ))}
            </div>
        </div>
    );

    return (
        <Popover content={content} trigger="click" placement="bottom">
            <button
                type="button"
                className={`flex items-center gap-1.5 text-gray-600 hover:text-secondary-color transition-colors cursor-pointer ${className ?? ""}`}
                title="Share"
            >
                <IoShareSocialOutline size={20} />
            </button>
        </Popover>
    );
};

export default ShareButton;
