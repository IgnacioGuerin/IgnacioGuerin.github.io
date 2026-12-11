import type { MetadataRoute } from "next";
import { PROJECT_SLUGS, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const pairs: [string, string][] = [["/", "/en/"], ["/sobre-mi/", "/en/about/"], ...PROJECT_SLUGS.map((s): [string, string] => [`/proyectos/${s}/`, `/en/projects/${s}/`])];
  return pairs.flatMap(([es, en]) => {
    const alternates = { languages: { es: `${SITE_URL}${es}`, en: `${SITE_URL}${en}` } };
    return [
      { url: `${SITE_URL}${es}`, lastModified, alternates, priority: es === "/" ? 1 : 0.7 },
      { url: `${SITE_URL}${en}`, lastModified, alternates, priority: en === "/en/" ? 0.9 : 0.6 },
    ];
  });
}
