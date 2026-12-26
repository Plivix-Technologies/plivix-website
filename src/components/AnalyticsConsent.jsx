"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Script from "next/script";
import { useI18n } from "@/components/I18nProvider";

/**
 * Google Analytics loads only after the visitor says yes. Without
 * NEXT_PUBLIC_GA_ID there is nothing to ask, so nothing is shown.
 */
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const KEY = "plivix.analytics"; // "yes" | "no"
const OPEN = "plivix:cookie-settings";

function saved() {
  try {
    return window.localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

/** Google's cookies are named _ga and _ga_<id>; a "no" after a "yes" removes them. */
function removeGoogleCookies() {
  const host = window.location.hostname.replace(/^www\./, "");
  for (const c of document.cookie.split("; ")) {
    const name = c.split("=")[0];
    if (!name.startsWith("_ga")) continue;
    for (const domain of ["", `; domain=${host}`, `; domain=.${host}`]) document.cookie = `${name}=; path=/; max-age=0${domain}`;
  }
}

/** Footer link to change the answer later. */
export function CookieSettingsButton({ className }) {
  const { t } = useI18n();
  if (!GA_ID) return null;
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN))} className={className}>
      {t("legal.consent.settings")}
    </button>
  );
}

export default function AnalyticsConsent() {
  const { t } = useI18n();
  const [choice, setChoice] = useState(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!GA_ID) return;
    const c = saved();
    setChoice(c);
    setOpen(!c);
    const show = () => setOpen(true);
    window.addEventListener(OPEN, show);
    return () => window.removeEventListener(OPEN, show);
  }, []);

  if (!GA_ID) return null;

  const choose = (next) => {
    try {
      window.localStorage.setItem(KEY, next);
    } catch {}
    setOpen(false);
    window[`ga-disable-${GA_ID}`] = next === "no";
    if (next === "no") removeGoogleCookies();
    setChoice(next);
  };

  // Both answers look the same, so neither is pushed.
  const button =
    "h-11 flex-1 rounded-full border border-white/30 px-5 text-[14px] font-semibold text-white outline-none hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white";

  return (
    <>
      {choice === "yes" ? (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="lazyOnload" />
          <Script id="ga" strategy="lazyOnload">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA_ID}');`}</Script>
        </>
      ) : null}
      {open ? (
        <section
          aria-label={t("footerV2.cookies")}
          className="fixed bottom-4 start-4 z-[200] w-[min(400px,calc(100vw-32px))] rounded-[20px] bg-[#0c0c0e] p-5 text-white shadow-2xl ring-1 ring-white/15"
        >
          <p className="text-[14px] leading-relaxed text-white/85">
            {t("legal.consent.text")}{" "}
            <Link href="/cookies" className="underline underline-offset-4 hover:text-white">
              {t("footerV2.cookies")}
            </Link>
          </p>
          <div className="mt-4 flex gap-3">
            <button type="button" className={button} onClick={() => choose("no")}>
              {t("legal.consent.no")}
            </button>
            <button type="button" className={button} onClick={() => choose("yes")}>
              {t("legal.consent.yes")}
            </button>
          </div>
        </section>
      ) : null}
    </>
  );
}
