import Cookies from "js-cookie";
import { getBaseUrl } from "@/helpers/config/envConfig";

// Several requests can fail at once (e.g. notification polling + a modal) — only start
// the logout navigation a single time.
let isLoggingOut = false;

export const clientFetch = async (url: string, options: RequestInit = {}) => {
    const token = Cookies.get("bsw_access_token");

    const headers: Record<string, string> = {
        "Content-Type": "application/json",
        ...(options.headers as Record<string, string>),
        ...(token ? { Authorization: token } : {}),
    };

    const response = await fetch(`${getBaseUrl()}${url}`, { ...options, headers });

    // The backend rejected our token (401 expired/invalid, 403 not allowed) → the session
    // is no longer valid. Clear it and send the user to sign-in via the logout route,
    // which also removes the cookie server-side.
    if (
        token &&
        (response.status === 401 || response.status === 403) &&
        typeof window !== "undefined" &&
        !isLoggingOut
    ) {
        isLoggingOut = true;
        Cookies.remove("bsw_access_token", { path: "/" });
        Cookies.remove("bsw_refresh_token", { path: "/" });
        window.location.assign("/api/auth/logout");
    }

    return response;
};
