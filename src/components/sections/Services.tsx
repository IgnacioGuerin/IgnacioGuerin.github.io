import type { Lang } from "@/content/types";
import { getDict, projectPath } from "@/lib/site";
import { ServiceCard } from "./ServiceCard";

export function Services({ lang }: { lang: Lang }) {
  const d = getDict(lang).services;
  return (
    <section id="servicios" className="cv border-y border-line bg-sand py-24 md:py-32" aria-labelledby="services-title">
      <div className="container-x">
        <div className="max-w-3xl" data-reveal>
          <p className="kicker">{d.kicker}</p>
          <h2 id="services-title" className="h-section mt-4">
            {d.title}
          </h2>
          <p className="lead mt-6 max-w-2xl">{d.intro}</p>
        </div>
        <div className="mt-14 flex flex-col gap-4">
          {d.items.map((item, i) => (
            <ServiceCard
              key={item.id}
              item={item}
              index={i}
              labels={d.labels}
              caseHref={item.example.project ? projectPath(lang, item.example.project) : undefined}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
