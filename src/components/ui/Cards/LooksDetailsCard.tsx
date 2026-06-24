/* eslint-disable @typescript-eslint/no-explicit-any */
import Image from "next/image";
import { HiOutlineLocationMarker } from "react-icons/hi";

const LooksDetailsCard = ({ post, onClick }: { post: any; onClick: () => void }) => {
    return (
        <div
            onClick={onClick}
            className="relative aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer group"
        >
            <Image
                src={post?.image}
                alt={post?.name ?? ""}
                fill
                fetchPriority="high"
                priority={true}
                className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent" />
            <div className="absolute bottom-5 left-3 flex items-center gap-2">
                <Image
                    src={post?.profile}
                    alt={post?.name ?? ""}
                    width={1000}
                    height={1000}
                    fetchPriority="high"
                    priority={true}
                    className="object-cover w-12 h-12 rounded-full shrink-0"
                />
                <div>
                    <p className="text-white text-sm sm:text-base lg:text-lg font-semibold">{post?.name}</p>
                    {post?.location && (
                        <p className="text-white/70 text-[10px] flex items-center gap-0.5">
                            <HiOutlineLocationMarker className="shrink-0 size-4" />
                            {post.location}
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default LooksDetailsCard;
