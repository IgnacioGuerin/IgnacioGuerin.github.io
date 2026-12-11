import type { Dict, Lang, Milestone } from "@/content/types";
import { projectPath } from "@/lib/site";
import { KIND_COLOR, KIND_SHAPE } from "./colors";

type T = Dict["about"]["timeline"];

/** Un hito de la línea de tiempo. Se renderiza en el servidor; el cliente solo agrega estados (is-on). */
export function MilestoneItem({ m, d, lang }: { m: Milestone; d: T; lang: Lang }) {
  const color = KIND_COLOR[m.kind];
  const here = m.special === "here";
  const kindLabel = m.kind === "presente" ? d.here : d.legend[m.kind];
  return (
    <li data-ms className="tl-item relative grid grid-cols-[2.5rem_1fr] gap-3 pb-5 sm:grid-cols-[4rem_1fr] sm:gap-5 md:pb-6">
      <div className="relative flex justify-center pt-6">
        <span
          data-marker
          className={`tl-dot relative z-10 block border-2 border-bg ${here ? "pulse h-5 w-5 rounded-full text-emerald" : `h-3.5 w-3.5 ${KIND_SHAPE[m.kind]}`}`}
          style={{ background: color, boxShadow: `0 0 0 4px color-mix(in srgb, ${color} 25%, transparent)` }}
        />
      </div>

      <article className={`tl-card card p-5 sm:p-6 ${here ? "ring-brand" : ""}`}>
        <div className="flex flex-wrap items-center gap-2 text-sm">
          {here ? (
            <span className="rounded-full bg-[linear-gradient(135deg,#95f9e3,#49d49d)] px-3 py-0.5 text-xs font-semibold uppercase tracking-wider text-[#10201a]">{d.here}</span>
          ) : (
            <>
              <span className="font-medium tabular-nums text-ink-mute">{m.date}</span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-2.5 py-0.5 text-xs font-medium text-ink-soft">
                <span className={`h-2 w-2 ${KIND_SHAPE[m.kind]}`} style={{ background: color }} aria-hidden />
                {kindLabel}
              </span>
            </>
          )}
        </div>
        <h3 className={`mt-3 font-semibold leading-snug ${here ? "text-2xl sm:text-[1.75rem]" : "text-xl sm:text-2xl"}`}>{m.title}</h3>
        <p className="mt-2 max-w-2xl leading-relaxed text-ink-soft">{m.text}</p>
        {m.link && (
          <a href={projectPath(lang, m.link)} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-accent-ink underline-offset-4 hover:underline">
            {d.seeProject} <span aria-hidden>→</span>
          </a>
        )}
      </article>
    </li>
  );
}
