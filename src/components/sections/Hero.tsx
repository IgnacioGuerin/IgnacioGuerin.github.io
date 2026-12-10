import type { Lang } from "@/content/types";
import { getDict } from "@/lib/site";

// Herramientas que orbitan la foto, conectadas como un pipeline.
// x/y en % del contenedor; color = punto de acento del chip.
const TOOLS = [
  { name: "n8n", x: 2, y: 14, c: "#ff4300", fd: "0s" },
  { name: "BigQuery", x: 64, y: 4, c: "#0466e8", fd: "-1.2s" },
  { name: "GA4", x: -2, y: 52, c: "#f2a900", fd: "-2.4s" },
  { name: "Next.js", x: 74, y: 40, c: "#201f0f", fd: "-0.6s" },
  { name: "LLMs", x: 4, y: 84, c: "#7a5af8", fd: "-3s" },
  { name: "GTM", x: 70, y: 80, c: "#12a150", fd: "-1.8s" },
];

// Recorrido del pipeline alrededor de la foto (viewBox 400×480).
const PIPE = "M40 92 C 120 20, 260 10, 330 40 S 400 170, 352 222 S 300 340, 340 412 S 160 470, 60 430 S 0 300, 24 254 S 0 150, 40 92 Z";

export function Hero({ lang }: { lang: Lang }) {
  const d = getDict(lang).hero;
  return (
    <section className="relative isolate overflow-hidden pt-24 md:pt-28" aria-labelledby="hero-title">
      {/* Cielo suave */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#dce8ff_0%,#ebeef0_38%,var(--color-cream)_78%)]" />
      <div aria-hidden className="absolute -right-40 -top-40 -z-10 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,#fff8e6_0%,rgba(255,248,230,0)_70%)]" />
      <svg aria-hidden className="absolute left-[6%] top-28 -z-10 hidden w-48 opacity-70 md:block" viewBox="0 0 200 60">
        <path d="M20 50h160a22 22 0 0 0-30-28 30 30 0 0 0-56-6 22 22 0 0 0-40 8A18 18 0 0 0 20 50Z" fill="#fff" />
      </svg>
      <svg aria-hidden className="float absolute right-[38%] top-40 -z-10 hidden w-32 opacity-60 lg:block" style={{ ["--fd" as string]: "-2s" }} viewBox="0 0 200 60">
        <path d="M20 50h160a22 22 0 0 0-30-28 30 30 0 0 0-56-6 22 22 0 0 0-40 8A18 18 0 0 0 20 50Z" fill="#fff" />
      </svg>

      <div className="container-x grid items-center gap-10 pb-16 md:pb-24 lg:grid-cols-[1.15fr_1fr] lg:gap-6">
        <div className="relative z-10">
          <p className="inline-flex items-center gap-2.5 rounded-full border-2 border-ink bg-paper px-4 py-2 text-sm font-semibold">
            <span className="pulse relative inline-block h-2.5 w-2.5 rounded-full bg-[#0b7a3b] text-[#12a150]" aria-hidden />
            {d.badge}
            <span className="hidden text-ink-mute sm:inline" aria-hidden>
              ·
            </span>
            <span className="hidden text-ink-soft sm:inline">{d.eyebrow}</span>
          </p>

          <h1 id="hero-title" className="mt-6 text-[clamp(3rem,11vw,4.5rem)] font-extrabold leading-[0.92] sm:text-[clamp(3.5rem,8.5vw,5.5rem)] xl:text-[6rem]">
            <span className="block">{d.titleA}</span>
            <span className="relative inline-block whitespace-nowrap text-blue">
              {d.titleB}
              <svg aria-hidden className="absolute -bottom-3 left-0 h-4 w-full md:-bottom-4 md:h-5" viewBox="0 0 300 20" preserveAspectRatio="none">
                <path d="M4 14 C 60 4, 140 4, 296 10" fill="none" stroke="#ff4300" strokeWidth="6" strokeLinecap="round" className="hero-underline" />
              </svg>
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink-soft md:text-xl">{d.subtitle}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contacto" className="btn btn-primary">
              {d.primary}
              <span aria-hidden>→</span>
            </a>
            <a href="#proyectos" className="btn btn-outline">
              {d.secondary}
            </a>
          </div>
        </div>

        {/* Foto + pipeline de herramientas */}
        <div className="relative mx-auto w-full max-w-[22rem] sm:max-w-[26rem] lg:max-w-[30rem]">
          <div className="relative aspect-[5/6]">
            <svg aria-hidden className="absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 400 480" fill="none">
              <path id="hero-pipe" d={PIPE} stroke="#201f0f" strokeOpacity="0.18" strokeWidth="2" />
              <path d={PIPE} stroke="#0466e8" strokeWidth="2.5" strokeLinecap="round" className="flow-dash" />
              {[0, 1, 2, 3].map((i) => (
                <circle key={i} r="5" fill={i % 2 ? "#ff4300" : "#0466e8"} className="packet">
                  <animateMotion dur="9s" begin={`${-i * 2.25}s`} repeatCount="indefinite" rotate="auto">
                    <mpath href="#hero-pipe" />
                  </animateMotion>
                </circle>
              ))}
            </svg>

            <div className="absolute inset-x-[17%] bottom-[6%] top-[9%] overflow-hidden rounded-t-full rounded-b-[2rem] border-2 border-ink bg-paper shadow-[10px_10px_0_var(--color-ink)]">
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

            <ul aria-label={d.toolsLabel} className="absolute inset-0">
              {TOOLS.map((t) => (
                <li
                  key={t.name}
                  className="float absolute"
                  style={{ left: `${t.x}%`, top: `${t.y}%`, ["--fd" as string]: t.fd }}
                >
                  <span className="chip shadow-[3px_3px_0_var(--color-ink)] sm:text-sm">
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
