import type { Lang } from "@/content/types";
import { getDict } from "@/lib/site";

// Ilustraciones propias de cada paso (64×64). Las animaciones son CSS y se frenan con prefers-reduced-motion.
const ICONS = [
  // Captura: datos que caen en una bandeja
  <svg key="0" viewBox="0 0 64 64" className="h-full w-full" aria-hidden>
    <path d="M10 38h12l4 8h12l4-8h12v14a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4z" fill="var(--surface)" stroke="var(--fg)" strokeWidth="2.5" strokeLinejoin="round" />
    <circle cx="24" cy="10" r="4" fill="#69ebd0" className="st-drop" />
    <rect x="29" y="6" width="8" height="8" rx="2" fill="#49d49d" className="st-drop" style={{ animationDelay: "-0.6s" }} />
    <circle cx="42" cy="10" r="4" fill="#2f9d6c" className="st-drop" style={{ animationDelay: "-1.2s" }} />
  </svg>,
  // Ordena: filas que se alinean
  <svg key="1" viewBox="0 0 64 64" className="h-full w-full" aria-hidden>
    <rect x="8" y="10" width="48" height="44" rx="6" fill="var(--surface)" stroke="var(--fg)" strokeWidth="2.5" />
    <rect x="16" y="20" width="32" height="5" rx="2.5" fill="#49d49d" className="st-sort" />
    <rect x="16" y="30" width="24" height="5" rx="2.5" fill="var(--fg-soft)" className="st-sort" style={{ animationDelay: "-0.4s" }} />
    <rect x="16" y="40" width="28" height="5" rx="2.5" fill="#69ebd0" className="st-sort" style={{ animationDelay: "-0.8s" }} />
  </svg>,
  // Automatiza: engranaje que gira
  <svg key="2" viewBox="0 0 64 64" className="h-full w-full" aria-hidden>
    <g className="st-spin" style={{ transformOrigin: "32px 32px" }}>
      <path
        d="M32 12l4 1 1 6 5 2 5-3 3 3-3 5 2 5 6 1 1 4-1 4-6 1-2 5 3 5-3 3-5-3-5 2-1 6-4 1-4-1-1-6-5-2-5 3-3-3 3-5-2-5-6-1-1-4 1-4 6-1 2-5-3-5 3-3 5 3 5-2 1-6z"
        fill="var(--surface)"
        stroke="var(--fg)"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="32" r="7" fill="#49d49d" />
    </g>
  </svg>,
  // Mide: barras que crecen
  <svg key="3" viewBox="0 0 64 64" className="h-full w-full" aria-hidden>
    <path d="M8 54h48" stroke="var(--fg)" strokeWidth="2.5" strokeLinecap="round" />
    {[
      [12, 22, "#49d49d", "0s"],
      [26, 32, "var(--fg-soft)", "-0.5s"],
      [40, 42, "#69ebd0", "-1s"],
    ].map(([x, h, c, dl]) => (
      <rect key={x as number} x={x as number} y={54 - (h as number)} width="10" height={h as number} rx="2" fill={c as string} className="st-grow" style={{ animationDelay: dl as string }} />
    ))}
  </svg>,
  // Decide: check dentro de un objetivo
  <svg key="4" viewBox="0 0 64 64" className="h-full w-full" aria-hidden>
    <circle cx="32" cy="32" r="22" fill="var(--surface)" stroke="var(--fg)" strokeWidth="2.5" />
    <circle cx="32" cy="32" r="13" fill="none" stroke="#49d49d" strokeWidth="2.5" className="st-ping" />
    <path d="M24 32l6 6 11-12" fill="none" stroke="#2f9d6c" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="st-check" />
  </svg>,
];

const TINTS = ["bg-sky", "bg-mint", "bg-sand", "bg-sky", "bg-mint"];

export function Steps({ lang }: { lang: Lang }) {
  const d = getDict(lang).steps;
  return (
    <section className="cv py-20 md:py-28" aria-labelledby="steps-title">
      <div className="container-x">
        <div className="grid gap-6 md:grid-cols-[1fr_1fr] md:items-end">
          <div data-reveal>
            <p className="kicker">{d.kicker}</p>
            <h2 id="steps-title" className="h-section mt-4">
              {d.title}
            </h2>
          </div>
          <p data-reveal className="lead max-w-md md:justify-self-end">
            {d.intro}
          </p>
        </div>

        <ol className="relative mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
          {/* Línea que une los pasos */}
          <svg aria-hidden className="absolute left-0 top-[4.75rem] hidden h-2 w-full lg:block" preserveAspectRatio="none" viewBox="0 0 100 2">
            <path d="M2 1H98" stroke="var(--line-strong)" strokeWidth="0.25" className="flow-dash" vectorEffect="non-scaling-stroke" style={{ strokeWidth: 2 }} />
          </svg>
          {d.items.map((s, i) => (
            <li
              key={s.title}
              data-reveal
              style={{ ["--d" as string]: i }}
              className={`card group relative flex flex-col p-5 transition-transform duration-500 hover:-translate-y-1.5 ${i === 4 ? "sm:col-span-2 lg:col-span-1" : ""}`}
            >
              <div className={`flex h-28 items-center justify-center rounded-2xl ${TINTS[i]}`}>
                <div className="h-16 w-16 transition-transform duration-500 group-hover:scale-110">{ICONS[i]}</div>
              </div>
              <p className="mt-5 text-sm font-semibold text-accent-ink">0{i + 1}</p>
              <h3 className="mt-1 text-2xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-[0.975rem] leading-relaxed text-ink-soft">{s.text}</p>
              {i < 4 && (
                <span aria-hidden className="absolute -right-4 top-[4.1rem] z-10 hidden h-8 w-8 items-center justify-center rounded-full border border-line bg-paper text-sm text-accent-ink shadow-sm lg:flex">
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
