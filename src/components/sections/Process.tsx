import type { Lang } from "@/content/types";
import { getDict } from "@/lib/site";

const ACCENT = ["#ff4300", "#0466e8", "#12a150", "#7a5af8"];

export function Process({ lang }: { lang: Lang }) {
  const d = getDict(lang).process;
  return (
    <section className="cv bg-sand/60 py-20 md:py-28" aria-labelledby="process-title">
      <div className="container-x">
        <div className="max-w-3xl" data-reveal>
          <p className="kicker">{d.kicker}</p>
          <h2 id="process-title" className="h-section mt-4">
            {d.title}
          </h2>
          <p className="mt-6 max-w-xl text-lg text-ink-soft">{d.intro}</p>
        </div>
        <ol className="relative mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {d.items.map((s, i) => (
            <li key={s.title} data-reveal style={{ ["--d" as string]: i }} className="card group relative overflow-hidden p-6 sm:p-7">
              <span
                aria-hidden
                className="absolute right-5 top-3 font-display text-[5.5rem] font-extrabold leading-none opacity-15 transition-transform duration-700 group-hover:-translate-y-2"
                style={{ color: ACCENT[i] }}
              >
                {i + 1}
              </span>
              <span aria-hidden className="block h-3 w-12 rounded-full" style={{ background: ACCENT[i] }} />
              <h3 className="relative mt-8 text-3xl font-extrabold">{s.title}</h3>
              <p className="relative mt-3 text-[1.025rem] leading-relaxed text-ink-soft">{s.text}</p>
              {i < d.items.length - 1 && (
                <span aria-hidden className="absolute bottom-6 right-6 hidden text-2xl font-black text-ink-mute lg:block">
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
