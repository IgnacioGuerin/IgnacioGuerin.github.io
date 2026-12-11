import type { Lang } from "@/content/types";
import { getDict } from "@/lib/site";
import { ContactLinks } from "../ContactLinks";

export function Contact({ lang }: { lang: Lang }) {
  const d = getDict(lang).contact;
  return (
    <section id="contacto" className="cv on-dark relative isolate overflow-hidden bg-navy-deep py-20 text-cream md:py-28" aria-labelledby="contact-title">
      <div aria-hidden className="glow-dark absolute -left-40 -top-40 h-[36rem] w-[36rem] rounded-full" />
      <div aria-hidden className="glow-dark absolute -bottom-56 right-0 h-[30rem] w-[30rem] rounded-full opacity-60" />
      <div className="container-x relative grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:items-center">
        <div data-reveal>
          <p className="kicker">{d.kicker}</p>
          <h2 id="contact-title" className="mt-4 text-[clamp(2.5rem,7vw,4.75rem)] font-semibold leading-[1.02]">
            {d.title}
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-cream/80 md:text-xl">{d.text}</p>
        </div>
        <div data-reveal style={{ ["--d" as string]: 1 }}>
          <ContactLinks d={d} />
        </div>
      </div>
    </section>
  );
}
