import { Fragment, type CSSProperties } from "react";
import type { Lang } from "@/content/types";
import { getDict } from "@/lib/site";
import { Mark } from "../Mark";

// Diagrama "de lo disperso a lo que queda funcionando" (DESIGN.md · Diagrama).
// Las líneas van en tinta; lo que se mueve porque el sistema trabaja (paquetes, pulso),
// en acento. Es decorativo: la descripción va en texto (sr-only).

/** Filas de entradas y salidas: 40 px de alto, 10 px de separación → centros en 20/70/120/170. */
const ROWS = [20, 70, 120, 170];
const MID = 95;
/** Desorden de las entradas: corrimiento a la izquierda de cada píldora (px). */
const SHIFT = [32, 10, 24, 0];

const pd = (s: number) => ({ ["--pd" as string]: `${s}s` }) as CSSProperties;

/** Tramo horizontal (7 px de alto, la línea en el medio) con paquetes opcionales. */
function HLine({ left, right, top, packets = [] }: { left: string; right: string; top: number; packets?: number[] }) {
  return (
    <span className="flow-line flow-line--x absolute h-[7px]" style={{ left, right, top: top - 3.5 }}>
      {packets.map((p) => (
        <span key={p} className="pk" style={pd(p)} />
      ))}
    </span>
  );
}

function VLine({ left, top, height }: { left: string; top: number; height: number }) {
  return <span className="flow-line flow-line--y absolute w-[7px]" style={{ left: `calc(${left} - 3.5px)`, top, height }} />;
}

function Hub({ size }: { size: string }) {
  return (
    <span className={`relative grid flex-none place-items-center ${size}`}>
      <span className="ring" />
      <span className="ring" style={pd(1.2)} />
      <Mark className="spin-slow h-full w-full text-ink" />
    </span>
  );
}

function Output({ o }: { o: { label: string; data?: string; time?: boolean } }) {
  return (
    <li
      className={`flex h-10 items-center justify-between gap-3 rounded-[14px] px-4 text-sm ${
        o.time ? "bg-alba-5 font-semibold text-on-alba-5" : "border border-line-strong bg-paper font-medium"
      }`}
    >
      <span>{o.label}</span>
      {o.data && <span className="mono text-xs font-medium">{o.data}</span>}
    </li>
  );
}

const CAPTION = "text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-ink-mute";

