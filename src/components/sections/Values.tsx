import type { Lang, ValueId } from "@/content/types";
import { getDict } from "@/lib/site";

// Pictogramas propios de cada valor (vida ↔ trabajo).
const PICTO: Record<ValueId, React.ReactNode> = {
  burbuja: (
    <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden>
      <circle cx="18" cy="22" r="12" fill="none" stroke="#201f0f" strokeWidth="2.5" strokeDasharray="3 4" />
      <path d="M26 30l12 10" stroke="#201f0f" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="40" cy="12" r="5" fill="#ff4300" />
      <path d="M22 18c4-4 10-6 16-6" fill="none" stroke="#0466e8" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  ),
  constancia: (
    <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden>
      <path d="M4 40c8 0 8-12 16-12s8 12 16 12 8-20 8-20" fill="none" stroke="#201f0f" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M4 40H44" stroke="#201f0f" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M38 8v12M38 8l8 3-8 3" fill="#ff4300" stroke="#ff4300" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  ),
  equipo: (
    <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden>
      <circle cx="14" cy="16" r="6" fill="#0466e8" />
      <circle cx="34" cy="16" r="6" fill="#ff4300" />
      <path d="M4 40c0-8 5-13 10-13s10 5 10 13M24 40c0-8 5-13 10-13s10 5 10 13" fill="none" stroke="#201f0f" strokeWidth="2.5" />
      <path d="M20 22h8" stroke="#201f0f" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  ),
  medir: (
    <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden>
      <path d="M6 34a18 18 0 0 1 36 0" fill="none" stroke="#201f0f" strokeWidth="2.5" />
      <path d="M24 34l9-11" stroke="#ff4300" strokeWidth="3" strokeLinecap="round" />
      <circle cx="24" cy="34" r="3.5" fill="#201f0f" />
      <path d="M10 34h4M34 34h4M24 18v4" stroke="#201f0f" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  ),
};

const TINT: Record<ValueId, string> = { burbuja: "bg-sky", constancia: "bg-[#ffe3d6]", equipo: "bg-mint", medir: "bg-[#fff1c2]" };

export function Values({ lang }: { lang: Lang }) {
  const d = getDict(lang).values;
  return (
    <section className="cv py-20 md:py-28" aria-labelledby="values-title">
      <div className="container-x">
        <div className="max-w-3xl" data-reveal>
          <p className="kicker">{d.kicker}</p>
          <h2 id="values-title" className="h-section mt-4">
            {d.title}
          </h2>
        </div>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {d.items.map((v, i) => (
            <li key={v.id} data-reveal style={{ ["--d" as string]: i }} className="card group flex flex-col overflow-hidden">
              <div className={`flex items-center justify-between p-5 ${TINT[v.id]}`}>
                <div className="transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">{PICTO[v.id]}</div>
                <span className="font-display text-sm font-bold text-ink-soft">0{i + 1}</span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-2xl font-extrabold">{v.title}</h3>
                <dl className="mt-4 space-y-3 text-[0.975rem]">
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-[0.08em] text-ink-mute">{d.lifeLabel}</dt>
                    <dd className="mt-1 text-ink">{v.life}</dd>
                  </div>
                  <div className="border-t-2 border-dashed border-line pt-3">
                    <dt className="text-xs font-bold uppercase tracking-[0.08em] text-ink-mute">{d.workLabel}</dt>
                    <dd className="mt-1 text-ink-soft">{v.work}</dd>
                  </div>
                </dl>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
