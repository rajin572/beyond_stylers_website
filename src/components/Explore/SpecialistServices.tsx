"use client";

import { Suspense } from "react";
import ReusePagination, { IMeta } from "@/components/ui/ReusePagination";
import { LuCalendarDays, LuClock } from "react-icons/lu";
import FAQGenerate from "../shared/FAQGenerate";
import { useGetUserData } from "@/context/useGetUserData";
import { useRouter } from "next/navigation";
import { IService, IStylist } from "@/types";
import { type Service } from "../shared/ExtraServicePicker";

interface Props {
    services: IService[];
    stylist: IStylist | null;
    meta: IMeta | null;
}

// Map API service shape → the shape stored in localStorage for the booking flow
const toBookingService = (s: IService): Service => ({
    id: s._id,
    name: s.serviceName,
    duration: s.duration,
    price: `£${s.price.toFixed(2)}`,
});

const ServiceRow = ({
    service,
    onBook,
}: {
    service: IService;
    onBook: (s: IService) => void;
}) => (
    <div className="flex items-center justify-between px-5 py-4 bg-[#F5F5F5] rounded-lg">
        <div className="flex flex-col gap-1">
            <p className="font-semibold text-base-color text-sm sm:text-base">{service.serviceName}</p>
            <div className="flex items-center gap-1 text-gray-500">
                <LuClock size={14} />
                <span className="text-xs sm:text-sm">{service.duration}</span>
            </div>
        </div>
        <div className="flex items-center gap-3">
            <span className="font-semibold text-base-color text-sm sm:text-base">
                £{service.price.toFixed(2)}
            </span>
            <button
                onClick={() => onBook(service)}
                className="flex items-center gap-1.5 bg-secondary-color text-white text-sm font-semibold px-4 py-2 rounded-lg hover:opacity-90 transition-opacity cursor-pointer"
            >
                <LuCalendarDays size={15} />
                Book
            </button>
        </div>
    </div>
);

const SpecialistServices = ({ services, stylist, meta }: Props) => {
    const router = useRouter();
    const user = useGetUserData();

    const handleBook = (service: IService) => {
        if (!user) {
            router.push("/sign-in");
            return;
        }
        localStorage.setItem(
            "beyondBookingData",
            JSON.stringify({
                service: toBookingService(service),
                extraServices: [],
                specialistName: stylist?.businessName ?? "",
                specialistRating: stylist?.averageRating?.toFixed(1) ?? "0.0",
            })
        );
        router.push("/bookings/purchase");
    };

    // Group services by category name
    const grouped = services.reduce<Record<string, IService[]>>((acc, s) => {
        const cat = s.categoryId?.categoryName ?? "Other";
        if (!acc[cat]) acc[cat] = [];
        acc[cat].push(s);
        return acc;
    }, {});

    const accordionsData = Object.entries(grouped).map(([category, items]) => ({
        title: category,
        content: (
            <div className="flex flex-col divide-y divide-gray-100 gap-2 p-2">
                {items.map((s) => (
                    <ServiceRow key={s._id} service={s} onBook={handleBook} />
                ))}
            </div>
        ),
    }));

    if (!services.length) {
        return <p className="text-center text-gray-500 py-16">No services listed yet.</p>;
    }

    return (
        <div className="py-10">
            <FAQGenerate
                accordionsData={accordionsData}
                variant="card"
                multipleOpen
                className="flex flex-col gap-4"
            />
            {meta && (
                <Suspense>
                    <ReusePagination meta={meta} />
                </Suspense>
            )}
        </div>
    );
};

export default SpecialistServices;
