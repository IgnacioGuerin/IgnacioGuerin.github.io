import type { Lang } from "@/content/types";
import { getDict, homePath, LINKEDIN, INSTAGRAM, SITE_URL } from "@/lib/site";

/** Datos estructurados (schema.org) de la persona y su servicio. Sin email ni teléfono. */
export function JsonLd({ lang }: { lang: Lang }) {
  const d = getDict(lang);
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#nacho`,
        name: "Nacho Guerin",
        alternateName: "Ignacio José Guerin",
        url: `${SITE_URL}${homePath(lang)}`,
        image: `${SITE_URL}/img/nacho-400.webp`,
        jobTitle: lang === "es" ? "Freelance en datos, automatización y desarrollo web" : "Freelance data, automation and web developer",
        sameAs: [LINKEDIN, INSTAGRAM],
        alumniOf: { "@type": "CollegeOrUniversity", name: "Universidad Austral" },
        address: { "@type": "PostalAddress", addressLocality: "Buenos Aires", addressCountry: "AR" },
      },
      {
        "@type": "ProfessionalService",
        name: "Nacho Guerin",
        url: `${SITE_URL}${homePath(lang)}`,
        description: d.meta.description,
        founder: { "@id": `${SITE_URL}/#nacho` },
        areaServed: "AR",
        inLanguage: lang,
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
