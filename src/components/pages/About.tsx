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
      <section className="relative isolate overflow-hidden pb-16 pt-28 md:pb-24 md:pt-36" aria-labelledby="about-title">
        <div aria-hidden className="bg-grid absolute inset-0 -z-10" />
        <div aria-hidden className="glow-a drift absolute -right-40 -top-48 -z-10 h-[38rem] w-[38rem] rounded-full" />
        <div className="container-x grid items-center gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <div>
            <p className="kicker">{d.kicker}</p>
            <h1 id="about-title" className="mt-5 text-[clamp(2.5rem,7.5vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.045em]">
              {d.title}
            </h1>
            <div className="mt-7 max-w-2xl space-y-4">
              {d.intro.map((p, i) => (
                <p key={i} className={i === 0 ? "text-xl leading-relaxed text-ink md:text-[1.375rem]" : "lead"}>
                  {p}
                </p>
              ))}
            </div>
          </div>

          <div className="mx-auto w-full max-w-[22rem] lg:mr-0 lg:max-w-[25rem]">
            <div className="ring-brand rounded-[2rem] bg-paper p-1.5 shadow-[0_30px_80px_-30px_rgba(73,212,157,0.5)]">
              <div className="aspect-square overflow-hidden rounded-[1.6rem] bg-sand">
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
      <section id="trayectoria" className="border-t border-line bg-sand/40 py-20 md:py-28" aria-labelledby="path-title">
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
      <section className="cv border-t border-line py-20 md:py-28" aria-labelledby="skills-title">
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
                <span aria-hidden className="block h-1.5 w-10 rounded-full" style={{ background: ["#95f9e3", "#69ebd0", "#49d49d", "#558564"][i] }} />
                <h3 className="mt-5 text-xl font-semibold">{g.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {g.items.map((it) => (
                    <li key={it} className="chip !bg-sand">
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
