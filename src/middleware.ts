import { NextRequest, NextResponse } from "next/server";

const DEFAULT_LOCALE = "de";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/images") ||
    pathname.startsWith("/fonts") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }
  if (pathname === "/") {
    return NextResponse.redirect(new URL(`/${DEFAULT_LOCALE}`, request.url));
  }
  return NextResponse.next();
}

export const config = { matcher: ["/((?!_next|api|images|fonts|favicon).*)"] };
