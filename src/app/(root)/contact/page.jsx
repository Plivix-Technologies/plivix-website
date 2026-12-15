import ContactForm from "@/components/site/home/ContactForm";
import { COMPANY } from "@/lib/site/company";

/* Contact: the official address, phone and email as plain text, a map of
   the office and the enquiry form. The company entity (same @id) is in the
   root layout; this page adds a ContactPage that points to it. */

const title = "Contact Plivix Technologies | Blackburn, Lancashire, UK";
const description =
  "Contact Plivix Technologies, 1A Edmundson Street, Blackburn, Lancashire, BB2 1QN, United Kingdom. Call +44 7878 361409 or email contact@plivix-tech.com.";

export const metadata = {
  title,
  description,
  alternates: { canonical: "/contact" },
  openGraph: { title, description, url: `${COMPANY.url}/contact`, locale: "en_GB", type: "website" },
  twitter: { title, description },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": `${COMPANY.url}/contact#webpage`,
  url: `${COMPANY.url}/contact`,
  name: title,
  description,
  inLanguage: "en-GB",
  about: { "@id": COMPANY.id },
  mainEntity: { "@id": COMPANY.id },
  isPartOf: { "@id": `${COMPANY.url}/#website` },
};

const LABEL = "font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--color-fg-subtle)]";
const LINK = "underline decoration-[var(--color-line-strong)] underline-offset-4 hover:decoration-[var(--color-accent)]";
// keyless Google Maps embed (www.google.com/maps?… refuses to be framed)
const MAP = `https://maps.google.com/maps?q=${encodeURIComponent(`${COMPANY.street}, ${COMPANY.locality}, ${COMPANY.postcode}, ${COMPANY.country}`)}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

export default function ContactPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section lang="en-GB" className="px-[clamp(20px,5vw,72px)] pt-[clamp(120px,14vw,180px)]">
        <div className="mx-auto max-w-[1240px]">
          <p className={LABEL}>Contact</p>
          <h1 className="mt-4 font-[family-name:var(--font-heading)] text-[clamp(40px,6vw,84px)] font-semibold leading-[0.98] tracking-[-0.05em]">
            Contact Plivix Technologies
          </h1>

          <div className="mt-[clamp(32px,5vw,56px)] grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-14">
            <address className="not-italic">
              <dl className="border-t border-[var(--color-line)]">
                <div className="border-b border-[var(--color-line)] py-5">
                  <dt className={LABEL}>Address</dt>
                  <dd className="mt-2 text-[17px] leading-relaxed text-[var(--color-fg)]">
                    {COMPANY.name}
                    <br />
                    {COMPANY.street}
                    <br />
                    {COMPANY.locality}, {COMPANY.region}
                    <br />
                    {COMPANY.postcode}
                    <br />
                    {COMPANY.country}
                  </dd>
                </div>
                <div className="border-b border-[var(--color-line)] py-5">
                  <dt className={LABEL}>Phone</dt>
                  <dd className="mt-2 text-[17px] text-[var(--color-fg)]">
                    <a href={COMPANY.phoneHref} dir="ltr" className={LINK}>
                      {COMPANY.phone}
                    </a>
                  </dd>
                </div>
                <div className="border-b border-[var(--color-line)] py-5">
                  <dt className={LABEL}>Email</dt>
                  <dd className="mt-2 text-[17px] text-[var(--color-fg)]">
                    <a href={COMPANY.emailHref} className={LINK}>
                      {COMPANY.email}
                    </a>
                  </dd>
                </div>
              </dl>
            </address>

            <div className="overflow-hidden rounded-[clamp(18px,2vw,26px)] border border-[var(--color-line)] bg-[var(--color-bg-elev)]">
              <iframe
                title={`Map: ${COMPANY.address}`}
                src={MAP}
                className="block h-[clamp(280px,32vw,420px)] w-full border-0"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      <ContactForm />
    </>
  );
}
