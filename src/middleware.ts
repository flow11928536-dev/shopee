import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// English site on its own subdomain: en.lojademoveismarilia.com.br
// The subdomain root opens the English hub, and clean paths on the
// subdomain map to the /en/* pages (en.../best-sofas... -> /en/best-sofas...).
// The Portuguese site on the main domain is untouched.
export function middleware(request: NextRequest) {
  const host = request.headers.get("host") ?? "";
  if (!host.startsWith("en.")) return NextResponse.next();

  const { pathname } = request.nextUrl;
  if (pathname === "/" || pathname === "/en" || pathname === "/en/") {
    const url = request.nextUrl.clone();
    url.pathname = "/en/cozy-home-furniture-finds";
    return NextResponse.rewrite(url);
  }
  if (!pathname.startsWith("/en/")) {
    const url = request.nextUrl.clone();
    url.pathname = `/en${pathname}`;
    return NextResponse.rewrite(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/|banners/|imagens/|favicon.ico|.*\\..*).*)"],
};
