"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Dict, Milestone, MilestoneKind } from "@/content/types";
import { TspMap, Elevation } from "./Illustrations";

export const KIND_COLOR: Record<MilestoneKind, string> = {
  vida: "#ff8a5c",
  trabajo: "#86b6ff",
  estudio: "#ffd166",
  proyecto: "#7ee2a8",
  deporte: "#ff9bb0",
  valores: "#c9b8ff",
  presente: "#ff4300",
  futuro: "#f6f2e9",
};

interface Geometry {
  solid: string;
  dotted: string;
  /** Muestras (largo, x, y) del camino sólido, calculadas en JS para no consultar el DOM. */
  lut: { len: number; x: number; y: number }[];
  total: number;
  width: number;
  height: number;
  hereY: number;
  markerYs: number[];
}

type Pt = { x: number; y: number };

/**
 * Arma un camino con curvas en S que pasa por el centro de cada marcador y, a la vez,
 * una tabla de muestras (largo acumulado → punto). Todo en JS: consultar getPointAtLength
 * en loop sobre un camino largo es O(n²) y bloqueaba el hilo principal.
 */
function buildPath(points: Pt[], amp: number) {
  const lut: { len: number; x: number; y: number }[] = [];
  if (points.length === 0) return { d: "", lut, total: 0 };
  const first = points[0]!;
  let d = `M${first.x} 0 L${first.x} ${first.y}`;
  let len = 0;
  let prev: Pt = { x: first.x, y: 0 };
  const push = (p: Pt) => {
    len += Math.hypot(p.x - prev.x, p.y - prev.y);
    lut.push({ len, x: p.x, y: p.y });
    prev = p;
  };
  lut.push({ len: 0, x: first.x, y: 0 });
  push(first);
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1]!;
    const b = points[i]!;
    const dy = b.y - a.y;
    const w = (i % 2 ? 1 : -1) * amp;
    const c1 = { x: a.x + w, y: a.y + dy * 0.38 };
    const c2 = { x: b.x + w, y: b.y - dy * 0.38 };
    d += ` C${c1.x} ${c1.y} ${c2.x} ${c2.y} ${b.x} ${b.y}`;
    const steps = Math.max(8, Math.ceil(dy / 6));
    for (let k = 1; k <= steps; k++) {
      const t = k / steps;
      const u = 1 - t;
      push({
        x: u * u * u * a.x + 3 * u * u * t * c1.x + 3 * u * t * t * c2.x + t * t * t * b.x,
        y: u * u * u * a.y + 3 * u * u * t * c1.y + 3 * u * t * t * c2.y + t * t * t * b.y,
      });
    }
  }
  return { d, lut, total: len };
}

