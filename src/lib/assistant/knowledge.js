import {
  getAllProjects,
  getFaqs,
  getServices,
  getSiteSettings,
  getTeam,
} from "@/lib/supabase/queries";
import { dictionaries } from "@/lib/i18n/dictionary";
import { COMPANY } from "@/lib/site/company";

/**
 * Everything the assistant knows about Plivix, as small self-contained
 * chunks (one fact group each) for retrieval. Built from the live CMS
 * (services, projects, FAQs, team, pricing, contact) plus the site's own
 * copy (brand, process, care plan), so editing the CMS updates the
 * assistant too. English only: the model answers in the visitor's language.
 */

const list = (v) => {
  if (Array.isArray(v)) return v;
  try {
    const a = JSON.parse(v || "[]");
    return Array.isArray(a) ? a : [];
  } catch {
    return [];
  }
};
const clean = (s) => String(s ?? "").replace(/\s+/g, " ").trim();

export async function buildKnowledge() {
  // no pricing: the site does not publish prices, so neither does the assistant
  const [services, projects, faqs, team, settings] = await Promise.all([
    getServices(),
    getAllProjects(),
    getFaqs(),
    getTeam(),
    getSiteSettings(),
  ]);
  const en = dictionaries.en;
  const chunks = [];
  const add = (title, text) => {
    const t = clean(text);
    if (t) chunks.push(`${title}: ${t}`);
  };

  const brand = en.pages?.about?.brand;
  add(
    "About Plivix",
    `${COMPANY.name} is a software company based in ${COMPANY.headquarters}. It designs and builds custom ERP systems, websites, mobile apps and AI automation for growing businesses, from the first call to launch day, and clients own the source code. Founded in ${COMPANY.founded} by ${COMPANY.founder}. Products: ${COMPANY.products.join(", ")}. Markets served: ${COMPANY.markets}. ${clean(en.heroV2?.sub)}`
  );
  if (brand)
    add(
      "Meaning of the name Plivix",
      `${brand.body} ${brand.parts.map((p) => `${p.k} = ${p.t} (${p.d})`).join(" ")} Motto: ${brand.motto} Pronounced "ply-vix".`
    );

  add(
    "Contact",
    `Email ${COMPANY.email}. Phone ${COMPANY.phone}. Address: ${COMPANY.address}. Use the contact form (Start a project) or the Contact page (${COMPANY.url}/contact); the team replies within one working day.`
  );
  const socials = Object.entries(settings?.socials || {}).filter(([, v]) => v);
  if (socials.length) add("Social links", socials.map(([k, v]) => `${k}: ${v}`).join(", "));

  const pv = en.processV2;
  if (pv?.steps)
    add(
      "How Plivix works (process)",
      `${pv.lead} ${pv.steps.map((s, i) => `${i + 1}. ${s.t} (${s.w}): ${s.d}`).join(" ")}`
    );

  const care = en.careV3;
  if (care)
    add(
      "After launch / care plan",
      `${care.lead} ${(care.rows || []).slice(0, 4).map((r) => `${r.t}: ${r.d}`).join(" ")}`
    );

  for (const s of services)
    add(
      `Service: ${s.title}`,
      `${s.tagline || ""} ${s.description || ""} Features: ${list(s.features).join("; ")}. Tech: ${list(s.tech_stack).join(", ")}.`
    );

  for (const p of projects)
    add(
      `Project: ${p.title}`,
      `${p.client ? `Client: ${p.client}. ` : ""}${p.category ? `${p.category}. ` : ""}${p.description || p.summary || ""} Tech: ${list(p.tech_stack).join(", ")}.${p.year ? ` Year ${p.year}.` : ""}`
    );

  for (const f of faqs) add(`FAQ: ${f.question}`, f.answer);

  if (team.length)
    add(
      "Team",
      `${team.length} people. ${team.map((m) => `${m.name} (${m.role})`).join(", ")}. Clients work directly with the founder and a small senior team.`
    );

  return chunks;
}
