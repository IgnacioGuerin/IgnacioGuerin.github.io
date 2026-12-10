import type { Lang } from "@/content/types";
import { getDict } from "@/lib/site";

export function Faq({ lang }: { lang: Lang }) {
  const d = getDict(lang).faq;
  return (
    <section className="cv py-20 md:py-28" aria-labelledby="faq-title">
      <div className="container-x grid gap-10 lg:grid-cols-[0.9fr_1.4fr] lg:gap-16">
        <div data-reveal>
          <p className="kicker">{d.kicker}</p>
          <h2 id="faq-title" className="h-section mt-4">
            {d.title}
          </h2>
        </div>
        <div className="divide-y-2 divide-ink border-y-2 border-ink">
          {d.items.map((f, i) => (
            <details key={f.q} className="faq group" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-xl font-bold sm:text-2xl [&::-webkit-details-marker]:hidden">
                <span className="font-display tracking-tight">{f.q}</span>
                <span
                  aria-hidden
                  className="relative flex h-10 w-10 flex-none items-center justify-center rounded-full border-2 border-ink transition-colors duration-300 group-open:bg-ink group-open:text-cream"
                >
                  <span className="absolute h-0.5 w-4 bg-current" />
                  <span className="absolute h-4 w-0.5 bg-current transition-transform duration-300 group-open:rotate-90 group-open:scale-0" />
                </span>
              </summary>
              <div className="faq-body">
                <p className="max-w-2xl pb-6 text-lg leading-relaxed text-ink-soft">{f.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
