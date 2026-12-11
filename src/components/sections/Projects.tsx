import type { Lang, ProjectSlug } from "@/content/types";
import { getDict, projectPath } from "@/lib/site";
import { MozartDemo } from "../projects/MozartDemo";
import { ArgosDemo } from "../projects/ArgosDemo";
import { ToolflipDemo } from "../projects/ToolflipDemo";
import { IronHorseDemo } from "../projects/IronHorseDemo";
import { LazyMount } from "../projects/LazyMount";

export const PROJECT_TINT: Record<ProjectSlug, string> = {
  mozart: "bg-sky",
  argos: "bg-mint",
  toolflip: "bg-sun",
  "iron-horse": "bg-sand",
};

export function ProjectDemo({ slug, lang }: { slug: ProjectSlug; lang: Lang }) {
  const demos = getDict(lang).projects.demos;
  switch (slug) {
    case "mozart":
      return <MozartDemo d={demos.mozart} lang={lang} />;
    case "argos":
      return <ArgosDemo d={demos.argos} />;
    case "toolflip":
      return <ToolflipDemo d={demos.toolflip} lang={lang} />;
    case "iron-horse":
      return <IronHorseDemo d={demos.ironhorse} />;
  }
}

export function Projects({ lang }: { lang: Lang }) {
  const d = getDict(lang).projects;
  return (
    <section id="proyectos" className="cv py-20 md:py-28" aria-labelledby="projects-title">
      <div className="container-x">
        <div className="grid gap-6 md:grid-cols-[1.3fr_1fr] md:items-end">
          <div data-reveal>
            <p className="kicker">{d.kicker}</p>
            <h2 id="projects-title" className="h-section mt-4">
              {d.title}
            </h2>
          </div>
          <p data-reveal className="lead max-w-md md:justify-self-end">
            {d.intro}
          </p>
        </div>

        <div className="mt-14 space-y-8 md:space-y-10">
          {d.items.map((p, i) => (
            <article
              key={p.slug}
              id={`proyecto-${p.slug}`}
              data-reveal
              className="card grid scroll-mt-24 overflow-hidden lg:grid-cols-2"
              aria-labelledby={`p-${p.slug}`}
            >
              <div className={`flex flex-col p-6 sm:p-8 lg:p-10 ${i % 2 ? "lg:order-2" : ""}`}>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-semibold text-accent-ink">0{i + 1}</span>
                  <span className="chip !bg-sand">{p.tag}</span>
                </div>
                <h3 id={`p-${p.slug}`} className="mt-4 text-5xl font-semibold sm:text-[3.5rem]">
                  {p.name}
                </h3>
                <p className="mt-4 text-xl leading-snug text-ink-soft">{p.line}</p>
                <p className="mt-3 text-sm font-medium text-ink-mute">
                  {d.statusLabel}: <span className="text-ink">{p.status}</span> · {p.period}
                </p>
                <ul className="mt-6 space-y-2.5">
                  {p.results.map((r) => (
                    <li key={r} className="flex items-start gap-3 text-[1.025rem] font-medium">
                      <span aria-hidden className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-[linear-gradient(135deg,#95f9e3,#49d49d)] text-[0.65rem] font-bold text-[#10201a]">
                        ✓
                      </span>
                      {r}
                    </li>
                  ))}
                </ul>
                <ul className="mt-6 flex flex-wrap gap-1.5" aria-label={d.stackLabel}>
                  {p.stack.map((s) => (
                    <li key={s} className="rounded-full border border-line px-2.5 py-1 text-xs font-medium text-ink-soft">
                      {s}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3 pt-2 lg:mt-auto">
                  <a href={projectPath(lang, p.slug)} className="btn btn-outline">
                    {d.more} <span aria-hidden>→</span>
                    <span className="sr-only">: {p.name}</span>
                  </a>
                </div>
              </div>
              <div className={`relative m-2 rounded-[1.15rem] p-4 sm:p-6 ${PROJECT_TINT[p.slug]} ${i % 2 ? "lg:order-1" : ""}`}>
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-ink-soft">{d.demo}</p>
                <div className="min-h-[19rem]">
                  <LazyMount>
                    <ProjectDemo slug={p.slug} lang={lang} />
                  </LazyMount>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
