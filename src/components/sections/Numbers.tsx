import type { Lang } from "@/content/types";
import { getDict } from "@/lib/site";
import { Counter } from "./Counter";

export function Numbers({ lang }: { lang: Lang }) {
  const d = getDict(lang).numbers;
  const locale = lang === "es" ? "es-AR" : "en-US";
  return (
    <section className="on-dark bg-blue py-20 text-white md:py-28" aria-labelledby="numbers-title">
      <div className="container-x">
        <div className="grid gap-6 md:grid-cols-[1.3fr_1fr] md:items-end">
          <div data-reveal>
            <p className="kicker !text-white/85">{d.kicker}</p>
            <h2 id="numbers-title" className="h-section mt-4">
              {d.title}
            </h2>
          </div>
          <p data-reveal className="max-w-sm text-lg text-white/90 md:justify-self-end">
            {d.note}
          </p>
        </div>
        <dl className="mt-14 grid gap-px overflow-hidden rounded-[1.75rem] border-2 border-white/30 bg-white/30 sm:grid-cols-2 lg:grid-cols-3">
          {d.items.map((n, i) => (
            <div key={n.label} data-reveal style={{ ["--d" as string]: i % 3 }} className="flex flex-col justify-between gap-6 bg-blue p-6 sm:p-8">
              <dt className="order-2 max-w-[18rem] text-base font-medium leading-snug text-white/90">{n.label}</dt>
              <dd className="order-1 flex items-start font-display text-[clamp(3.5rem,9vw,6rem)] font-extrabold leading-none tracking-tight">
                {n.prefix && <sup className="mr-1 mt-2 text-[0.4em] font-extrabold text-[#ffd166]">{n.prefix}</sup>}
                <Counter value={n.value} locale={locale} />
                {n.suffix && <sup className="ml-1 mt-2 text-[0.4em] font-extrabold text-[#ffd166]">{n.suffix}</sup>}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
