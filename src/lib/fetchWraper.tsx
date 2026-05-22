// import { getAuthToken } from "./getAuthToken";
import { getBaseUrl } from "@/helpers/config/envConfig";

// Custom fetch wrapper to handle Authorization token injection and refresh
const baseUrl = getBaseUrl();
if (!baseUrl) throw new Error('NEXT_PUBLIC_API_URL is not defined');

export const fetchWithAuth = async (url: string, options: RequestInit = {}) => {
    try {
        // const accessToken = await getAuthToken();

        // Add the Authorization header to the request
        const headers = {
            ...options.headers,
            // Authorization: `${accessToken}`,
        };
        const body = { ...options }
        console.log(body)

        // Make the request
        //* Right now I make it const but when I use refresh token it will be changed to let
        // const response = await fetch(baseUrl + url, {
        //     ...options,
        //     headers,
        // });
        const response = await fetch(url, {
            ...options,
            headers,
        });

        console.log()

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
        //     window.location.href = "/login"; // Redirect to login
        //   }
        // }

        return response; // Return the response
    } catch (error) {
        throw error;
    }
};
