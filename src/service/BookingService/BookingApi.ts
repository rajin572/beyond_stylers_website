"use server";
import { fetchWithAuth } from "@/lib/fetchWraper";
import { ICreateBookingBody, BookingStatus } from "@/types";

export const createBooking = async (body: ICreateBookingBody) => {
  try {
    const res = await fetchWithAuth(`/booking/create`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    return await res.json();
  } catch {
    return null;
  }
};

export const getMyBookings = async (bookingStatus: BookingStatus, page = 1) => {
  try {
    const params = new URLSearchParams({ bookingStatus, page: String(page), limit: "10" });
    const res = await fetchWithAuth(`/booking/my-bookings?${params.toString()}`, { cache: "no-store" });
    return await res.json();
  } catch {
    return null;
  }
};
