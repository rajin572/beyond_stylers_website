"use server";
import TagTypes from "@/helpers/TagTypes";
/* eslint-disable @typescript-eslint/no-explicit-any */
import { fetchWithAuth } from "@/lib/fetchWraper";
import { updateTag } from "next/cache";
import { cookies } from "next/headers";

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
      const threeMonths = 1000 * 60 * 60 * 24 * 30 * 3; // 3 months in milliseconds

      (await cookies()).set(
        "bsw_access_token",
        result?.data?.accessToken,
        {
          path: "/",
          expires: new Date(Date.now() + threeMonths),
        },
      );
    }

    return result;
  } catch (error: any) {
    return Error(error);
  }
};

