"use client";

import React, { useState } from "react";
import BookingCard from "../ui/Cards/BookingCard";
import { AllImages } from "../../../public/assets/AllImages";
import Container from "../ui/Container";
import SectionBanner from "../ui/SectionBanner";
import BookingDetailsModal from "../ui/modal/BookingDetailsModal";

const bookings = [
    {
        id: 10204,
        status: "Booking Pending",
        providerName: "Braids by Kayla",
        providerImage: AllImages.model4,
        providerEmail: "jason.voorhees321@aol.com",
        providerPhone: "07538998999",
        date: "Wed, 2 February 2023 from 09:30 - 12:30",
        service: "Single Braids with Extensions",
        address: "13 Grove Park Road, Lewisham, SE13 5AU",
        notes: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et",
        servicePrice: 70.00,
        bookingFee: 5.00,
        promoCode: "HELLO10",
        promoDiscount: 10.00,
        total: 65.00,
    },
    {
        id: 10205,
        status: "Booking Pending",
        providerName: "Braids by Kayla",
        providerImage: AllImages.model4,
        providerEmail: "jason.voorhees321@aol.com",
        providerPhone: "07538998999",
        date: "Wed, 2 February 2023 from 09:30 - 12:30",
        service: "Single Braids with Extensions",
        address: "13 Grove Park Road, Lewisham, SE13 5AU",
        notes: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et",
        servicePrice: 70.00,
        bookingFee: 5.00,
        promoCode: "HELLO10",
        promoDiscount: 10.00,
        total: 65.00,
    },
    {
        id: 10206,
        status: "Booking Pending",
        providerName: "Braids by Kayla",
        providerImage: AllImages.model4,
        providerEmail: "jason.voorhees321@aol.com",
        providerPhone: "07538998999",
        date: "Wed, 2 February 2023 from 09:30 - 12:30",
        service: "Single Braids with Extensions",
        address: "13 Grove Park Road, Lewisham, SE13 5AU",
        notes: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et",
        servicePrice: 70.00,
        bookingFee: 5.00,
        promoCode: "HELLO10",
        promoDiscount: 10.00,
        total: 65.00,
    },
    {
        id: 10207,
        status: "Booking Accepted",
        providerName: "Braids by Kayla",
        providerImage: AllImages.model4,
        providerEmail: "jason.voorhees321@aol.com",
        providerPhone: "07538998999",
        date: "Wed, 2 February 2023 from 09:30 - 12:30",
        service: "Single Braids with Extensions",
        address: "13 Grove Park Road, Lewisham, SE13 5AU",
        notes: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et",
        servicePrice: 70.00,
        bookingFee: 5.00,
        promoCode: "HELLO10",
        promoDiscount: 10.00,
        total: 65.00,
    },
];

const BookingsSection: React.FC = () => {
    const [selectedBooking, setSelectedBooking] = useState<(typeof bookings)[0] | null>(null);
    console.log(selectedBooking)
    return (
        <div>
            <SectionBanner
                title="My"
                highlight="Bookings"
                wrapTitles={true}
                description="Track and manage your bookings with ease."
            />
            <Container className="relative min-h-[80vh] pb-10 z-10 -mt-15">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {bookings.map((booking) => (
                        <BookingCard
                            key={booking.id}
                            booking={booking}
                            onViewDetails={() => setSelectedBooking(booking)}
                        />
                    ))}
                </div>
            </Container>

            <BookingDetailsModal
                booking={selectedBooking}
                onClose={() => setSelectedBooking(null)}
            />
        </div>
    );
};

export default BookingsSection;
