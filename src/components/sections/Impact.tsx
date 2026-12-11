import type { Lang } from "@/content/types";
import { getDict } from "@/lib/site";
import { Counter } from "./Counter";

/** Impacto: métricas de proyectos propios + comparación de horas hombre (a mano vs. automatizado). */
export function Impact({ lang }: { lang: Lang }) {
  const d = getDict(lang).impact;
  const h = d.hours;
  const locale = lang === "es" ? "es-AR" : "en-US";
  const max = Math.max(...h.rows.map((r) => r.manualMax));

  return (
    <section id="impacto" className="cv on-dark relative isolate overflow-hidden bg-navy-deep py-20 text-cream md:py-28" aria-labelledby="impact-title">
      <div aria-hidden className="glow-dark absolute -right-32 -top-40 -z-10 h-[34rem] w-[34rem] rounded-full" />
      <div aria-hidden className="glow-dark absolute -bottom-48 -left-40 -z-10 h-[30rem] w-[30rem] rounded-full opacity-70" />

      <div className="container-x">
        <div className="grid gap-6 md:grid-cols-[1.3fr_1fr] md:items-end">
          <div data-reveal>
            <p className="kicker">{d.kicker}</p>
            <h2 id="impact-title" className="h-section mt-4">
              {d.title}
            </h2>
          </div>
          <p data-reveal className="max-w-sm text-lg leading-relaxed text-cream/80 md:justify-self-end">
            {d.intro}
          </p>
        </div>

        <dl className="mt-14 grid gap-px overflow-hidden rounded-[1.5rem] border border-cream/10 bg-cream/10 sm:grid-cols-2 lg:grid-cols-4">
          {d.items.map((n, i) => (
            <div key={n.label} data-reveal style={{ ["--d" as string]: i }} className="flex flex-col gap-4 bg-navy-deep p-6 sm:p-7">
              <dt className="order-2 text-[0.975rem] leading-snug text-cream/80">
                {n.label}
                <span className="mt-2 block text-xs font-semibold uppercase tracking-wider text-aquamarine/90">{n.project}</span>
              </dt>
              <dd className="order-1 flex items-start text-[clamp(3rem,7vw,4.25rem)] font-semibold leading-none tracking-[-0.04em]">
                {n.prefix && <span className="mr-1 mt-[0.12em] text-[0.45em] text-aquamarine">{n.prefix}</span>}
                <span className="text-gradient-dark">
                  <Counter value={n.value} locale={locale} />
                </span>
                {n.suffix && <span className="ml-1 mt-[0.12em] text-[0.45em] text-aquamarine">{n.suffix}</span>}
              </dd>
            </div>
          ))}
        </dl>

        {/* Horas hombre */}
        <div data-reveal className="bars mt-8 rounded-[1.5rem] border border-cream/10 bg-cream/[0.03] p-6 sm:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-14">
            <div>
              <h3 className="text-2xl font-semibold sm:text-3xl">{h.title}</h3>
              <p className="mt-3 text-cream/80">{h.intro}</p>
              <p className="mt-8 text-[clamp(2.75rem,6vw,3.75rem)] font-semibold leading-none tracking-[-0.04em]">
                <span className="text-gradient-dark">{h.totalValue}</span>
              </p>
              <p className="mt-3 max-w-xs text-cream/80">{h.totalLabel}</p>
            </div>

            <div className="space-y-8">
              <div className="flex flex-wrap gap-4 text-sm text-cream/80" aria-hidden>
                <span className="inline-flex items-center gap-2">
                  <span className="h-2.5 w-5 rounded-full bg-[#f3a58c]" />
                  {h.manualLabel}
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-2.5 w-5 rounded-full bg-[linear-gradient(90deg,#95f9e3,#49d49d)]" />
                  {h.autoLabel}
                </span>
              </div>
              {h.rows.map((r, i) => (
                <div key={r.project}>
                  <p className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <span className="text-lg font-semibold">
                      {r.project} · <span className="font-normal text-cream/80">{r.task}</span>
                    </span>
                    <span className="text-sm text-cream/70">{r.period}</span>
                  </p>
                  <div className="mt-3 space-y-3 text-sm">
                    <div>
                      <p className="flex justify-between gap-4">
                        <span className="text-cream/80">{h.manualLabel}</span>
                        <span className="text-right font-semibold">{r.manualText}</span>
                      </p>
                      <div className="relative mt-1.5 h-3 rounded-full bg-cream/[0.07]">
                        {r.manualMax > r.manualMin && (
                          <div
                            className="bar-fill absolute inset-y-0 left-0 rounded-full bg-[#f3a58c]/35"
                            style={{ width: `${(r.manualMax / max) * 100}%`, transitionDelay: `${i * 150}ms` }}
                          />
                        )}
                        <div
                          className="bar-fill absolute inset-y-0 left-0 rounded-full bg-[#f3a58c]"
                          style={{ width: `${(r.manualMin / max) * 100}%`, transitionDelay: `${i * 150}ms` }}
                        />
                      </div>
                    </div>
                    <div>
                      <p className="flex justify-between gap-4">
                        <span className="flex-none text-cream/80">{h.autoLabel}</span>
                        <span className="text-right font-semibold text-aquamarine">{r.autoText}</span>
                      </p>
                      <div className="relative mt-1.5 h-3 rounded-full bg-cream/[0.07]">
                        <div className="bar-fill absolute inset-y-0 left-0 w-3 rounded-full bg-[linear-gradient(90deg,#95f9e3,#49d49d)]" style={{ transitionDelay: `${300 + i * 150}ms` }} />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              <p className="border-t border-cream/10 pt-5 text-sm leading-relaxed text-cream/70">{h.note}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
