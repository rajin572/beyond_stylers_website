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

// Auth screens a signed-in customer has no reason to see (sign-in, sign-up + its OTP step,
// forgot/reset password). Covers nested paths via `startsWith`.
const authRoutes = ["/sign-in", "/join", "/forgot-password"];

// A decodable, unexpired customer token. Expired or malformed tokens return false so the
// user can still reach /sign-in to log in again.
const hasActiveUserSession = (token?: string): boolean => {
  if (!token) return false;
  const decoded: any = decodedToken(token);
  if (!decoded || decoded.role !== "user") return false;
  return typeof decoded.exp !== "number" || decoded.exp * 1000 > Date.now();
};

export async function proxy(request: NextRequest) {
  const { pathname, href } = request.nextUrl;

  if (authRoutes.some((route) => pathname.startsWith(route))) {
    return hasActiveUserSession(request.cookies.get("bsw_access_token")?.value)
      ? NextResponse.redirect(new URL("/", href))
      : NextResponse.next();
  }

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
    "/sign-in",
    "/sign-in/:path*",
    "/join",
    "/join/:path*",
    "/forgot-password",
    "/forgot-password/:path*",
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
