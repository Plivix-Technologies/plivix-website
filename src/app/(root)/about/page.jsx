import Link from "next/link";
import { ABOUT_FAQ, COMPANY } from "@/lib/site/company";

/* About: plain, indexable HTML text (no images or sliders), the official
   company facts and an FAQ whose FAQPage schema matches the visible text
   exactly. The company entity itself is in the root layout (same @id). */

const title = "About Plivix Technologies | Software company in Blackburn, UK";
const description =
  "Plivix Technologies is a software company in Blackburn, Lancashire, UK, building custom ERP systems, websites, mobile apps and AI automation. Founded in 2025.";

export const metadata = {
  title,
  description,
  alternates: { canonical: "/about" },
  openGraph: { title, description, url: `${COMPANY.url}/about`, locale: "en_GB", type: "website" },
  twitter: { title, description },
};

const FACTS = [
  ["Company name", COMPANY.name],
  ["Headquarters", COMPANY.headquarters],
  ["Address", COMPANY.address],
  ["Founded", COMPANY.founded],
  ["Founder", COMPANY.founder],
  ["What we do", COMPANY.whatWeDo],
  ["Products", COMPANY.products.join(", ")],
  ["Markets served", COMPANY.markets],
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${COMPANY.url}/about#webpage`,
    url: `${COMPANY.url}/about`,
    name: title,
    description,
    inLanguage: "en-GB",
    about: { "@id": COMPANY.id },
    isPartOf: { "@id": `${COMPANY.url}/#website` },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: ABOUT_FAQ.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
];

const H2 = "font-[family-name:var(--font-heading)] text-[clamp(26px,3vw,40px)] font-semibold leading-[1.05] tracking-[-0.035em]";
const LABEL = "font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--color-fg-subtle)]";

export default function AboutPage() {
  return (
    <div lang="en-GB" className="px-[clamp(20px,5vw,72px)] pb-[clamp(72px,10vw,140px)] pt-[clamp(120px,14vw,180px)]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto max-w-[1040px]">
        <p className={LABEL}>About</p>
        <h1 className="mt-4 max-w-[16ch] font-[family-name:var(--font-heading)] text-[clamp(40px,6vw,84px)] font-semibold leading-[0.98] tracking-[-0.05em]">
          About Plivix Technologies
        </h1>

        <div className="mt-10 max-w-[68ch] space-y-5 text-[17px] leading-relaxed text-[var(--color-fg-muted)]">
          <p>
            Plivix Technologies is a software company based in Blackburn, Lancashire, United Kingdom. We design and build custom ERP
            systems, websites, mobile apps and AI automation for growing businesses, from the first call to launch day.
          </p>
          <p>
            Every project is built around how your team actually works, and you own the full source code when we hand it over.
            Alongside custom development, we offer ready-made business software: Plivix ERP, Plivix POS, Plivix HR and Plivix
            Store, which can be set up quickly and tailored to your needs.
          </p>
          <p>We work with businesses across the UK and internationally.</p>
          <p>Founded in 2025 by Obaid Ur Rahman Zia.</p>
        </div>

        {/* Company facts: plain text, the same facts as the footer, Contact, schema and llms.txt */}
        <section aria-labelledby="facts" className="mt-[clamp(56px,7vw,96px)]">
          <h2 id="facts" className={H2}>
            Company facts
          </h2>
          <dl className="mt-8 border-t border-[var(--color-line)]">
            {FACTS.map(([k, v]) => (
              <div key={k} className="grid gap-1 border-b border-[var(--color-line)] py-4 sm:grid-cols-[220px_1fr] sm:gap-6">
                <dt className={LABEL}>{k}</dt>
                <dd className="text-[16px] text-[var(--color-fg)]">{v}</dd>
              </div>
            ))}
            <div className="grid gap-1 border-b border-[var(--color-line)] py-4 sm:grid-cols-[220px_1fr] sm:gap-6">
              <dt className={LABEL}>Contact</dt>
              <dd className="text-[16px] text-[var(--color-fg)]">
                <a href={COMPANY.emailHref} className="underline decoration-[var(--color-line-strong)] underline-offset-4 hover:decoration-[var(--color-accent)]">
                  {COMPANY.email}
                </a>{" "}
                ·{" "}
                <a href={COMPANY.phoneHref} className="underline decoration-[var(--color-line-strong)] underline-offset-4 hover:decoration-[var(--color-accent)]">
                  {COMPANY.phone}
                </a>
              </dd>
            </div>
          </dl>
        </section>

        {/* FAQ: the FAQPage schema above uses exactly this text */}
        <section aria-labelledby="faq" className="mt-[clamp(56px,7vw,96px)]">
          <h2 id="faq" className={H2}>
            Frequently asked questions
          </h2>
          <div className="mt-8 divide-y divide-[var(--color-line)] border-y border-[var(--color-line)]">
            {ABOUT_FAQ.map((f) => (
              <div key={f.q} className="py-6">
                <h3 className="text-[18px] font-semibold tracking-[-0.01em] text-[var(--color-fg)]">{f.q}</h3>
                <p className="mt-2 max-w-[68ch] text-[16px] leading-relaxed text-[var(--color-fg-muted)]">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <p className="mt-12 text-[16px] text-[var(--color-fg-muted)]">
          Ready to talk?{" "}
          <Link href="/contact" className="font-medium text-[var(--color-fg)] underline decoration-[var(--color-accent)] underline-offset-4">
            Contact Plivix Technologies
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
