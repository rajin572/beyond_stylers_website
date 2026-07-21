import { IStylistGeoLocation } from "./stylist.type";

interface ICreateBookingBody {
  stylistId: string;
  serviceIds: string[];
  bookingDate: string; // YYYY-MM-DD
  startTime: string; // e.g. "10:00 AM"
  promoCode?: string;
  userAddressId: string;
  notes?: string;
}

interface IAppliedPromo {
  code: string;
  discountPercentage: number;
}

// ── My Bookings ──────────────────────────────────────────────────────────────

type BookingStatus =
  | "pending"
  | "payment_pending"
  | "active"
  | "reschedule_request"
  | "complete_request"
  | "completed"
  | "cancel_request"
  | "cancelled";

interface IBookingStylistBusinessDetails {
  _id: string;
  businessAddress: {
    address: string;
    location: IStylistGeoLocation;
  };
  workType: string;
}

interface IBookingStylist {
  _id: string;
  email: string;
  phone: string;
  profileImage: string;
  coverPhoto: string;
  businessDetailsId: IBookingStylistBusinessDetails;
}

interface IBookingServiceItem {
  _id: string;
  serviceName: string;
  price: number;
  duration: string;
  categoryId: {
    _id: string;
    categoryName: string;
  };
}

interface IBookingPromoCode {
  _id: string;
  code: string;
}

interface IBookingAddress {
  _id: string;
  type: string;
  address: string;
  country: string;
  city: string;
  postalCode: string;
}

interface IBooking {
  _id: string;
  userId: string;
  stylistId: IBookingStylist;
  serviceIds: IBookingServiceItem[];
  bookingDate: string;
  startTime: string;
  serviceAmount: number;
  discountAmount: number;
  totalAmount: number;
  promoCodeId: IBookingPromoCode | null;
  bookingStatus: BookingStatus;
  reviewId: string | null;
  userAddressId: IBookingAddress;
  needPayment: boolean;
  transactionId: string | null;
  paymentStatus: string; // e.g. "unpaid" | "paid"
  paidAmount: number; // the online deposit — already paid if paymentStatus is "paid", still due if "unpaid"
  refundedAmount: number;
  remainingAmount: number; // balance due in cash at the appointment
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export type {
  ICreateBookingBody,
  IAppliedPromo,
  BookingStatus,
  IBookingStylist,
  IBookingServiceItem,
  IBookingPromoCode,
  IBookingAddress,
  IBooking,
};
