import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const isRegisterPage = request.nextUrl.pathname.startsWith("/register");

  if (isRegisterPage) {
    const allowed = true; // mock auth check
    if (!allowed) {
      return NextResponse.redirect(new URL("/", request.url));
    }
  }
}