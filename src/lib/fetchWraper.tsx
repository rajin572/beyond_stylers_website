import { getAuthToken } from "./getAuthToken";
import { getBaseUrl } from "@/helpers/config/envConfig";
import { redirect } from "next/navigation";

// Route handler that clears the auth cookies and lands on /sign-in.
export const LOGOUT_PATH = "/api/auth/logout";

interface FetchWithAuthConfig {
    // Log the user out when the API answers 401/403 for a request that carried a token.
    // Disable for calls where the backend uses 401/403 as ordinary validation feedback
    // (e.g. "current password is wrong").
    logoutOnUnauthorized?: boolean;
}

// Custom fetch wrapper to handle Authorization token injection and refresh
const baseUrl = getBaseUrl();
export const fetchWithAuth = async (
    url: string,
    options: RequestInit = {},
    { logoutOnUnauthorized = true }: FetchWithAuthConfig = {}
) => {
    try {
        const accessToken = await getAuthToken();

        // Add the Authorization header only when a token exists
        const headers = {
            ...options.headers,
            ...(accessToken ? { Authorization: `${accessToken}` } : {}),
        };


        // Make the request
        //* Right now I make it const but when I use refresh token it will be changed to let
        const response = await fetch(baseUrl + url, {
            ...options,
            headers,
        });

        // The backend rejected our token (401 expired/invalid, 403 not allowed) → the session
        // is no longer valid, so end it. Cookies can't be modified while a Server Component
        // renders, so hop through the logout route handler. Service functions rethrow this
        // redirect with unstable_rethrow() so their own try/catch doesn't swallow it.
        if (
            logoutOnUnauthorized &&
            accessToken &&
            (response.status === 401 || response.status === 403)
        ) {
            redirect(LOGOUT_PATH);
        }

        // Check if the access token expired (401 Unauthorized)
        // if (response.status === 401) {
        //   // Attempt to refresh the token
        //   const refreshResponse = await fetch(`${baseUrl}/refresh-token`, {
        //     method: "POST",
        //     credentials: "same-origin", // Make sure cookies are sent
        //   });

        //   if (refreshResponse.ok) {
        //     const { accessToken: newAccessToken } = await refreshResponse.json();

        //     // Save the new access token in cookies (make sure to use HttpOnly cookies for security)
        //     document.cookie = `accessToken=${newAccessToken}; Path=/; HttpOnly; Secure; SameSite=Strict`;

        //     // Retry the original request with the new token
        //     response = await fetch(url, {
        //       ...options,
        //       headers: {
        //         ...headers,
        //         Authorization: `Bearer ${newAccessToken}`,
        //       },
        //     });
        //   } else {
        //     // Handle refresh failure (e.g., redirect to login page)
        //     window.location.href = "sign-in"; // Redirect to login
        //   }
        // }

        return response; // Return the response
    } catch (error) {
        throw error;
    }
};