export function Hero({ lang }: { lang: Lang }) {
  const d = getDict(lang).hero;
  const f = d.flow;
  return (
    <section className="overflow-hidden pb-[clamp(56px,8vw,112px)] pt-[calc(3.5rem+clamp(48px,9vw,112px))] text-center" aria-labelledby="hero-title">
      <div className="container-x flex flex-col items-center gap-6">
        {/* Cada servicio queda entero en su línea (en mobile no se corta "Agentes de / IA"). */}
        <p className="kicker hero-in text-balance">
          {d.eyebrow.split(" · ").map((t, i) => (
            <Fragment key={t}>
              {i > 0 && " · "}
              <span className="whitespace-nowrap">{t}</span>
            </Fragment>
          ))}
        </p>
        {/* El título no entra con fundido: es el LCP y tiene que pintarse apenas llega la fuente. */}
        <h1 id="hero-title" className="text-[clamp(2.75rem,1.2rem+5.6vw,5.5rem)] font-[650] leading-[1.04] tracking-[-0.045em]">
          <span className="block">{d.titleA}</span>
          <span className="block">{d.titleB}</span>
        </h1>
        <p className="lead hero-in max-w-[36rem]" style={{ ["--d" as string]: 2 }}>
          {d.subtitle}
        </p>
        <div className="hero-in mt-2 flex flex-wrap justify-center gap-x-6 gap-y-3" style={{ ["--d" as string]: 3 }}>
          <a href="#contacto" className="btn btn-primary btn-lg">
            {d.primary}
          </a>
          <a href="#proyectos" className="btn btn-ghost btn-lg">
            {d.secondary}
            <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5v14M6 13l6 6 6-6" />
            </svg>
          </a>
        </div>
      </div>

      <div className="container-x hero-in mt-[clamp(48px,7vw,88px)]" style={{ ["--d" as string]: 4 }}>
        <p className="sr-only">{f.summary}</p>

        {/* Escritorio: de izquierda a derecha */}
        <div aria-hidden className="mx-auto hidden max-w-[70rem] text-left lg:block">
          <div className="grid grid-cols-[15rem_1fr_7.5rem_1fr_15rem] pb-5">
            <span className={CAPTION}>{f.before}</span>
            <span />
            <span className={`${CAPTION} whitespace-nowrap text-center`}>{f.work}</span>
            <span />
            <span className={CAPTION}>{f.after}</span>
          </div>
          <div className="grid h-[190px] grid-cols-[15rem_1fr_7.5rem_1fr_15rem]">
            <ul className="flex flex-col items-end gap-2.5">
              {f.inputs.map((t, i) => (
                <li
                  key={t}
                  className="flex h-10 w-[13rem] items-center whitespace-nowrap rounded-full border border-dashed border-line-strong px-4 text-sm text-ink-mute"
                  style={{ marginRight: SHIFT[i] }}
                >
                  {t}
                </li>
              ))}
            </ul>
            <div className="relative">
              {ROWS.map((y, i) => (
                <HLine key={y} left={`-${SHIFT[i]}px`} right="40%" top={y} />
              ))}
              <VLine left="60%" top={ROWS[0]!} height={ROWS[3]! - ROWS[0]!} />
              <HLine left="60%" right="0" top={MID} packets={[0, 1.2]} />
            </div>
            <div className="grid place-items-center">
              <Hub size="h-[7.5rem] w-[7.5rem]" />
            </div>
            <div className="relative">
              <HLine left="0" right="60%" top={MID} packets={[0.6, 1.8]} />
              <VLine left="40%" top={ROWS[0]!} height={ROWS[3]! - ROWS[0]!} />
              {ROWS.map((y, i) => (
                <HLine key={y} left="40%" right="0" top={y} packets={i % 2 === 0 ? [0.3 + i * 0.6] : []} />
              ))}
            </div>
            <ul className="flex flex-col gap-2.5">
              {f.outputs.map((o) => (
                <Output key={o.label} o={o} />
              ))}
            </ul>
          </div>
          <p className="mt-6 text-center text-base font-semibold tracking-[-0.02em]">{f.hub}</p>
        </div>

        {/* Mobile y tablet: de arriba hacia abajo */}
        <div aria-hidden className="mx-auto flex max-w-md flex-col items-center lg:hidden">
          <span className={`${CAPTION} self-start pb-3`}>{f.before}</span>
          <ul className="grid w-full grid-cols-2 gap-2">
            {f.inputsShort.map((t) => (
              <li key={t} className="flex h-10 items-center justify-center rounded-full border border-dashed border-line-strong text-sm text-ink-mute">
                {t}
              </li>
            ))}
          </ul>
          <span className="flow-line flow-line--y relative h-12 w-[7px]">
            <span className="pk" />
          </span>
          <Hub size="h-24 w-24" />
          <p className="pt-5 text-base font-semibold tracking-[-0.02em]">{f.hub}</p>
          <span className="flow-line flow-line--y relative mt-4 h-12 w-[7px]">
            <span className="pk" style={pd(1.2)} />
          </span>
          <span className={`${CAPTION} self-start pb-3 pt-1`}>{f.after}</span>
          <ul className="flex w-full flex-col gap-2 text-left">
            {f.outputs.map((o) => (
              <Output key={o.label} o={o} />
            ))}
          </ul>
        </div>

        <p className="mono mt-8 text-[0.8125rem] text-ink-mute">
          {f.projects} <span className="text-ink-faint">—</span> {f.projectsLabel}
        </p>
      </div>
    </section>
  );
}
