import { createClient } from "@supabase/supabase-js";
import { FALLBACK_PROJECTS } from "@/app/work/content";

const BASE = process.env.NEXT_PUBLIC_SITE_URL || "https://submitkit.in";

export default async function sitemap() {
  const staticPages = [
    { url: BASE,                  lastModified: new Date(), changeFrequency: "weekly",  priority: 1.0  },
    { url: `${BASE}/projects`,    lastModified: new Date(), changeFrequency: "weekly",  priority: 0.9  },
    { url: `${BASE}/about`,       lastModified: new Date(), changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/resume`,      lastModified: new Date(), changeFrequency: "monthly", priority: 0.8  },
    { url: `${BASE}/contact`,     lastModified: new Date(), changeFrequency: "yearly",  priority: 0.75 },
  ];

  let projectPages = FALLBACK_PROJECTS.map((p) => ({
    url: `${BASE}/project/${p.id}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  try {
    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
      const supabase = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL,
        process.env.SUPABASE_SERVICE_ROLE_KEY
      );

      const { data: works } = await supabase
        .from("works")
        .select("id, created_at")
        .order("created_at", { ascending: false });

      if (works && works.length > 0) {
        projectPages = works.map((p) => ({
          url: `${BASE}/project/${p.id}`,
          lastModified: p.created_at ? new Date(p.created_at) : new Date(),
          changeFrequency: "monthly",
          priority: 0.75,
        }));
      }
    }
  } catch {
    // Fallback static list already populated
  }

  return [...staticPages, ...projectPages];
}
