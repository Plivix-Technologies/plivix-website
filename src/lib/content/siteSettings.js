/**
 * Fallback when Supabase has no row or is offline.
 * Shape matches `public.site_settings` + `getSiteSettings()` merge.
 */
export const defaultSiteSettings = {
  id: 1,
  contact_email: "contact@plivix-tech.com",
  address: "1A Edmundson Street\nBlackburn, Lancashire\nBB2 1QN",
  location_tagline: "" /* empty = bilingual default from i18n */,
  hours: "",
  // UK number, shown on the site (footer, contact, menu, structured data)
  phone: "+44 7878 361409",
  // Plivix is part of this UK company (copyright line, structured data)
  parent_company: "Ai tech & touch",
  // older per-country numbers, no longer shown
  phone_bd: "",
  phone_pk: "",
  socials: {
    linkedin: "https://www.linkedin.com/company/plivix",
    instagram: "https://www.instagram.com/plivix.technologies/",
    x: "https://x.com/plivix_tech",
    upwork: "https://www.upwork.com/agencies/1814949357398654976/",
  },
};
