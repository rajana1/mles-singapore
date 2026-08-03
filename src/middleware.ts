import { NextRequest, NextResponse } from "next/server";
import { getSessionFromRequest } from "@/lib/auth-server";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const session = getSessionFromRequest(req);

  const isAdminRoute = pathname.startsWith("/portal/admin");
  const isParentRoute = pathname.startsWith("/portal/parent");
  const isTeacherRoute = pathname.startsWith("/portal/teacher");
  const isStudentRoute = pathname.startsWith("/portal/student");
  const isProtectedPortal =
    isAdminRoute || isParentRoute || isTeacherRoute || isStudentRoute;

  if (!isProtectedPortal) {
    return NextResponse.next();
  }

  if (!session) {
    const login = new URL("/login", req.url);
    login.searchParams.set("next", pathname);
    return NextResponse.redirect(login);
  }

  if (isAdminRoute && session.role !== "administrator") {
    return NextResponse.redirect(new URL(portalFor(session.role), req.url));
  }
  if (isParentRoute && session.role !== "parent") {
    return NextResponse.redirect(new URL(portalFor(session.role), req.url));
  }
  if (isTeacherRoute && session.role !== "teacher") {
    return NextResponse.redirect(new URL(portalFor(session.role), req.url));
  }
  if (isStudentRoute && session.role !== "student") {
    return NextResponse.redirect(new URL(portalFor(session.role), req.url));
  }

  return NextResponse.next();
}

function portalFor(role: string) {
  if (role === "administrator") return "/portal/admin";
  if (role === "parent") return "/portal/parent";
  if (role === "teacher") return "/portal/teacher";
  if (role === "student") return "/portal/student";
  return "/login";
}

export const config = {
  matcher: [
    "/portal/admin",
    "/portal/admin/:path*",
    "/portal/parent",
    "/portal/parent/:path*",
    "/portal/teacher",
    "/portal/teacher/:path*",
    "/portal/student",
    "/portal/student/:path*",
  ],
};
