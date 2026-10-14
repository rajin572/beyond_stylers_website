"use server";
import TagTypes from "@/helpers/TagTypes";
/* eslint-disable @typescript-eslint/no-explicit-any */
import { fetchWithAuth } from "@/lib/fetchWraper";
import { updateTag } from "next/cache";
import { cookies } from "next/headers";
import { unstable_rethrow } from "next/navigation";

// Secure cookies only in production (dev runs over http).
const isProduction = process.env.NODE_ENV === "production";

export const updateProfile = async (
  req = {
    body: FormData,
    params: {},
  },
) => {
  try {
    const res = await fetchWithAuth(`/users/update-my-profile`, {
      method: "PATCH",
      body: req.body as any,
    });
    const result = await res.json();
    updateTag(TagTypes.profile);

    if (result?.success) {
      const threeMonths = 1000 * 60 * 60 * 24 * 30 * 3;

      (await cookies()).set("bsw_access_token", result?.data?.accessToken, {
        path: "/",
        expires: new Date(Date.now() + threeMonths),
        secure: isProduction,
        sameSite: "lax",
      });
    }

    return result;
  } catch (error: any) {
    unstable_rethrow(error);
    return Error(error);
  }
};

export const getMyAddresses = async () => {
  try {
    const res = await fetchWithAuth(`/user-addresses/my-address`, {
      cache: "force-cache",
      next: { tags: [TagTypes.address] },
    });
    return await res.json();
  } catch (error: any) {
    unstable_rethrow(error);
    return Error(error);
  }
};

export const addAddress = async (
  req = { body: {} as any, params: {} }
) => {
  try {
    const res = await fetchWithAuth(`/user-addresses`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body),
    });
    const result = await res.json();
    if (result?.success) updateTag(TagTypes.address);
    return result;
  } catch (error: any) {
    unstable_rethrow(error);
    return Error(error);
  }
};

export const updateAddress = async (
  req = { body: {} as any, params: { id: "" } }
) => {
  try {
    const res = await fetchWithAuth(`/user-addresses/${req.params.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body),
    });
    const result = await res.json();
    if (result?.success) updateTag(TagTypes.address);
    return result;
  } catch (error: any) {
    unstable_rethrow(error);
    return Error(error);
  }
};

export const deleteAddress = async (
  req = { params: { id: "" } }
) => {
  try {
    const res = await fetchWithAuth(`/user-addresses/${req.params.id}`, {
      method: "DELETE",
    });
    const result = await res.json();
    if (result?.success) updateTag(TagTypes.address);
    return result;
  } catch (error: any) {
    unstable_rethrow(error);
    return Error(error);
  }
};

export const setDefaultAddress = async (
  req = { params: { id: "" } }
) => {
  try {
    const res = await fetchWithAuth(`/user-addresses/set-default/${req.params.id}`, {
      method: "PATCH",
    });
    const result = await res.json();
    if (result?.success) updateTag(TagTypes.address);
    return result;
  } catch (error: any) {
    unstable_rethrow(error);
    return Error(error);
  }
};
