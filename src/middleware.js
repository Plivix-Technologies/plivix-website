import { NextResponse } from "next/server";
import { DEFAULT_LOCALE, LOCALE_COOKIE, LOCALE_HEADER, isLocale } from "@/lib/i18n/config";

/**
 * First visit: the visitor's country picks the language (Germany → "de",
 * France → "fr", Bangladesh → "bn", Arab countries → "ar", China → "zh"…);
 * with no country, the browser's language decides; everyone else gets "en".
 * The choice is stored in a cookie so the visitor can switch language and
 * we never override their pick.
 */
export function middleware(request) {
  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  let locale = isLocale(saved) ? saved : null;
  const fresh = !locale;

  if (!locale) {
    const country = (
      request.headers.get("x-vercel-ip-country") ||
      request.headers.get("cf-ipcountry") ||
      ""
    ).toUpperCase();
    const accept = (request.headers.get("accept-language") || "").toLowerCase();
    const first = accept.split(",")[0].trim().slice(0, 2);
    const BY_COUNTRY = {
      de: ["DE", "AT", "CH", "LI"],
      fr: ["FR", "BE", "LU", "MC"],
      es: ["ES", "MX", "AR", "CO", "CL", "PE", "VE", "EC", "GT", "CU", "BO", "DO", "HN", "PY", "SV", "NI", "CR", "PA", "UY"],
      it: ["IT", "SM", "VA"],
      pt: ["PT", "BR", "AO", "MZ"],
      nl: ["NL"],
      pl: ["PL"],
      bg: ["BG"],
      ro: ["RO", "MD"],
      el: ["GR", "CY"],
      bn: ["BD"],
      ar: ["SA", "AE", "QA", "KW", "BH", "OM", "EG", "JO", "LB", "IQ", "MA", "DZ", "TN", "LY", "YE", "SY", "SD", "PS"],
      zh: ["CN", "TW", "HK", "MO"],
    };
    const byCountry = Object.keys(BY_COUNTRY).find((l) => BY_COUNTRY[l].includes(country));
    if (byCountry) locale = byCountry;
    else if (!country && isLocale(first)) locale = first;
    else locale = DEFAULT_LOCALE;
  }

  const headers = new Headers(request.headers);
  headers.set(LOCALE_HEADER, locale);
  const res = NextResponse.next({ request: { headers } });
  if (fresh) {
    res.cookies.set(LOCALE_COOKIE, locale, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
  }
  return res;
}

export const config = {
  matcher: ["/((?!api|_next|plivix-manage|.*\..*).*)"],
};
