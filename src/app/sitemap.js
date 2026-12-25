import { getAllProjects } from "@/lib/supabase/queries";

const BASE = "https://www.plivix-tech.com";

export default async function sitemap() {
  const now = new Date();
  // Home, Products, About and Contact; the other old inner pages redirect to sections of the home page
  const pages = [
    ["", 1.0],
    ["/products", 0.9],
    ["/about", 0.8],
    ["/contact", 0.8],
    ["/privacy", 0.2],
    ["/terms", 0.2],
    ["/privacy/apps", 0.2],
    ["/cookies", 0.1],
    ["/refunds", 0.1],
    ["/delete-account", 0.1],
  ].map(([path, priority]) => ({ url: BASE + path, lastModified: now, changeFrequency: "weekly", priority }));

  let projects = [];
  try {
    projects = (await getAllProjects()).map((p) => ({
      url: `${BASE}/portfolio/${p.slug}`,
      lastModified: p.updated_at ? new Date(p.updated_at) : now,
      changeFrequency: "monthly",
      // Case studies rank below the home page.
      priority: 0.3,
    }));
  } catch {}
  return [...pages, ...projects];
}
