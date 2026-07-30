import { NextRequest, NextResponse } from "next/server";
import { locales, defaultLocale } from "@/lib/i18n/config";
import { verifySessionToken, SESSION_COOKIE } from "@/lib/auth";

// Redirige les URL sans préfixe de langue vers la langue par défaut
// (ou la langue préférée du navigateur si elle est supportée).
function getPreferredLocale(request: NextRequest): string {
  const header = request.headers.get("accept-language");
  if (header) {
    const preferred = header.split(",").map((part) => part.split(";")[0].trim().slice(0, 2));
    const match = preferred.find((code) => (locales as readonly string[]).includes(code));
    if (match) return match;
  }
  return defaultLocale;
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // --- Protection du back-office ---
  if (pathname.startsWith("/admin")) {
    if (pathname === "/admin/login") return NextResponse.next();
    const token = request.cookies.get(SESSION_COOKIE)?.value;
    if (!(await verifySessionToken(token))) {
      const url = request.nextUrl.clone();
      url.pathname = "/admin/login";
      return NextResponse.redirect(url);
    }
    return NextResponse.next();
  }

  // --- Redirection de langue (site public) ---
  const hasLocale = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );
  if (hasLocale) return NextResponse.next();

  const locale = getPreferredLocale(request);
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Exclut les fichiers statiques et l'API (le back-office /admin est protégé ci-dessus)
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
