import type { Lang } from "@/content/types";
import { getDict } from "@/lib/site";
import { Timeline } from "./Timeline";
import { MilestoneItem } from "./MilestoneItem";

export function Story({ lang }: { lang: Lang }) {
  const d = getDict(lang).story;
  return (
    <section id="historia" className="cv cv-story on-dark relative overflow-x-clip bg-navy py-20 text-cream md:py-28" aria-labelledby="story-title">
      {/* Textura de pista: líneas de carril muy suaves */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent_0,transparent_119px,rgba(246,242,233,0.035)_119px,rgba(246,242,233,0.035)_120px)]" />
      <div className="container-x relative">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div data-reveal>
            <p className="kicker">{d.kicker}</p>
            <h2 id="story-title" className="h-section mt-4">
              {d.title}
            </h2>
          </div>
          <p data-reveal className="max-w-lg text-lg leading-relaxed text-cream/85">
            {d.intro}
          </p>
        </div>
        <Timeline
          d={{ yearLabel: d.yearLabel, kmLabel: d.kmLabel, kmHint: d.kmHint, legend: d.legend }}
          ms={d.milestones.map((m) => ({ year: m.year, km: m.km, special: m.special }))}
        >
          {d.milestones.map((m, i) => (
            <MilestoneItem key={m.id} m={m} i={i} d={d} />
          ))}
        </Timeline>
      </div>
    </section>
  );
}
