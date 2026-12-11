import type { Lang } from "@/content/types";
import { getDict } from "@/lib/site";
import { Timeline } from "../story/Timeline";
import { MilestoneItem } from "../story/MilestoneItem";
import { Contact } from "../sections/Contact";
import { JsonLd } from "../JsonLd";

/** "Sobre mí": bio, recorrido profesional animado y herramientas. */
export function About({ lang }: { lang: Lang }) {
  const d = getDict(lang).about;
  const t = d.timeline;
  return (
    <>
      <JsonLd lang={lang} />

      {/* Bio */}
      <section className="pb-16 pt-28 md:pb-24 md:pt-40" aria-labelledby="about-title">
        <div className="container-x grid items-center gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <div>
            <p className="kicker">{d.kicker}</p>
            <h1 id="about-title" className="mt-5 text-[clamp(2.75rem,1.4rem+4.4vw,5rem)] font-[650] leading-[1.04] tracking-[-0.045em]">
              {d.title}
            </h1>
            <div className="mt-7 max-w-2xl space-y-4">
              {d.intro.map((p, i) => (
                <p key={i} className={i === 0 ? "text-xl leading-[1.45] tracking-[-0.015em] text-ink md:text-[1.375rem]" : "lead"}>
                  {p}
                </p>
              ))}
            </div>
          </div>

          <div className="mx-auto w-full max-w-[22rem] lg:mr-0 lg:max-w-[25rem]">
            <div className="rounded-[32px] border border-line bg-paper p-1.5">
              <div className="aspect-square overflow-hidden rounded-[26px] bg-sand">
                <picture>
                  <source type="image/avif" srcSet="/img/nacho-320.avif 320w, /img/nacho-400.avif 400w" sizes="(min-width: 1024px) 400px, 320px" />
                  <source type="image/webp" srcSet="/img/nacho-320.webp 320w, /img/nacho-400.webp 400w" sizes="(min-width: 1024px) 400px, 320px" />
                  <img src="/img/nacho-400.webp" alt={d.photoAlt} width={400} height={400} fetchPriority="high" decoding="async" className="h-full w-full object-cover" />
                </picture>
              </div>
            </div>
            <dl className="card mt-4 divide-y divide-line px-5">
              {d.facts.map((f) => (
                <div key={f.label} className="flex flex-col gap-0.5 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <dt className="whitespace-nowrap text-sm text-ink-mute">{f.label}</dt>
                  <dd className="font-medium sm:text-right">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Recorrido profesional */}
      <section id="trayectoria" className="border-t border-line bg-sand py-24 md:py-32" aria-labelledby="path-title">
        <div className="container-x">
          <div className="grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-end">
            <div data-reveal>
              <p className="kicker">{t.kicker}</p>
              <h2 id="path-title" className="h-section mt-4">
                {t.title}
              </h2>
            </div>
            <p data-reveal className="lead max-w-md md:justify-self-end">
              {t.intro}
            </p>
          </div>
          <Timeline d={{ yearLabel: t.yearLabel, legend: t.legend }} ms={t.milestones.map((m) => ({ year: m.year, special: m.special }))}>
            {t.milestones.map((m) => (
              <MilestoneItem key={m.id} m={m} d={t} lang={lang} />
            ))}
          </Timeline>
        </div>
      </section>

      {/* Herramientas */}
      <section className="cv border-t border-line py-24 md:py-32" aria-labelledby="skills-title">
        <div className="container-x">
          <div data-reveal>
            <p className="kicker">{d.skills.kicker}</p>
            <h2 id="skills-title" className="h-section mt-4">
              {d.skills.title}
            </h2>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {d.skills.groups.map((g, i) => (
              <div key={g.title} data-reveal style={{ ["--d" as string]: i }} className="card p-6">
                <span className="mono block text-sm text-ink-mute">0{i + 1}</span>
                <h3 className="mt-4 text-xl font-semibold tracking-[-0.02em]">{g.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {g.items.map((it) => (
                    <li key={it} className="chip">
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Contact lang={lang} />
    </>
  );
}
