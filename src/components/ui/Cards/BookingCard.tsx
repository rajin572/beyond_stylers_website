import Image from "next/image";
import Link from "next/link";
import dayjs from "dayjs";
import { IoCalendarNumberOutline } from "react-icons/io5";
import { LuChevronRight, LuSquareScissors } from "react-icons/lu";
import { GrLocation } from "react-icons/gr";
import { getServerUrl } from "@/helpers/config/envConfig";
import { AllImages } from "../../../../public/assets/AllImages";
import { BOOKING_STATUS_LABELS, BOOKING_STATUS_COLORS, isBookingNoShow } from "@/utils/bookingStatus";
import { getBookingAddress } from "@/utils/bookingLocation";
import { DEPOSIT_PERCENT } from "@/utils/bookingPayment";
import { IBooking } from "@/types";

const REFUND_BADGES: Record<string, { label: string; className: string }> = {
    pending: { label: "Refund Pending", className: "bg-amber-50 text-amber-600 border-amber-200" },
    refunded: { label: "Fully Refunded", className: "bg-emerald-50 text-emerald-600 border-emerald-200" },
    partially_distributed: { label: "Partial Refund", className: "bg-emerald-50 text-emerald-600 border-emerald-200" },
    released: { label: "Refund Not Possible", className: "bg-red-50 text-red-600 border-red-200" },
};

const BookingCard = ({ booking, onViewDetails }: { booking: IBooking; onViewDetails: () => void }) => {
    const isNoShow = isBookingNoShow(booking);
    const label = isNoShow ? "No-show" : BOOKING_STATUS_LABELS[booking?.bookingStatus] ?? booking?.bookingStatus;
    const color = isNoShow ? "text-amber-600" : BOOKING_STATUS_COLORS[booking?.bookingStatus] ?? "text-gray-500";

    const refundBadge =
        booking?.needPayment && booking?.bookingStatus === "cancelled"
            ? REFUND_BADGES[booking?.refundOrReleasedStatus]
            : undefined;

    const stylist = booking?.stylistId;
    const profileImage = stylist?.profileImage
        ? `${getServerUrl()}${stylist.profileImage}`
        : AllImages.dummyProfile;

    const serviceNames = booking?.serviceIds?.map((s) => s?.serviceName).filter(Boolean).join(", ");
    const address = getBookingAddress(booking);

    const dateLabel = booking?.bookingDate
        ? `${dayjs(booking.bookingDate).format("ddd, D MMMM YYYY")} at ${booking?.startTime ?? ""}`
        : "—";

    return (
        <div className="bg-white rounded-2xl shadow-[0px_1px_2px_-0.5px_rgba(0,0,0,0.1)] p-5 outline-1 -outline-offset-1 outline-slate-200">


            {booking?.customOrderId && (
                <p className="text-[11px] text-gray-400 font-medium tracking-wide mb-3 truncate">
                    Order #{booking.customOrderId}
                </p>
            )}

            {/* Header */}
            <div className="flex items-center gap-3">
                <Image
                    src={profileImage}
                    alt={stylist?.businessDetailsId?.businessName ?? "stylist"}
                    width={1000}
                    height={1000}
                    loading="lazy"
                    sizes="56px"
                    className="shrink-0 ring-2 ring-violet-100 object-cover w-14 h-14 rounded-full"
                />
                <div className="flex flex-col gap-1 min-w-0">
                    <span className={`text-xs lg:text-sm tracking-wide ${color}`}>{label}</span>
                    {stylist?.businessDetailsId?.businessName ? (
                        <Link
                            href={`/beauty-pros/${encodeURIComponent(stylist.businessDetailsId.businessName)}`}
                            className="text-sm sm:text-base lg:text-lg font-bold text-gray-900 leading-tight truncate hover:text-secondary-color transition-colors w-fit"
                        >
                            {stylist.businessDetailsId.businessName}
                        </Link>
                    ) : (
                        <span className="text-sm sm:text-base lg:text-lg font-bold text-gray-900 leading-tight truncate">
                            {stylist?.businessDetailsId?.businessName ?? "Stylist"}
                        </span>
                    )}
                </div>
            </div>
            {booking?.needPayment && (
                <span className="inline-block text-[10px] font-semibold px-2 py-0.5 rounded-full bg-violet-50 text-secondary-color border border-violet-200 mt-3">
                    {DEPOSIT_PERCENT}% Booking Payment Online
                </span>
            )}
            {/* Divider */}
            <div className="self-stretch h-0.5 bg-neutral-100 my-5" />

            {/* Details */}
            <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2.5">
                    <IoCalendarNumberOutline className="size-4 lg:size-5 text-secondary-color shrink-0" />
                    <span className="text-xs lg:text-sm text-gray-600 leading-relaxed">{dateLabel}</span>
                </div>
                <div className="flex items-center gap-2.5">
                    <LuSquareScissors className="size-4 lg:size-5 text-secondary-color shrink-0" />
                    <span className="text-xs lg:text-sm text-gray-600 leading-relaxed truncate">
                        {serviceNames || "—"}
                    </span>
                </div>
                <div className="flex items-center gap-2.5">
                    <GrLocation className="size-4 lg:size-5 text-secondary-color shrink-0" />
                    <span className="text-xs lg:text-sm text-gray-600 leading-relaxed truncate">{address}</span>
                </div>
            </div>

            {/* Divider */}
            <div className="self-stretch h-0.5 bg-neutral-100 my-5" />

            {/* Footer */}
            <div className="flex items-center justify-between">
                <span className="text-sm lg:text-base font-bold text-base-color">
                    £{booking?.totalAmount?.toFixed(2)}
                </span>
                <div className="flex items-center gap-2">
                    {refundBadge && (
                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${refundBadge.className}`}>
                            {refundBadge.label}
                        </span>
                    )}
                    {!isNoShow && booking?.bookingStatus === "completed" && booking?.reviewId === null ? (
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-50 text-amber-600 border border-amber-200">
                            Review Pending
                        </span>
                    ) : !isNoShow && booking?.bookingStatus === "completed" &&
                    (
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200">
                            Reviewed
                        </span>
                    )
                    }
                    <button
                        onClick={onViewDetails}
                        className="flex items-center gap-1 text-xs lg:text-sm font-semibold text-secondary-color/80 hover:text-secondary-color transition-colors duration-150 group cursor-pointer"
                    >
                        <span>View Booking Details</span>
                        <LuChevronRight className="group-hover:translate-x-0.5 size-4 transition-transform duration-150" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default BookingCard;
