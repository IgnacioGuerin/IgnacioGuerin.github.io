import type { Lang } from "@/content/types";
import { getDict } from "@/lib/site";
import { ContactLinks } from "../ContactLinks";

export function Contact({ lang }: { lang: Lang }) {
  const d = getDict(lang).contact;
  return (
    <section id="contacto" className="cv on-dark relative overflow-hidden bg-navy py-20 text-cream md:py-32" aria-labelledby="contact-title">
      {/* Pista de carrera que cruza el fondo */}
      <svg aria-hidden className="pointer-events-none absolute -bottom-10 left-0 h-56 w-full opacity-40" viewBox="0 0 1200 200" preserveAspectRatio="none">
        <path d="M0 160 C 300 60, 500 200, 800 100 S 1100 40, 1200 80" fill="none" stroke="#ff4300" strokeWidth="5" strokeLinecap="round" />
        <path d="M0 160 C 300 60, 500 200, 800 100 S 1100 40, 1200 80" fill="none" stroke="#f6f2e9" strokeWidth="2" strokeDasharray="1 16" strokeLinecap="round" transform="translate(0 22)" />
      </svg>
      <div className="container-x relative grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:items-center">
        <div data-reveal>
          <p className="kicker">{d.kicker}</p>
          <h2 id="contact-title" className="mt-4 text-[clamp(3rem,9vw,7rem)] font-extrabold leading-[0.9]">
            {d.title}
          </h2>
          <p className="mt-6 max-w-lg text-xl leading-relaxed text-cream/85">{d.text}</p>
        </div>
        <div data-reveal style={{ ["--d" as string]: 1 }}>
          <ContactLinks d={d} />
        </div>
      </div>
    </section>
  );
}
