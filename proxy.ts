import { NextResponse, type NextRequest } from "next/server";

/**
 * The old Webnode site used trailing slashes (/rolunk/). Send them, and the old
 * /szolgaltatasok/ and /contact/ addresses, to the new pages with a permanent redirect.
 */
const MOVED: Record<string, string> = { "/szolgaltatasok": "/szemvizsgalat", "/contact": "/kapcsolat" };

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  const target = MOVED[clean] ?? (clean !== pathname ? clean : null);
  if (!target) return NextResponse.next();
  const url = new URL(target, request.url);
  url.search = request.nextUrl.search;
  return NextResponse.redirect(url, 308);
}

export const config = { matcher: ["/((?!_next/|api/|media/|docs/|brand/).*)"] };
