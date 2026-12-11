import type { Lang } from "@/content/types";
import { getDict } from "@/lib/site";

const ACCENT = ["#95f9e3", "#69ebd0", "#49d49d", "#558564"];

export function Process({ lang }: { lang: Lang }) {
  const d = getDict(lang).process;
  return (
    <section className="cv border-y border-line bg-sand/40 py-20 md:py-28" aria-labelledby="process-title">
      <div className="container-x">
        <div className="max-w-3xl" data-reveal>
          <p className="kicker">{d.kicker}</p>
          <h2 id="process-title" className="h-section mt-4">
            {d.title}
          </h2>
          <p className="lead mt-6 max-w-xl">{d.intro}</p>
        </div>
        <ol className="relative mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {d.items.map((s, i) => (
            <li key={s.title} data-reveal style={{ ["--d" as string]: i }} className="card group relative overflow-hidden p-6 sm:p-7">
              <span
                aria-hidden
                className="absolute right-5 top-3 text-[5rem] font-semibold leading-none text-ink opacity-[0.07] transition-transform duration-700 group-hover:-translate-y-2"
              >
                {i + 1}
              </span>
              <span aria-hidden className="block h-1.5 w-12 rounded-full" style={{ background: ACCENT[i] }} />
              <h3 className="relative mt-8 text-2xl font-semibold">{s.title}</h3>
              <p className="relative mt-3 text-[1.025rem] leading-relaxed text-ink-soft">{s.text}</p>
              {i < d.items.length - 1 && (
                <span aria-hidden className="absolute bottom-6 right-6 hidden text-xl text-ink-mute lg:block">
                  →
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
