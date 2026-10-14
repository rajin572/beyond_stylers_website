"use server";
import { fetchWithAuth } from "@/lib/fetchWraper";
import { ICreateBookingBody, BookingStatus, IRescheduleRequestBody, ICancelRequestBody, IAcceptRejectCancelBody, IAcceptCancelCompleteBody } from "@/types";
import { unstable_rethrow } from "next/navigation";

export const createBooking = async (body: ICreateBookingBody) => {
  try {
    const res = await fetchWithAuth(`/booking/create`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    return await res.json();
  } catch (error) {
    unstable_rethrow(error);
    return null;
  }
};

export const getMyBookings = async (bookingStatus: BookingStatus, page = 1) => {
  try {
    const params = new URLSearchParams({ bookingStatus, page: String(page), limit: "10" });
    const res = await fetchWithAuth(`/booking/my-bookings?${params.toString()}`, { cache: "no-store" });
    return await res.json();
  } catch (error) {
    unstable_rethrow(error);
    return null;
  }
};

export const requestReschedule = async (
  req = { params: { bookingId: "" }, body: {} as IRescheduleRequestBody }
) => {
  try {
    const res = await fetchWithAuth(`/booking/reschedule-request/${req.params.bookingId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body),
    });
    return await res.json();
  } catch (error) {
    unstable_rethrow(error);
    return null;
  }
};

export const requestCancel = async (
  req = { params: { bookingId: "" }, body: {} as ICancelRequestBody }
) => {
  try {
    const res = await fetchWithAuth(`/booking/cancel-request/${req.params.bookingId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body),
    });
    return await res.json();
  } catch (error) {
    unstable_rethrow(error);
    return null;
  }
};

export const acceptCancelRequest = async (
  req = { params: { bookingId: "" }, body: {} as IAcceptRejectCancelBody }
) => {
  try {
    const res = await fetchWithAuth(`/booking/accept-cancel-request/${req.params.bookingId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body),
    });
    return await res.json();
  } catch (error) {
    unstable_rethrow(error);
    return null;
  }
};

export const rejectCancelRequest = async (
  req = { params: { bookingId: "" }, body: {} as IAcceptRejectCancelBody }
) => {
  try {
    const res = await fetchWithAuth(`/booking/reject-cancel-request/${req.params.bookingId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body),
    });
    return await res.json();
  } catch (error) {
    unstable_rethrow(error);
    return null;
  }
};

export const acceptOrCancelCompleteRequest = async (
  req = { params: { bookingId: "" }, body: {} as IAcceptCancelCompleteBody }
) => {
  try {
    const res = await fetchWithAuth(`/booking/accept-or-cancel-complete-request/${req.params.bookingId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body),
    });
    return await res.json();
  } catch (error) {
    unstable_rethrow(error);
    return null;
  }
};

export const createReview = async (
  req = { body: { bookingId: "", rating: 0, comment: "" } }
) => {
  try {
    const res = await fetchWithAuth(`/service-reviews/create`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body),
    });
    return await res.json();
  } catch (error) {
    unstable_rethrow(error);
    return null;
  }
};
