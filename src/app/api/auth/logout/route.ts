import { NextResponse } from "next/server";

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
export async function GET() {
  // Relative `Location` on purpose. `request.url` / `nextUrl` reflect the host the Node
  // process thinks it is serving (e.g. localhost:3000 behind nginx/pm2 when Host isn't
  // forwarded), so an absolute redirect built from them sends live users to
  // http://localhost:3000/sign-in. The browser resolves a relative path against the
  // address bar, which is always the real public URL.
  const response = new NextResponse(null, {
    status: 307,
    headers: {
      Location: "/sign-in",
      // The redirect must never be cached, or a later visitor would be bounced too.
      "Cache-Control": "no-store",
    },
  });
  for (const name of AUTH_COOKIES) {
    response.cookies.delete({ name, path: "/" });
  }
  return response;
}