export function Timeline({ d }: { d: Dict["story"] }) {
  const ms = d.milestones;
  const hereIdx = Math.max(
    0,
    ms.findIndex((m) => m.special === "here"),
  );
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);
  const solidRef = useRef<SVGPathElement>(null);
  const dottedRef = useRef<SVGPathElement>(null);
  const runnerRef = useRef<SVGGElement>(null);
  const [geo, setGeo] = useState<Geometry | null>(null);
  const lastKey = useRef("");

  // 1) Medir los marcadores y construir el camino (se recalcula al cambiar el tamaño).
  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const tr = track.getBoundingClientRect();
    const pts = Array.from(track.querySelectorAll<HTMLElement>("[data-marker]")).map((m) => {
      const r = m.getBoundingClientRect();
      return { x: r.left - tr.left + r.width / 2, y: r.top - tr.top + r.height / 2 };
    });
    if (!pts.length) return;
    const amp = tr.width < 640 ? 12 : 26;
    const solidPts = pts.slice(0, hereIdx + 1);
    const last = pts[pts.length - 1]!;
    const dottedPts = [...pts.slice(hereIdx), { x: last.x, y: Math.min(tr.height, last.y + 140) }];
    const dotted = buildPath(dottedPts, amp).d.replace(/^M[^L]+L/, "M");
    const solid = buildPath(solidPts, amp);
    const key = `${tr.width}|${tr.height}|${pts.map((p) => Math.round(p.y)).join(",")}`;
    if (key === lastKey.current) return;
    lastKey.current = key;
    setGeo({
      solid: solid.d,
      lut: solid.lut,
      total: solid.total,
      dotted,
      width: tr.width,
      height: tr.height,
      hereY: pts[hereIdx]!.y,
      markerYs: pts.map((p) => p.y),
    });
  }, [hereIdx]);

  useEffect(() => {
    measure();
    const track = trackRef.current;
    if (!track) return;
    let raf = 0;
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(measure);
    });
    ro.observe(track);
    document.fonts?.ready.then(measure).catch(() => {});
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [measure]);

  // 2) Sincronizar el dibujo con el scroll (GSAP + ScrollTrigger, cargados recién acá).
  useEffect(() => {
    if (!geo) return;
    const track = trackRef.current;
    const solid = solidRef.current;
    const root = rootRef.current;
    if (!track || !solid || !root) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Tabla y → largo del camino, para que la punta siga exactamente la altura del scroll.
    const { lut, total } = geo;

    const items = Array.from(track.querySelectorAll<HTMLElement>("[data-ms]"));
    const yearEls = Array.from(root.querySelectorAll<HTMLElement>("[data-hud-year]"));
    const kmEls = Array.from(root.querySelectorAll<HTMLElement>("[data-hud-km]"));
    const fillEls = Array.from(root.querySelectorAll<HTMLElement>("[data-hud-fill]"));
    const firstYear = ms.find((m) => m.year)?.year ?? 2002;
    const totalKm = ms.reduce((a, m) => a + (m.km ?? 0), 0);

    let lastIdx = -2;
    let kmShown = 0;
    let kmTween: { kill: () => void } | null = null;
    let gsapRef: typeof import("gsap").gsap | null = null;

    const setKm = (target: number) => {
      const write = (v: number) => kmEls.forEach((el) => (el.textContent = String(Math.round(v))));
      fillEls.forEach((el) => (el.style.transform = `scaleX(${totalKm ? target / totalKm : 0})`));
      if (!gsapRef || reduce) {
        kmShown = target;
        write(target);
        return;
      }
      kmTween?.kill();
      const o = { v: kmShown };
      kmTween = gsapRef.to(o, {
        v: target,
        duration: 0.9,
        ease: "power2.out",
        onUpdate: () => {
          kmShown = o.v;
          write(o.v);
        },
      });
    };

    const update = (progress: number) => {
      const y = progress * geo.height;
      // Línea
      if (!reduce) {
        let lo = 0;
        let hi = lut.length - 1;
        while (lo < hi) {
          const mid = (lo + hi) >> 1;
          if (lut[mid]!.y < y) lo = mid + 1;
          else hi = mid;
        }
        const p = lut[lo]!;
        solid.style.strokeDashoffset = String(Math.max(0, total - p.len));
        runnerRef.current?.setAttribute("transform", `translate(${p.x} ${p.y})`);
        runnerRef.current?.setAttribute("opacity", y > 4 && y < geo.hereY - 4 ? "1" : "0");
      }
      dottedRef.current?.setAttribute("opacity", reduce || y >= geo.hereY - 6 ? "1" : "0");

      // Hito activo
      let idx = -1;
      geo.markerYs.forEach((my, i) => {
        if (my <= y + 6) idx = i;
      });
      if (idx === lastIdx) return;
      lastIdx = idx;
      items.forEach((el, i) => el.classList.toggle("is-on", reduce || i <= idx));
      let year = firstYear;
      let km = 0;
      for (let i = 0; i <= idx; i++) {
        const m = ms[i]!;
        if (m.year) year = m.year;
        km += m.km ?? 0;
      }
      yearEls.forEach((el) => {
        if (el.textContent !== String(year)) {
          el.textContent = String(year);
          if (!reduce) {
            el.classList.remove("tick");
            void el.offsetWidth;
            el.classList.add("tick");
          }
        }
      });
      setKm(km);
    };

    solid.style.strokeDasharray = `${total}`;
    solid.style.strokeDashoffset = reduce ? "0" : `${total}`;
    update(0);

    let st: { kill: () => void } | null = null;
    let cancelled = false;
    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      gsapRef = gsap;
      st = ScrollTrigger.create({
        trigger: track,
        start: "top 62%",
        end: "bottom 62%",
        onUpdate: (self) => update(self.progress),
        onRefresh: (self) => update(self.progress),
      });
    })();

    return () => {
      cancelled = true;
      st?.kill();
      kmTween?.kill();
    };
  }, [geo, ms]);

  const kmTotal = ms.reduce((a, m) => a + (m.km ?? 0), 0);

  return (
    <div ref={rootRef} className="relative mt-14 grid gap-8 lg:grid-cols-[17rem_1fr] lg:gap-12">
      {/* HUD fijo: año + km (desktop) */}
      <aside className="hidden lg:block" aria-hidden>
        <div className="sticky top-28 rounded-[1.75rem] border-2 border-cream/20 bg-navy-deep/60 p-6">
          <p className="text-sm font-bold uppercase tracking-[0.1em] text-cream/70">{d.yearLabel}</p>
          <p className="mt-1 overflow-hidden font-display text-[5.5rem] font-extrabold leading-none tabular-nums">
            <span data-hud-year className="inline-block">
              {ms[0]?.year}
            </span>
          </p>
          <div className="mt-6 border-t border-cream/15 pt-5">
            <p className="flex items-baseline gap-2 font-display text-5xl font-extrabold tabular-nums">
              <span data-hud-km>{kmTotal}</span>
              <span className="font-sans text-base font-semibold text-cream/80">{d.kmLabel}</span>
            </p>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-cream/15">
              <div data-hud-fill className="h-full origin-left rounded-full bg-orange transition-transform duration-700" />
            </div>
            <p className="mt-3 text-sm leading-snug text-cream/70">{d.kmHint}</p>
          </div>
          <ul className="mt-6 grid grid-cols-2 gap-x-3 gap-y-2 border-t border-cream/15 pt-5 text-sm">
            {Object.entries(d.legend).map(([k, label]) => (
              <li key={k} className="flex items-center gap-2 text-cream/85">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: KIND_COLOR[k as MilestoneKind] }} />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </aside>

      <div className="relative">
        {/* HUD fijo (mobile) */}
        <div className="sticky top-[4.5rem] z-20 -mx-1 mb-6 lg:hidden" aria-hidden>
          <div className="flex items-center justify-between gap-3 rounded-full border-2 border-cream/25 bg-navy-deep/90 px-4 py-2 backdrop-blur">
            <span className="flex items-baseline gap-1.5 font-display text-2xl font-extrabold tabular-nums">
              <span data-hud-year className="inline-block">
                {ms[0]?.year}
              </span>
            </span>
            <span className="flex items-baseline gap-1.5 text-sm font-semibold text-cream/85">
              <span data-hud-km className="font-display text-2xl font-extrabold tabular-nums text-cream">
                {kmTotal}
              </span>
              {d.kmLabel}
            </span>
          </div>
        </div>

        <ol ref={trackRef} className="tl-track relative">
          {geo && (
            <svg className="pointer-events-none absolute left-0 top-0 overflow-visible" width={geo.width} height={geo.height} aria-hidden>
              <path d={geo.solid} fill="none" stroke="rgba(246,242,233,0.14)" strokeWidth="6" strokeLinecap="round" />
              <path ref={solidRef} d={geo.solid} pathLength={geo.total} fill="none" stroke="#ff4300" strokeWidth="6" strokeLinecap="round" />
              <path
                ref={dottedRef}
                d={geo.dotted}
                fill="none"
                stroke="#f6f2e9"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray="0.5 14"
                opacity="0"
                className="transition-opacity duration-700"
              />
              <g ref={runnerRef} opacity="0">
                <circle r="11" fill="#ff4300" opacity="0.3" />
                <circle r="6" fill="#fff" stroke="#ff4300" strokeWidth="3" />
              </g>
            </svg>
          )}
          {ms.map((m, i) => (
            <MilestoneItem key={m.id} m={m} i={i} d={d} />
          ))}
        </ol>
      </div>
    </div>
  );
}

