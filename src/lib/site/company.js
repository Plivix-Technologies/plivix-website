/**
 * The official company facts, in one place. The footer, the About and
 * Contact pages, the structured data (JSON-LD), the AI assistant and
 * public/llms.txt all use these, so every page says the same thing.
 * Keep public/llms.txt in step when you change anything here.
 */
export const COMPANY = {
  name: "Plivix Technologies",
  alternateName: ["Plivix", "Plivix Tech"],
  url: "https://www.plivix-tech.com",
  id: "https://www.plivix-tech.com/#organization",
  logo: "https://www.plivix-tech.com/icon-512.png",
  image: "https://www.plivix-tech.com/images/og-image/og.png",
  street: "1A Edmundson Street",
  locality: "Blackburn",
  region: "Lancashire",
  postcode: "BB2 1QN",
  country: "United Kingdom",
  countryCode: "GB",
  address: "1A Edmundson Street, Blackburn, Lancashire, BB2 1QN, United Kingdom",
  headquarters: "Blackburn, Lancashire, United Kingdom",
  phone: "+44 7878 361409",
  phoneHref: "tel:+447878361409",
  email: "contact@plivix-tech.com",
  emailHref: "mailto:contact@plivix-tech.com",
  founded: "January 2025",
  foundingDate: "2025-01",
  founder: "Obaid Ur Rahman Zia",
  whatWeDo: "Custom ERP systems, websites, mobile apps and AI automation",
  products: ["Plivix Tasks", "Plivix Monitor", "PlivixERP", "Plivix Mail"],
  markets: "United Kingdom and international clients",
  description: "UK software company building custom ERP systems, websites, mobile apps and AI automation.",
};

/** The ProfessionalService entity. Same @id on every page, so search engines see one company. */
export function organizationSchema(sameAs = []) {
  const c = COMPANY;
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": c.id,
    name: c.name,
    alternateName: c.alternateName,
    url: c.url,
    logo: c.logo,
    image: c.image,
    description: c.description,
    telephone: c.phone,
    email: c.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: c.street,
      addressLocality: c.locality,
      addressRegion: c.region,
      postalCode: c.postcode,
      addressCountry: c.countryCode,
    },
    areaServed: "GB",
    founder: { "@type": "Person", name: c.founder },
    foundingDate: c.foundingDate,
    ...(sameAs.length ? { sameAs } : {}),
  };
}

/** About page FAQ: the visible text and the FAQPage schema both come from here. */
export const ABOUT_FAQ = [
  {
    q: "Where is Plivix Technologies based?",
    a: "Plivix Technologies is based in Blackburn, Lancashire, United Kingdom.",
  },
  {
    q: "What does Plivix Technologies do?",
    a: "Plivix Technologies builds custom ERP systems, websites, mobile apps and AI automation, and offers four ready-made apps: Plivix Tasks, Plivix Monitor, PlivixERP and Plivix Mail.",
  },
  {
    q: "Who founded Plivix Technologies?",
    a: "Plivix Technologies was founded in January 2025 by Obaid Ur Rahman Zia.",
  },
  {
    q: "How can I contact Plivix Technologies?",
    a: "Email contact@plivix-tech.com or call +44 7878 361409.",
  },
];
