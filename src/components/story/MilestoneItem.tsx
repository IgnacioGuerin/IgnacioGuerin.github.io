import type { Dict, Milestone } from "@/content/types";
import { KIND_COLOR } from "./colors";
import { TspMap, Elevation } from "./Illustrations";

/** Un hito de la línea de tiempo. Se renderiza en el servidor; el cliente solo agrega estados (is-on). */
export function MilestoneItem({ m, i, d }: { m: Milestone; i: number; d: Dict["story"] }) {
  const color = KIND_COLOR[m.kind];
  const here = m.special === "here";
  const goals = m.special === "goals";
  const kindLabel = m.kind in d.legend ? d.legend[m.kind as keyof Dict["story"]["legend"]] : here ? d.here : d.next;
  return (
    <li data-ms className={`tl-item relative grid grid-cols-[3.25rem_1fr] gap-3 pb-8 sm:grid-cols-[5.5rem_1fr] sm:gap-4 md:pb-10 ${here ? "pt-4" : ""}`}>
      <div className="relative flex justify-center">
        <span
          data-marker
          className={`tl-dot relative z-10 flex h-11 w-11 flex-col items-center justify-center rounded-full border-[3px] font-display font-extrabold leading-none ${
            here ? "pulse h-14 w-14 text-orange" : ""
          } ${goals ? "border-dashed" : ""}`}
          style={{ ["--c" as string]: color }}
        >
          {here ? (
            <span aria-hidden className="relative z-10 flex h-full w-full items-center justify-center rounded-full bg-orange text-lg text-navy-deep">▶</span>
          ) : (
            <>
              <span className="text-[0.55rem] tracking-wider opacity-70">KM</span>
              <span className="text-[0.95rem]">{i}</span>
            </>
          )}
        </span>
      </div>

      <article
        className={`tl-card rounded-[1.5rem] border-2 p-5 sm:p-6 ${here ? "border-orange bg-orange/10" : "border-cream/15 bg-cream/[0.04]"} ${goals ? "border-dashed" : ""}`}
        style={{ ["--c" as string]: color }}
      >
        <div className="flex flex-wrap items-center gap-2 text-sm">
          {here ? (
            <span className="rounded-full bg-orange-ink px-3 py-1 font-bold uppercase tracking-wider text-white">{d.here}</span>
          ) : null}
          {m.date ? <span className="font-semibold tabular-nums text-cream/85">{m.date}</span> : null}
          {!here && <span className="inline-flex items-center gap-1.5 rounded-full border border-cream/20 px-2.5 py-0.5 text-xs font-semibold text-cream/85">
            <span className="h-2 w-2 rounded-full" style={{ background: color }} aria-hidden />
            {kindLabel}
          </span>}
          {m.km ? (
            <span className="rounded-full bg-[#ff9bb0] px-2.5 py-0.5 text-xs font-extrabold text-navy-deep">+{m.km} km</span>
          ) : null}
        </div>
        <h3 className={`mt-3 font-extrabold leading-[1.05] ${here ? "text-3xl sm:text-4xl" : "text-2xl sm:text-[1.75rem]"}`}>{m.title}</h3>
        <p className="mt-2 max-w-2xl text-[1.025rem] leading-relaxed text-cream/85">{m.text}</p>
        {m.special === "tsp" && <TspMap d={d.tsp} />}
        {goals && <Elevation aria={d.elevationAria} />}
        {m.link && (
          <a href={`#proyecto-${m.link}`} className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-[#ffb199] underline-offset-4 hover:underline">
            {d.seeProject} ↓
          </a>
        )}
      </article>
    </li>
  );
}