function MilestoneItem({ m, i, d }: { m: Milestone; i: number; d: Dict["story"] }) {
  const color = KIND_COLOR[m.kind];
  const here = m.special === "here";
  const goals = m.special === "goals";
  const kindLabel = m.kind in d.legend ? d.legend[m.kind as keyof Dict["story"]["legend"]] : here ? d.here : d.next;
  return (
    <li data-ms className={`tl-item relative grid grid-cols-[3.25rem_1fr] gap-3 pb-8 sm:grid-cols-[5.5rem_1fr] sm:gap-4 md:pb-10 ${here ? "pt-4" : ""}`}>
      <div className="relative flex justify-center">
        <span
          data-marker
          className={`tl-dot relative z-10 flex h-11 w-11 flex-col items-center justify-center rounded-full border-[3px] font-display font-extrabold leading-none ${
            here ? "pulse h-14 w-14 text-orange" : ""
          } ${goals ? "border-dashed" : ""}`}
          style={{ ["--c" as string]: color }}
        >
          {here ? (
            <span className="relative z-10 flex h-full w-full items-center justify-center rounded-full bg-orange text-lg text-white">▶</span>
          ) : (
            <>
              <span className="text-[0.55rem] tracking-wider opacity-70">KM</span>
              <span className="text-[0.95rem]">{i}</span>
            </>
          )}
        </span>
      </div>

      <article
        className={`tl-card rounded-[1.5rem] border-2 p-5 sm:p-6 ${here ? "border-orange bg-orange/10" : "border-cream/15 bg-cream/[0.04]"} ${goals ? "border-dashed" : ""}`}
        style={{ ["--c" as string]: color }}
      >
        <div className="flex flex-wrap items-center gap-2 text-sm">
          {here ? (
            <span className="rounded-full bg-orange px-3 py-1 font-bold uppercase tracking-wider text-white">{d.here}</span>
          ) : null}
          {m.date ? <span className="font-semibold tabular-nums text-cream/85">{m.date}</span> : null}
          {!here && <span className="inline-flex items-center gap-1.5 rounded-full border border-cream/20 px-2.5 py-0.5 text-xs font-semibold text-cream/85">
            <span className="h-2 w-2 rounded-full" style={{ background: color }} aria-hidden />
            {kindLabel}
          </span>}
          {m.km ? (
            <span className="rounded-full bg-[#ff9bb0] px-2.5 py-0.5 text-xs font-extrabold text-navy-deep">+{m.km} km</span>
          ) : null}
        </div>
        <h3 className={`mt-3 font-extrabold leading-[1.05] ${here ? "text-3xl sm:text-4xl" : "text-2xl sm:text-[1.75rem]"}`}>{m.title}</h3>
        <p className="mt-2 max-w-2xl text-[1.025rem] leading-relaxed text-cream/85">{m.text}</p>
        {m.special === "tsp" && <TspMap d={d.tsp} />}
        {goals && <Elevation aria={d.elevationAria} />}
        {m.link && (
          <a href={`#proyecto-${m.link}`} className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-[#ffb199] underline-offset-4 hover:underline">
            {d.seeProject} ↓
          </a>
        )}
      </article>
    </li>
  );
}
