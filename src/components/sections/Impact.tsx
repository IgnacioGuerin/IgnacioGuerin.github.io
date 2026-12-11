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
    <section id="impacto" className="cv border-y border-line bg-sand py-24 md:py-32" aria-labelledby="impact-title">
      <div className="container-x">
        <div className="grid gap-6 md:grid-cols-[1.3fr_1fr] md:items-end">
          <div data-reveal>
            <p className="kicker">{d.kicker}</p>
            <h2 id="impact-title" className="h-section mt-4">
              {d.title}
            </h2>
          </div>
          <p data-reveal className="lead max-w-sm md:justify-self-end">
            {d.intro}
          </p>
        </div>

        <dl className="mt-14 grid gap-px overflow-hidden rounded-[22px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {d.items.map((n, i) => (
            <div key={n.label} data-reveal style={{ ["--d" as string]: i }} className="flex flex-col gap-4 bg-paper p-6 sm:p-7">
              <dt className="order-2 text-[0.975rem] leading-snug text-ink-soft">
                {n.label}
                <span className="mono mt-2 block text-xs text-ink-mute">{n.project}</span>
              </dt>
              <dd className="order-1 flex items-start text-[clamp(3rem,7vw,4.25rem)] font-[650] leading-none tracking-[-0.045em] tabular-nums">
                {n.prefix && <span className="mr-1 mt-[0.12em] text-[0.45em] text-ink-mute">{n.prefix}</span>}
                <Counter value={n.value} locale={locale} />
                {n.suffix && <span className="ml-1 mt-[0.12em] text-[0.45em] text-ink-mute">{n.suffix}</span>}
              </dd>
            </div>
          ))}
        </dl>

        {/* Horas hombre */}
        <div data-reveal className="bars card mt-8 p-6 sm:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-14">
            <div>
              <h3 className="text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">{h.title}</h3>
              <p className="mt-3 text-ink-soft">{h.intro}</p>
              <p className="mt-8 text-[clamp(2.75rem,6vw,3.75rem)] font-[650] leading-none tracking-[-0.045em] tabular-nums">
                {h.totalValue}
              </p>
              <p className="mt-3 max-w-xs text-ink-soft">{h.totalLabel}</p>
            </div>

            <div className="space-y-8">
              <div className="flex flex-wrap gap-4 text-sm text-ink-soft" aria-hidden>
                <span className="inline-flex items-center gap-2">
                  <span className="h-2.5 w-5 rounded-full bg-alba-3" />
                  {h.manualLabel}
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-2.5 w-5 rounded-full bg-alba-5" />
                  {h.autoLabel}
                </span>
              </div>
              {h.rows.map((r, i) => (
                <div key={r.project}>
                  <p className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <span className="text-lg font-semibold">
                      {r.project} · <span className="font-normal text-ink-soft">{r.task}</span>
                    </span>
                    <span className="mono text-xs text-ink-mute">{r.period}</span>
                  </p>
                  <div className="mt-3 space-y-3 text-sm">
                    <div>
                      <p className="flex justify-between gap-4">
                        <span className="text-ink-soft">{h.manualLabel}</span>
                        <span className="mono text-right font-medium">{r.manualText}</span>
                      </p>
                      <div className="relative mt-1.5 h-3 rounded-full bg-sand">
                        {r.manualMax > r.manualMin && (
                          <div
                            className="bar-fill absolute inset-y-0 left-0 rounded-full bg-alba-4"
                            style={{ width: `${(r.manualMax / max) * 100}%`, transitionDelay: `${i * 150}ms` }}
                          />
                        )}
                        <div
                          className="bar-fill absolute inset-y-0 left-0 rounded-full bg-alba-3"
                          style={{ width: `${(r.manualMin / max) * 100}%`, transitionDelay: `${i * 150}ms` }}
                        />
                      </div>
                    </div>
                    <div>
                      <p className="flex justify-between gap-4">
                        <span className="flex-none text-ink-soft">{h.autoLabel}</span>
                        <span className="text-right font-medium text-ink">{r.autoText}</span>
                      </p>
                      <div className="relative mt-1.5 h-3 rounded-full bg-sand">
                        <div className="bar-fill absolute inset-y-0 left-0 w-3 rounded-full bg-alba-5" style={{ transitionDelay: `${300 + i * 150}ms` }} />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              <p className="border-t border-line pt-5 text-sm leading-relaxed text-ink-mute">{h.note}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
