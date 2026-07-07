import { IBooking } from "@/types";

// Mobile stylists travel to the client — show the client's saved address.
// Salon/home-based stylists are visited — show the stylist's business address.
export const getBookingAddress = (booking: IBooking): string => {
  const isMobile = booking?.stylistId?.businessDetailsId?.workType === "mobile";

  if (isMobile) {
    const addr = booking?.userAddressId;
    return addr ? `${addr.address}, ${addr.city}, ${addr.country} ${addr.postalCode}` : "—";
  }

  return booking?.stylistId?.businessDetailsId?.businessAddress?.address ?? "—";
};
