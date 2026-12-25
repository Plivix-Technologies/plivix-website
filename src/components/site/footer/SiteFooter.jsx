"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUp, ArrowUpRight } from "@/components/site/icons";
import { useLenis } from "lenis/react";
import { COMPANY } from "@/lib/site/company";
import { useI18n } from "@/components/I18nProvider";
import { useSiteSettings } from "@/components/SiteSettingsContext";
import { getSocialLinkEntries } from "@/lib/siteSocials";
import { CtaPair } from "../ui";
import { CookieSettingsButton } from "@/components/AnalyticsConsent";
import DotWordmark from "./DotWordmark";

/**
 * Footer: a strip of work images drifting past, then the dark footer with
 * links, socials and contact, and a large dot-matrix "plivix" that reacts
 * to the pointer.
 */

const STUDIO = [
  ["/", "home"],
  ["/products", "products"],
  ["/#work", "work"],
  ["/#services", "services"],
  ["/about", "about"],
  ["/contact", "contact"],
];

const LEGAL = [
  ["/privacy", "privacy"],
  ["/terms", "terms"],
  ["/cookies", "cookies"],
  ["/refunds", "refunds"],
  ["/delete-account", "deleteData"],
];

export default function SiteFooter({ photos = [] }) {
  const { t } = useI18n();
  const settings = useSiteSettings();
  const lenis = useLenis();
  const socials = getSocialLinkEntries(settings?.socials || {});

  const toTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (lenis) lenis.scrollTo(0, { duration: reduce ? 0 : 1.2 });
    else window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <footer className="relative mt-[clamp(24px,4vw,48px)]">
      {/* Image strip */}
      {photos.length ? (
        <div dir="ltr" className="overflow-hidden pb-[clamp(20px,3vw,40px)]">
          <div className="flex w-max gap-3 motion-safe:animate-[plx-marquee_60s_linear_infinite]" style={{ willChange: "transform" }}>
            {[...photos, ...photos].map((src, i) => (
              <span key={i} className="relative block aspect-[4/3] h-[clamp(140px,16vw,230px)] shrink-0 overflow-hidden rounded-[4px] bg-[var(--color-bg-soft)]">
                <Image src={src} alt="" fill sizes="300px" className="object-cover" />
              </span>
            ))}
          </div>
        </div>
      ) : null}

      <div className="overflow-hidden rounded-t-[clamp(22px,2.6vw,36px)] bg-[#0c0c0e] text-white">
        <div className="mx-auto grid max-w-[1240px] gap-10 px-[clamp(20px,5vw,72px)] pt-[clamp(48px,6vw,80px)] md:grid-cols-[1.3fr_0.7fr_0.8fr_1.1fr]">
          <div>
            <span className="relative block h-[38px] w-[90px]">
              <Image src="/images/logo/logo-full-dark-theme.png" alt="Plivix" fill sizes="90px" className="object-contain object-left brightness-0 invert" />
            </span>
            <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-white/70">{t("footerV2.tag")}</p>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white/60">{t("footerV2.place")}</p>
            <p className="mt-6 max-w-[300px] text-[13.5px] leading-relaxed text-white/65">{t("footer.tagline")}</p>
          </div>

          <nav aria-label={t("footerV2.studio")}>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/60">{t("footerV2.studio")}</p>
            <ul className="mt-4 space-y-2.5">
              {STUDIO.map(([href, key]) => (
                <li key={href}>
                  <Link href={href} className="text-[14px] text-white/75 outline-none transition-colors hover:text-white focus-visible:underline">
                    {t(`nav.${key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/60">{t("footerV2.connect")}</p>
            <ul className="mt-4 space-y-2.5">
              {socials.map(({ key, label, href }) => (
                <li key={key}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 text-[14px] text-white/75 outline-none transition-colors hover:text-white focus-visible:underline"
                  >
                    {label}
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/60">{t("footerV2.contact")}</p>
            {/* the official company facts (lib/site/company.js), identical on every page */}
            <a href={COMPANY.emailHref} className="mt-4 block text-[15px] text-white outline-none hover:text-[#d4cbff] focus-visible:underline">
              {COMPANY.email}
            </a>
            <a href={COMPANY.phoneHref} dir="ltr" className="mt-1.5 block text-[14px] text-white/70 outline-none hover:text-white focus-visible:underline">
              {COMPANY.phone}
            </a>
            <address className="mt-4 not-italic">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(COMPANY.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                className="block text-[14px] leading-relaxed text-white/70 outline-none transition-colors hover:text-white focus-visible:underline"
              >
                {COMPANY.street}
                <br />
                {COMPANY.locality}, {COMPANY.region}
                <br />
                {COMPANY.postcode}, {COMPANY.country}
              </a>
            </address>
            <div className="mt-6">
              <CtaPair href="/#contact">{t("nav.talk")}</CtaPair>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-[clamp(40px,5vw,64px)] flex max-w-[1240px] flex-wrap items-center justify-between gap-4 border-t border-white/10 px-[clamp(20px,5vw,72px)] py-5 font-mono text-[11px] uppercase tracking-[0.14em] text-white/60">
          <p dir="ltr" className="w-full normal-case tracking-[0.04em] text-white/65">
            {COMPANY.name} · {COMPANY.address} ·{" "}
            <a href={COMPANY.phoneHref} className="hover:text-white">{COMPANY.phone}</a> ·{" "}
            <a href={COMPANY.emailHref} className="hover:text-white">{COMPANY.email}</a>
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="normal-case tracking-[0.04em]">© {settings?.parent_company || "Ai tech & touch"}. {t("footerV2.rights")}</span>
            {LEGAL.map(([href, key]) => (
              <Link key={href} href={href} className="outline-none hover:text-white focus-visible:underline">
                {t(`footerV2.${key}`)}
              </Link>
            ))}
            <CookieSettingsButton className="uppercase outline-none hover:text-white focus-visible:underline" />
          </div>
          <button type="button" onClick={toTop} className="flex items-center gap-1.5 uppercase outline-none hover:text-white focus-visible:underline">
            {t("footerV2.top")}
            <ArrowUp className="h-3.5 w-3.5" aria-hidden />
          </button>
        </div>

        <DotWordmark className="h-[clamp(120px,22vw,330px)] w-full" />
        <p className="pb-6 text-center font-mono text-[11px] uppercase tracking-[0.16em] text-white/60">
          <span dir="ltr">Plivix · /ˈplaɪ.vɪks/</span>
          <span aria-hidden className="mx-2">·</span>
          {t("formV2.say")}
        </p>
      </div>
    </footer>
  );
}
