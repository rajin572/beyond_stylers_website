"use client";

import { useState, Suspense } from "react";
import BookingCard from "../ui/Cards/BookingCard";
import BookingDetailsModal from "../ui/modal/BookingDetailsModal";
import ReusePagination, { IMeta } from "../ui/ReusePagination";
import { IBooking } from "@/types";

interface Props {
    bookings: IBooking[];
    meta: IMeta | null;
}

const BookingsList = ({ bookings, meta }: Props) => {
    const [selectedBooking, setSelectedBooking] = useState<IBooking | null>(null);

    if (!bookings.length) {
        return <p className="text-center text-gray-500 py-16">No bookings found.</p>;
    }

    return (
        <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-start">
                {bookings.map((booking) => (
                    <BookingCard
                        key={booking._id}
                        booking={booking}
                        onViewDetails={() => setSelectedBooking(booking)}
                    />
                ))}
            </div>

            {meta && (
                <Suspense>
                    <ReusePagination meta={meta} />
                </Suspense>
            )}

            <BookingDetailsModal
                booking={selectedBooking}
                onClose={() => setSelectedBooking(null)}
            />
        </div>
    );
};

export default BookingsList;
