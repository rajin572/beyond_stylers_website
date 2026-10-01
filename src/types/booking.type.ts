import { IStylistGeoLocation } from "./stylist.type";

interface ICreateBookingBody {
  stylistId: string;
  serviceIds: string[];
  bookingDate: string; // YYYY-MM-DD
  startTime: string; // e.g. "10:00 AM"
  needTimeForServiceInMinutes: number;
  promoCode?: string;
  userAddressId: string;
  notes?: string;
}

interface IAppliedPromo {
  code: string;
  discountPercentage: number;
}

interface IRescheduleRequestBody {
  bookingDate: string; // full ISO, e.g. "2026-07-28T00:00:00.000Z"
  startTime: string; // e.g. "10:30 AM"
  rescheduleReason: string;
}

interface ICancelRequestBody {
  // Optional only to satisfy BookingReasonModal's generic action signature —
  // this flow always runs with requireReason (the default), so reason is
  // always a real string at runtime.
  reason?: string;
}

interface IAcceptRejectCancelBody {
  // Both optional only so this satisfies the generic BookingReasonModal's action
  // signature. cancelId is always passed via extraBody={{ cancelId }}; reason is
  // only sent for Accept (Reject uses requireReason={false} — no reason field).
  cancelId?: string;
  reason?: string;
}

interface ICanceledReason {
  _id: string;
  canceledBy: string; // e.g. "stylist" | "user"
  reason: string;
  cancelTime: string;
  status: "pending" | "accepted" | "rejected";
}

// ── My Bookings ──────────────────────────────────────────────────────────────

type BookingStatus =
  | "pending"
  | "pending_payment"
  | "active"
  | "rescheduled"
  | "complete_request"
  | "completed"
  | "cancel_request"
  | "cancelled";

interface IBookingStylistBusinessDetails {
  _id: string;
  businessName: string;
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

interface IAcceptCancelCompleteBody {
  type?: "accept" | "cancel";
  reason?: string;
}

interface IRescheduleDate {
  bookingDate: string;
  startTime: string;
  rescheduleReason: string;
  _id: string;
}

interface IBookingReview {
  _id: string;
  bookingId: string;
  userId: string;
  stylistId: string;
  serviceIds: string[];
  rating: number;
  comment: string;
  reply: string;
  createdAt: string;
  updatedAt: string;
}

interface IBooking {
  _id: string;
  customOrderId: string; // human-readable, e.g. "ORDER-ID-20260722-0001"
  userId: string;
  stylistId: IBookingStylist;
  serviceIds: IBookingServiceItem[];
  bookingDate: string;
  startTime: string;
  serviceAmount: number;
  discountAmount: number;
  totalAmount: number;
  rescheduleDate: IRescheduleDate | null;
  promoCodeId: IBookingPromoCode | null;
  bookingStatus: BookingStatus;
  noShowStatusId?: string | { _id?: string | null; id?: string | null } | null;
  reviewId: IBookingReview | null;
  userAddressId: IBookingAddress;
  needPayment: boolean;
  transactionId: string | null;
  paymentStatus: string; // e.g. "unpaid" | "paid"
  paidAmount: number; // the online deposit — already paid if paymentStatus is "paid", still due if "unpaid"
  refundedAmount: number;
  refundOrReleasedStatus: "pending" | "released" | "refunded" | "partially_distributed";
  userGetAmount?: number; // present only once the admin settles a cancelled booking
  stylistGetAmount?: number; // present only once the admin settles a cancelled booking
  remainingAmount: number; // balance due in cash at the appointment
  notes: string;
  canceledReason: ICanceledReason[]; // history of cancel attempts, each with its own status
  createdAt: string;
  updatedAt: string;
}

export type {
  ICreateBookingBody,
  IAppliedPromo,
  IRescheduleRequestBody,
  ICancelRequestBody,
  IAcceptRejectCancelBody,
  IAcceptCancelCompleteBody,
  ICanceledReason,
  BookingStatus,
  IBookingStylist,
  IBookingServiceItem,
  IBookingPromoCode,
  IBookingAddress,
  IBookingReview,
  IBooking,
};
