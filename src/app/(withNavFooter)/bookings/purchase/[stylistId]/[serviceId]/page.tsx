import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import BookingBuilder from "@/components/Bookings/BookingBuilder";
import {
    getStylistServices,
    getStylistBusinessInfo,
} from "@/service/StylistService/StylistServiceApi";
import { getMyAddresses } from "@/service/ProfileService/ProfileServiceApi";
import { IService, IBusinessDetails, IStylistAvailability, IActiveBooking, IAddress } from "@/types";

export const metadata = {
    title: "Book Appointment",
    robots: { index: false, follow: false },
};

const BookingPurchasePage = async ({
    params,
}: {
    params: Promise<{ stylistId: string; serviceId: string }>;
}) => {
    const { stylistId, serviceId } = await params;

    // Auth guard — must be logged in to book
    const token = (await cookies()).get("bsw_access_token")?.value;
    if (!token) redirect("/sign-in");

    const [servicesRes, businessRes, addressRes] = await Promise.all([
        getStylistServices(stylistId, 1, 99999),
        getStylistBusinessInfo(stylistId),
        getMyAddresses(),
    ]);
    console.log(businessRes)
    const services: IService[] = servicesRes?.data?.services ?? [];
    const selectedService = services.find((s) => s._id === serviceId);
    if (!selectedService) notFound();

    const extraServices = services.filter((s) => s._id !== serviceId);

    const businessDetails: IBusinessDetails | null = businessRes?.data?.businessDetails ?? null;
    const availability: IStylistAvailability | null = businessRes?.data?.availability?.[0] ?? null;
    const activeBooking: IActiveBooking[] = businessRes?.data?.activeBooking ?? [];
    console.log(availability)
    const addresses: IAddress[] = Array.isArray(addressRes?.data)
        ? addressRes.data
        : (addressRes?.data?.addresses ?? []);

    return (
        <BookingBuilder
            stylistId={stylistId}
            selectedService={selectedService}
            extraServices={extraServices}
            businessDetails={businessDetails}
            availability={availability}
            activeBooking={activeBooking}
            addresses={addresses}
        />
    );
};

export default BookingPurchasePage;
