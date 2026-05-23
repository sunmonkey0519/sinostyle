import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Simple middleware without Prisma dependency
// Auth is handled via JWT in the session cookie
export function middleware(req: NextRequest) {
  const sessionCookie = req.cookies.get("authjs.session-token")?.value ||
                        req.cookies.get("__Secure-authjs.session-token")?.value;

  const pathname = req.nextUrl.pathname;

  if (pathname.startsWith("/admin")) {
    if (!sessionCookie) {
      return NextResponse.redirect(new URL("/login", req.url));
    }
  }

  if (pathname.startsWith("/user")) {
    if (!sessionCookie) {
      return NextResponse.redirect(new URL("/login", req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/user/:path*"],
};