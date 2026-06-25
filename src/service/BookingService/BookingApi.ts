"use server";
import { fetchWithAuth } from "@/lib/fetchWraper";
import { ICreateBookingBody } from "@/types";

export const createBooking = async (body: ICreateBookingBody) => {
  console.log(body)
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
