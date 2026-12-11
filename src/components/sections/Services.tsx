import type { Lang } from "@/content/types";
import { getDict } from "@/lib/site";
import { ServiceCard } from "./ServiceCard";

export function Services({ lang }: { lang: Lang }) {
  const d = getDict(lang).services;
  return (
    <section id="servicios" className="cv border-y border-line bg-sand/40 py-20 md:py-28" aria-labelledby="services-title">
      <div className="container-x">
        <div className="max-w-3xl" data-reveal>
          <p className="kicker">{d.kicker}</p>
          <h2 id="services-title" className="h-section mt-4">
            {d.title}
          </h2>
          <p className="lead mt-6 max-w-2xl">{d.intro}</p>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {d.items.map((item, i) => (
            <ServiceCard key={item.id} item={item} index={i} labels={d} />
          ))}
        </div>
      </div>
    </section>
  );
}
