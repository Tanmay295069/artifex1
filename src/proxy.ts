import { NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/session";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  const session = token ? verifySessionToken(token) : null;

  const onStudentArea = pathname.startsWith("/dashboard");
  const onAdminArea = pathname.startsWith("/admin") && !pathname.startsWith("/admin/login");
  const onLogin = pathname.startsWith("/login");
  const onAdminLogin = pathname.startsWith("/admin/login");

  if (onStudentArea && (!session || session.role !== "student")) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (onAdminArea && (!session || session.role !== "admin")) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  if (onLogin && session?.role === "student") {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  if (onAdminLogin && session?.role === "admin") {
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/admin/:path*", "/login", "/admin/login"],
};
