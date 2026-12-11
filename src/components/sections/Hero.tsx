import type { Lang } from "@/content/types";
import { getDict } from "@/lib/site";

// Herramientas que flotan alrededor de la foto, unidas por un circuito.
// x/y en % del contenedor; c = punto de color (paleta de marca).
const TOOLS = [
  { name: "n8n", x: -4, y: 12, c: "#49d49d", fd: "0s" },
  { name: "BigQuery", x: 66, y: 2, c: "#69ebd0", fd: "-1.2s" },
  { name: "GA4", x: -5, y: 50, c: "#95f9e3", fd: "-2.4s" },
  { name: "Next.js", x: 76, y: 40, c: "#558564", fd: "-0.6s" },
  { name: "LLMs", x: 0, y: 84, c: "#69ebd0", fd: "-3s" },
  { name: "Power BI", x: 64, y: 82, c: "#49d49d", fd: "-1.8s" },
];

// Circuito alrededor de la foto (viewBox 400×480).
const PIPE = "M40 92 C 120 20, 260 10, 330 40 S 400 170, 352 222 S 300 340, 340 412 S 160 470, 60 430 S 0 300, 24 254 S 0 150, 40 92 Z";

export function Hero({ lang }: { lang: Lang }) {
  const d = getDict(lang).hero;
  return (
    <section className="relative isolate overflow-hidden pt-28 md:pt-36" aria-labelledby="hero-title">
      {/* Fondo: grilla suave y dos brillos de la paleta */}
      <div aria-hidden className="bg-grid absolute inset-0 -z-10" />
      <div aria-hidden className="glow-a drift absolute -left-48 -top-56 -z-10 h-[42rem] w-[42rem] rounded-full" />
      <div aria-hidden className="glow-b drift absolute -right-40 top-24 -z-10 h-[36rem] w-[36rem] rounded-full" style={{ animationDelay: "-7s" }} />

      <div className="container-x grid items-center gap-12 pb-20 md:pb-28 lg:grid-cols-[1.2fr_1fr] lg:gap-8">
        <div className="relative z-10">
          <p className="inline-flex items-center gap-2.5 rounded-full border border-line bg-paper/80 px-4 py-2 text-sm font-medium text-ink-soft backdrop-blur">
            <span className="pulse relative inline-block h-2 w-2 rounded-full bg-emerald text-emerald" aria-hidden />
            <span className="text-ink">{d.badge}</span>
            <span className="hidden text-ink-mute sm:inline" aria-hidden>
              ·
            </span>
            <span className="hidden sm:inline">{d.eyebrow}</span>
          </p>

          <h1 id="hero-title" className="mt-7 text-[clamp(2.75rem,9vw,4.25rem)] font-semibold leading-[1.0] tracking-[-0.045em] sm:text-[clamp(3.25rem,7.5vw,5.25rem)]">
            <span className="block">{d.titleA}</span>
            <span className="text-gradient block pb-[0.08em]">{d.titleB}</span>
          </h1>

          <p className="lead mt-6 max-w-xl">{d.subtitle}</p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#contacto" className="btn btn-primary">
              {d.primary}
              <span aria-hidden>→</span>
            </a>
            <a href="#proyectos" className="btn btn-outline">
              {d.secondary}
            </a>
          </div>
        </div>

        {/* Foto + circuito de herramientas */}
        <div className="relative mx-auto w-full max-w-[21rem] sm:max-w-[25rem] lg:max-w-[28rem]">
          <div className="relative aspect-[5/6]">
            <svg aria-hidden className="absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 400 480" fill="none">
              <path id="hero-pipe" d={PIPE} stroke="var(--line-strong)" strokeWidth="1.5" />
              <path d={PIPE} stroke="#49d49d" strokeOpacity="0.8" strokeWidth="2" strokeLinecap="round" className="flow-dash" />
              {[0, 1, 2, 3].map((i) => (
                <circle key={i} r="4.5" fill={i % 2 ? "#95f9e3" : "#49d49d"}>
                  <animateMotion dur="9s" begin={`${-i * 2.25}s`} repeatCount="indefinite" rotate="auto">
                    <mpath href="#hero-pipe" />
                  </animateMotion>
                </circle>
              ))}
            </svg>

            <div className="ring-brand absolute inset-x-[15%] bottom-[7%] top-[8%] rounded-[2rem] bg-paper p-1.5 shadow-[0_30px_80px_-30px_rgba(73,212,157,0.55)]">
              <div className="h-full w-full overflow-hidden rounded-[1.6rem] bg-sand">
                <picture>
                  <source type="image/avif" srcSet="/img/nacho-320.avif 320w, /img/nacho-400.avif 400w" sizes="(min-width: 1024px) 320px, 260px" />
                  <source type="image/webp" srcSet="/img/nacho-320.webp 320w, /img/nacho-400.webp 400w" sizes="(min-width: 1024px) 320px, 260px" />
                  <img
                    src="/img/nacho-400.webp"
                    alt={d.photoAlt}
                    width={400}
                    height={400}
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full object-cover object-[50%_30%]"
                  />
                </picture>
              </div>
            </div>

            <ul aria-label={d.toolsLabel} className="absolute inset-0">
              {TOOLS.map((t) => (
                <li key={t.name} className="float absolute" style={{ left: `${t.x}%`, top: `${t.y}%`, ["--fd" as string]: t.fd }}>
                  <span className="chip !bg-paper/90 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.25)] backdrop-blur sm:text-sm">
                    <span className="h-2 w-2 rounded-full" style={{ background: t.c }} aria-hidden />
                    {t.name}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
