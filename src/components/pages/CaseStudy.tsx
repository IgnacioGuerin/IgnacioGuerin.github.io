import type { Lang, ProjectSlug } from "@/content/types";
import { getDict, homePath, projectPath } from "@/lib/site";
import { ProjectDemo, PROJECT_TINT } from "../sections/Projects";
import { ContactLinks } from "../ContactLinks";

export function CaseStudy({ lang, slug }: { lang: Lang; slug: ProjectSlug }) {
  const d = getDict(lang);
  const items = d.projects.items;
  const idx = items.findIndex((p) => p.slug === slug);
  const p = items[idx]!;
  const next = items[(idx + 1) % items.length]!;
  const L = d.projects.caseLabels;

  return (
    <article aria-labelledby="case-title">
      <header className={`relative border-b-2 border-ink pb-14 pt-28 md:pb-20 md:pt-36 ${PROJECT_TINT[slug]}`}>
        <div className="container-x">
          <a href={`${homePath(lang)}#proyectos`} className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-paper px-4 py-2 text-sm font-bold transition-colors hover:bg-ink hover:text-cream">
            <span aria-hidden>←</span> {L.back}
          </a>
          <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-end">
            <div>
              <span className="chip">{p.tag}</span>
              <h1 id="case-title" className="mt-5 text-[clamp(3.5rem,12vw,8.5rem)] font-extrabold leading-[0.88]">
                {p.name}
              </h1>
              <p className="mt-6 max-w-xl text-xl leading-snug md:text-2xl">{p.line}</p>
            </div>
            <dl className="grid grid-cols-2 gap-4 rounded-[1.5rem] border-2 border-ink bg-paper p-5 text-sm sm:p-6">
              <div className="col-span-2">
                <dt className="font-bold uppercase tracking-wider text-ink-mute">{L.client}</dt>
                <dd className="mt-1 text-lg font-semibold">{p.client}</dd>
              </div>
              <div>
                <dt className="font-bold uppercase tracking-wider text-ink-mute">{L.period}</dt>
                <dd className="mt-1 font-semibold">{p.period}</dd>
              </div>
              <div>
                <dt className="font-bold uppercase tracking-wider text-ink-mute">{d.projects.statusLabel}</dt>
                <dd className="mt-1 font-semibold">{p.status}</dd>
              </div>
            </dl>
          </div>
        </div>
      </header>

      <div className="container-x grid gap-14 py-16 md:py-24 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div className="space-y-14">
          <section aria-labelledby="c-problem">
            <h2 id="c-problem" className="text-4xl font-extrabold md:text-5xl">
              {L.problem}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft md:text-xl">{p.problem}</p>
          </section>
          <section aria-labelledby="c-solution">
            <h2 id="c-solution" className="text-4xl font-extrabold md:text-5xl">
              {L.solution}
            </h2>
            <ol className="mt-6 space-y-5">
              {p.solution.map((s, i) => (
                <li key={s} className="grid grid-cols-[2.5rem_1fr] gap-4">
                  <span aria-hidden className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink bg-paper font-display font-extrabold">
                    {i + 1}
                  </span>
                  <p className="pt-1.5 text-lg leading-relaxed">{s}</p>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <div className="space-y-8 lg:sticky lg:top-28 lg:self-start">
          <div className={`rounded-[1.75rem] border-2 border-ink p-4 sm:p-6 ${PROJECT_TINT[slug]}`}>
            <p className="mb-3 text-xs font-bold uppercase tracking-wider text-ink-soft">{d.projects.demo}</p>
            <div className="min-h-[19rem]">
              <ProjectDemo slug={slug} lang={lang} />
            </div>
          </div>
          <section aria-labelledby="c-results" className="card p-6 sm:p-8">
            <h2 id="c-results" className="text-3xl font-extrabold">
              {L.results}
            </h2>
            <ul className="mt-5 space-y-3">
              {p.results.map((r) => (
                <li key={r} className="flex items-start gap-3 text-lg font-semibold">
                  <span aria-hidden className="mt-1 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-blue text-[0.65rem] text-white">
                    ✓
                  </span>
                  {r}
                </li>
              ))}
            </ul>
            <h3 className="mt-8 font-sans text-sm font-bold uppercase tracking-wider text-ink-mute">{d.projects.stackLabel}</h3>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {p.stack.map((s) => (
                <li key={s} className="rounded-full bg-sand px-3 py-1 text-sm font-semibold text-ink-soft">
                  {s}
                </li>
              ))}
            </ul>
            {p.extraLink && (
              <a href={p.extraLink.href} target="_blank" rel="noopener noreferrer" className="btn btn-outline mt-8">
                {p.extraLink.label} <span aria-hidden>↗</span>
              </a>
            )}
          </section>
        </div>
      </div>

      <section className="on-dark bg-navy py-16 text-cream md:py-24" aria-labelledby="c-cta">
        <div className="container-x grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <h2 id="c-cta" className="text-[clamp(2.5rem,7vw,5rem)] font-extrabold">
              {L.cta}
            </h2>
            <p className="mt-4 max-w-md text-lg text-cream/85">{d.contact.text}</p>
          </div>
          <ContactLinks d={d.contact} />
        </div>
      </section>

      <a href={projectPath(lang, next.slug)} className={`group block border-t-2 border-ink ${PROJECT_TINT[next.slug]}`}>
        <div className="container-x flex items-center justify-between gap-6 py-12 md:py-16">
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-ink-soft">{L.next}</p>
            <p className="mt-2 font-display text-5xl font-extrabold tracking-tight md:text-7xl">{next.name}</p>
          </div>
          <span aria-hidden className="flex h-16 w-16 flex-none items-center justify-center rounded-full border-2 border-ink bg-paper text-2xl transition-transform duration-500 group-hover:translate-x-2 md:h-20 md:w-20">
            →
          </span>
        </div>
      </a>
    </article>
  );
}
