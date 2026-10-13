import Image from "next/image";
import { HiOutlineLocationMarker } from "react-icons/hi";
import { FaStar } from "react-icons/fa";
import Link from "next/link";
import { getServerUrl } from "@/helpers/config/envConfig";
import { IStylist } from "@/types";
import { AllImages } from "../../../../public/assets/AllImages";

const SpecialistCard = ({ specialist }: { specialist: IStylist }) => {
    const coverImage = specialist.coverPhoto
        ? `${getServerUrl()}${specialist.coverPhoto}`
        : AllImages.dummyCover;
    const profileImage = specialist.profileImage
        ? `${getServerUrl()}${specialist.profileImage}`
        : AllImages.dummyProfile;

    const hasDistance = specialist.distance && specialist.distance !== "unknown";

    return (
        <Link href={`/beauty-pros/${encodeURIComponent(specialist.businessName)}`}>
            <div className="bg-white rounded-2xl overflow-hidden shadow-[0px_1px_1px_-0.5px_rgba(0,0,0,0.03)] outline -outline-offset-1 outline-slate-200 duration-300 cursor-pointer">
                <div className="relative m-2 shadow-[0px_1px_1px_-0.5px_rgba(0,0,0,0.03)]">
                    <Image
                        src={coverImage}
                        alt={specialist.businessName}
                        width={1000}
                        height={1000}
                        loading="lazy"
                        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                        className="object-cover rounded-xl aspect-video w-full h-auto"
                    />
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                        <span className="bg-success text-white text-xs px-2 py-0.5 rounded">
                            {specialist.isOpenShop ? "Open" : "Closed"}
                        </span>
                        {hasDistance && (
                            <span className="bg-white text-black text-xs px-2 py-0.5 rounded">
                                {specialist.distance} KM
                            </span>
                        )}
                    </div>
                    {specialist.promoData && (
                        <span className="absolute top-3 right-3 bg-secondary-color text-white text-xs font-bold px-2 py-0.5 rounded">
                            {specialist.promoData.discountPercentage}% OFF
                        </span>
                    )}
                </div>

                <div className="px-4 pb-4 pt-0 relative">
                    <Image
                        src={profileImage}
                        alt={specialist.businessName}
                        width={1000}
                        height={1000}
                        loading="lazy"
                        sizes="56px"
                        className="object-cover w-14 h-14 rounded-full -mt-7 mb-2 border-2 border-white shadow"
                    />
                    {specialist.promoData && (
                        <p className="text-xs mb-1.5 bg-secondary-color/10 text-secondary-color font-semibold px-2 py-1 rounded-lg w-fit">
                            Use code <span className="font-bold">{specialist.promoData.code}</span> for {specialist.promoData.discountPercentage}% off
                        </p>
                    )}
                    <h3 className="font-bold text-base lg:text-lg text-gray-900 leading-tight">
                        {specialist.businessName}
                    </h3>
                    <p className="text-gray-500 text-sm flex items-center gap-1 mt-0.5">
                        <HiOutlineLocationMarker className="shrink-0 text-gray-400" />
                        {specialist.location?.address}
                    </p>
                    <p className="text-sm flex items-center gap-1 mt-1 font-semibold text-gray-800">
                        <FaStar className="text-yellow-400 shrink-0" />
                        {specialist.averageRating?.toFixed(1)}
                        <span className="text-gray-400 font-normal">
                            ({specialist.totalReview} reviews)
                        </span>
                    </p>

                </div>
            </div>
        </Link>
    );
};

export default SpecialistCard;
