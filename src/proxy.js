import { NextResponse } from "next/server";

export default function proxy(request) {

  const isAdmin =
    request.cookies.get("isAdmin");

  const pathname =
    request.nextUrl.pathname;

  // protect BOTH /admin and /admin/*
  if (
    pathname === "/admin" ||
    pathname.startsWith("/admin/")
  ) {

    // if not logged in
    if (!isAdmin) {

      return NextResponse.redirect(
        new URL(
          "/admin-login",
          request.url
        )
      );

    }

  }

  return NextResponse.next();

}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};