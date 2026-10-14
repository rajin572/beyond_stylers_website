import { NextRequest, NextResponse } from "next/server";

// Auth cookies cleared on forced logout (API answered 401/403 → session is invalid).
const AUTH_COOKIES = ["bsw_access_token", "bsw_refresh_token"];

export const dynamic = "force-dynamic";

/**
 * Clears the session cookies and sends the user to the sign-in page.
 *
 * Server Components can't modify cookies while rendering, so `fetchWithAuth` redirects
 * here when the backend rejects the token (401/403); the browser follows the redirect,
 * receives the cookie deletions, and lands on /sign-in logged out. `clientFetch` sends
 * the browser here for the same reason.
 */
export async function GET(request: NextRequest) {
  const url = request.nextUrl.clone();
  url.pathname = "/sign-in";
  url.search = "";

  const response = NextResponse.redirect(url);
  for (const name of AUTH_COOKIES) {
    response.cookies.delete({ name, path: "/" });
  }
  // The redirect must never be cached, or a later visitor would be bounced too.
  response.headers.set("Cache-Control", "no-store");
  return response;
}
