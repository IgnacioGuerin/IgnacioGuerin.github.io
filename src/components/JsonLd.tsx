import type { Lang } from "@/content/types";
import { getDict, homePath, LINKEDIN, INSTAGRAM, SITE_URL } from "@/lib/site";

/** Datos estructurados (schema.org): persona, servicios y preguntas frecuentes. Sin email ni teléfono. */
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
        jobTitle: lang === "es" ? "Automatización de procesos, agentes de IA y webs con GEO" : "Process automation, AI agents and websites with GEO",
        knowsAbout: d.services.items.map((s) => s.title),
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
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: d.services.title,
          itemListElement: d.services.items.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.title, description: `${s.line} ${s.what}` },
          })),
        },
      },
      {
        "@type": "FAQPage",
        inLanguage: lang,
        mainEntity: d.faq.items.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
