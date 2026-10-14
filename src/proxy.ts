/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse, NextRequest } from "next/server";
import { decodedToken } from "@/utils/jwt";

// Routes only a customer (role === "user") may access. `startsWith` covers
// nested paths, e.g. /bookings → /bookings/my-booking and
// /bookings/purchase/[stylistId]/[serviceId].
const userOnlyRoutes = [
  "/conversation",
  "/bookings",
  "/saved-stylists",
  "/settings",
  "/notifications",
];

export async function proxy(request: NextRequest) {
  const { pathname, href } = request.nextUrl;

  const isUserOnly = userOnlyRoutes.some((route) => pathname.startsWith(route));
  if (!isUserOnly) return NextResponse.next();

  const accessToken = request.cookies.get("bsw_access_token")?.value;
  if (!accessToken) {
    return NextResponse.redirect(new URL("/sign-in", href));
  }

  try {
    const decoded: any = decodedToken(accessToken);
    // decodedToken() returns null (it doesn't throw) for a malformed token — clear the
    // cookie via the logout route rather than leaving a dead session behind.
    if (!decoded) {
      return NextResponse.redirect(new URL("/api/auth/logout", href));
    }
    // Only the customer role may enter these pages.
    if (decoded?.role === "user") {
      return NextResponse.next();
    }
    // Signed in but wrong role (e.g. a stylist) — send home, not to sign-in.
    return NextResponse.redirect(new URL("/", href));
  } catch {
    // Malformed/undecodable token — treat as unauthenticated and drop the cookie
    // (the logout route clears it and lands on /sign-in).
    return NextResponse.redirect(new URL("/api/auth/logout", href));
  }
}

export const config = {
  matcher: [
    "/conversation",
    "/conversation/:path*",
    "/bookings/:path*",
    "/saved-stylists",
    "/saved-stylists/:path*",
    "/settings",
    "/settings/:path*",
    "/notifications",
    "/notifications/:path*",
  ],
};
