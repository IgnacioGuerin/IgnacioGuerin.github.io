import type { Lang } from "@/content/types";
import { getDict } from "@/lib/site";
import { ContactLinks } from "../ContactLinks";
import { Mark } from "../Mark";

/** Cierre: una sola acción, centrada (como el CTA final de Argos). */
export function Contact({ lang }: { lang: Lang }) {
  const d = getDict(lang).contact;
  return (
    <section id="contacto" className="cv border-t border-line py-[clamp(96px,14vw,180px)] text-center" aria-labelledby="contact-title">
      <div className="container-x flex flex-col items-center gap-6">
        <span data-reveal className="mb-4 block">
          <Mark className="spin-slow h-11 w-11 text-ink" />
        </span>
        <p data-reveal className="kicker">
          {d.kicker}
        </p>
        <h2
          id="contact-title"
          data-reveal
          style={{ ["--d" as string]: 1 }}
          className="max-w-[15ch] text-[clamp(2.75rem,1.4rem+5.6vw,6rem)] font-[650] leading-[1.04] tracking-[-0.045em]"
        >
          {d.title}
        </h2>
        <p data-reveal style={{ ["--d" as string]: 2 }} className="lead mb-4 max-w-[38rem]">
          {d.text}
        </p>
        <div data-reveal style={{ ["--d" as string]: 3 }} className="w-full">
          <ContactLinks d={d} />
        </div>
      </div>
    </section>
  );
}
