/* eslint-disable @typescript-eslint/no-explicit-any */
// interface BookingCardProps {
//     booking: Booking;
// }

import Image from "next/image";
import { IoCalendarNumberOutline } from "react-icons/io5";
import { LuChevronRight, LuSquareScissors } from "react-icons/lu";
import { GrLocation } from "react-icons/gr";

const BookingCard = ({ booking, onViewDetails }: { booking: any; onViewDetails: () => void }) => {



    const statusConfig = {
        "Booking Pending": {
            label: "Booking Pending",
            color: "text-amber-500",
        },
        "Booking Accepted": {
            label: "Booking Accepted",
            color: "text-emerald-500",
        },
        "Booking Declined": {
            label: "Booking Declined",
            color: "text-red-500",
        },
    };

    const { label, color } = statusConfig[booking.status as keyof typeof statusConfig];

    return (
        <div className="bg-white rounded-2xl shadow-[0px_1px_2px_-0.5px_rgba(0,0,0,0.1)] p-5 outline-1 outline-offset-[-1px] outline-slate-200 ">
            {/* Header */}
            <div className="flex items-center gap-3">
                <Image
                    src={booking.providerImage}
                    alt={booking.providerName}
                    width={1000}
                    height={1000}
                    fetchPriority='high'
                    priority={true}
                    className="flex-shrink-0 ring-2 ring-violet-100 object-cover w-14 h-14 rounded-full"
                />
                <div className="flex flex-col gap-1">
                    <span className={`text-xs lg:text-sm tracking-wide ${color}`}>
                        {label}
                    </span>
                    <span className="text-sm sm:text-base lg:text-lg font-bold text-gray-900 leading-tight">
                        {booking.providerName}
                    </span>
                </div>
            </div>

            {/* Divider */}
            <div className="self-stretch h-[2px] bg-neutral-100 my-5" />

            {/* Details */}
            <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2.5">
                    <IoCalendarNumberOutline className="size-4 lg:size-5 text-secondary-color" />
                    <span className="text-xs lg:text-sm text-gray-600 leading-relaxed">
                        {booking.date}
                    </span>
                </div>
                <div className="flex items-center gap-2.5">
                    <LuSquareScissors className="size-4 lg:size-5 text-secondary-color" />
                    <span className="text-xs lg:text-sm text-gray-600 leading-relaxed">
                        {booking.service}
                    </span>
                </div>
                <div className="flex items-center gap-2.5">
                    <GrLocation className="size-4 lg:size-5 text-secondary-color" />
                    <span className="text-xs lg:text-sm text-gray-600 leading-relaxed">
                        {booking.address}
                    </span>
                </div>
            </div>

            {/* Divider */}
            <div className="self-stretch h-[2px] bg-neutral-100 my-5" />

            {/* Footer */}
            <div className="flex justify-end">
                <button onClick={onViewDetails} className="flex items-center gap-1 text-xs lg:text-sm font-semibold text-secondary-color/80 hover:secondary-color transition-colors duration-150 group cursor-pointer">
                    <span> View Booking Details</span>
                    <LuChevronRight className="group-hover:translate-x-0.5 size-4 transition-transform duration-150" />
                </button>
            </div>
        </div>
    );
};

export default BookingCard;