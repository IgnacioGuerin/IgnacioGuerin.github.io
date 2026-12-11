import type { Lang } from "@/content/types";
import { getDict } from "@/lib/site";

export function Process({ lang }: { lang: Lang }) {
  const d = getDict(lang).process;
  return (
    <section className="cv py-24 md:py-32" aria-labelledby="process-title">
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
            <li key={s.title} data-reveal style={{ ["--d" as string]: i }} className="card relative p-6 sm:p-7">
              <span className="mono block text-sm text-ink-mute">0{i + 1}</span>
              <h3 className="relative mt-6 text-2xl font-semibold tracking-[-0.02em]">{s.title}</h3>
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
