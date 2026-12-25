import JsonLd, { breadcrumbs } from "@/components/JsonLd";
import ProductsHero from "@/components/site/products/ProductsHero";
import ProductSection from "@/components/site/products/ProductSection";
import { CtaPair } from "@/components/site/ui";
import { COMPANY } from "@/lib/site/company";
import { PRODUCTS } from "@/lib/site/products";

/* Products: the apps Plivix offers, in English like About and Contact. No
   prices and no sign-in addresses, on purpose. Content: lib/site/products.js */

const title = "Products | Tasks, Monitor, ERP and Mail from Plivix Technologies";
const description =
  "Plivix Tasks, Plivix Monitor, PlivixERP and Plivix Mail: project management, remote team hours, business software and company email, set up for you by Plivix Technologies.";

export const metadata = {
  title,
  description,
  alternates: { canonical: "/products" },
  openGraph: { title, description, url: `${COMPANY.url}/products`, locale: "en_GB", type: "website" },
  twitter: { title, description },
};

const jsonLd = [
  breadcrumbs([["Home", "/"], ["Products", "/products"]]),
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Plivix products",
    itemListElement: PRODUCTS.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "SoftwareApplication",
        name: p.name,
        description: p.lead,
        url: `${COMPANY.url}/products#${p.id}`,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        publisher: { "@id": COMPANY.id },
      },
    })),
  },
];

export default function ProductsPage() {
  return (
    <div lang="en-GB" dir="ltr">
      <JsonLd data={jsonLd} />
      <ProductsHero products={PRODUCTS.map(({ id, name, word, short }) => ({ id, name, word, short }))} />
      {PRODUCTS.map((p, i) => (
        <ProductSection key={p.id} product={p} flip={i % 2 === 1} />
      ))}
      <section className="px-[clamp(20px,5vw,72px)] pb-[clamp(56px,8vw,112px)] pt-4">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-8 border-t border-[var(--color-line-strong)] pt-[clamp(32px,4vw,56px)] md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="max-w-[18ch] text-[clamp(32px,4.2vw,56px)] font-semibold leading-[1.02] tracking-[-0.045em]">
              See one working before you decide
            </h2>
            <p className="mt-5 max-w-[50ch] text-[17px] leading-relaxed text-[var(--color-fg-muted)]">
              Tell us which app interests you and how your team works today. We will show it to you on a call.
            </p>
          </div>
          <CtaPair href="/contact#contact-form" className="shrink-0">
            Book a demo
          </CtaPair>
        </div>
      </section>
    </div>
  );
}
