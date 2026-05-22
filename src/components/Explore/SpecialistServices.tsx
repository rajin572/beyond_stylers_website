"use client";

import { useState } from "react";
import { LuCalendarDays, LuClock } from "react-icons/lu";
import BookServiceModal from "../ui/modal/BookServiceModal";
import FAQGenerate from "../shared/FAQGenerate";
import Cookies from "js-cookie";
import { decodedToken } from "@/utils/jwt";
import { useRouter } from "next/navigation";

type Service = {
    id: string;
    name: string;
    duration: string;
    price: string;
};

type ServiceCategory = {
    id: string;
    category: string;
    services: Service[];
};

const serviceData: ServiceCategory[] = [
    {
        id: "1",
        category: "Braids",
        services: [
            { id: "1-1", name: "Single Braids with extensions", duration: "4h 0m", price: "£180.00" },
            { id: "1-2", name: "Box Braids (Medium)", duration: "3h 30m", price: "£150.00" },
            { id: "1-3", name: "Knotless Braids", duration: "5h 0m", price: "£200.00" },
            { id: "1-4", name: "Cornrow Braids", duration: "2h 0m", price: "£90.00" },
        ],
    },
    {
        id: "2",
        category: "Twists",
        services: [
            { id: "2-1", name: "Senegalese Twists", duration: "4h 0m", price: "£170.00" },
            { id: "2-2", name: "Marley Twists", duration: "3h 0m", price: "£140.00" },
            { id: "2-3", name: "Passion Twists", duration: "3h 30m", price: "£155.00" },
            { id: "2-4", name: "Spring Twists", duration: "2h 30m", price: "£120.00" },
        ],
    },
    {
        id: "3",
        category: "Locs",
        services: [
            { id: "3-1", name: "Starter Locs", duration: "3h 0m", price: "£130.00" },
            { id: "3-2", name: "Loc Retwist", duration: "2h 0m", price: "£85.00" },
            { id: "3-3", name: "Interlocking", duration: "2h 30m", price: "£100.00" },
        ],
    },
];

const ServiceRows = ({
    services,
    onBook,
}: {
    services: Service[];
    onBook: (service: Service) => void;
}) => (
    <div className="flex flex-col divide-y divide-gray-100 gap-2 p-2">
        {services.map((service) => (
            <div
                key={service.id}
                className="flex items-center justify-between px-5 py-4 bg-[#F5F5F5] rounded-lg"
            >
                <div className="flex flex-col gap-1">
                    <p className="font-semibold text-base-color text-sm sm:text-base">{service.name}</p>
                    <div className="flex items-center gap-1 text-gray-500">
                        <LuClock size={14} />
                        <span className="text-xs sm:text-sm">{service.duration}</span>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <span className="font-semibold text-base-color text-sm sm:text-base">{service.price}</span>
                    <button
                        onClick={() => onBook(service)}
                        className="flex items-center gap-1.5 bg-secondary-color text-white text-sm font-semibold px-4 py-2 rounded-lg hover:opacity-90 transition-opacity cursor-pointer"
                    >
                        <LuCalendarDays size={15} />
                        Book
                    </button>
                </div>
            </div>
        ))}
    </div>
);

const SpecialistServices = () => {
    const router = useRouter();
    const [selectedService, setSelectedService] = useState<Service | null>(null);

    const handleBook = (service: Service) => {
        const token =
            Cookies.get("beyondMainAccessToken") || Cookies.get("frafolMainAccessToken");
        const user = token ? decodedToken(token) : null;

        if (user) {
            localStorage.setItem(
                "beyondBookingData",
                JSON.stringify({
                    service,
                    extraServices: [],
                    specialistName: "Braids by Kayla",
                    specialistRating: "4.6",
                })
            );
            router.push("/bookings/purchase");
        } else {
            setSelectedService(service);
        }
    };

    const accordionsData = serviceData.map((category) => ({
        title: category.category,
        content: <ServiceRows services={category.services} onBook={handleBook} />,
    }));

    return (
        <div className="py-10">
            <FAQGenerate
                accordionsData={accordionsData}
                variant="card"
                multipleOpen
                className="flex flex-col gap-4"
            />

            <BookServiceModal
                open={!!selectedService}
                onClose={() => setSelectedService(null)}
                service={selectedService}
            />
        </div>
    );
};

export default SpecialistServices;
