"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import type { Dict, MilestoneKind } from "@/content/types";
import { KIND_COLOR, KIND_SHAPE } from "./colors";

interface Geometry {
  /** Línea recta que pasa por el centro de los marcadores (x fija). */
  x: number;
  top: number;
  hereY: number;
  end: number;
  width: number;
  height: number;
  markerYs: number[];
}

type Labels = Pick<Dict["about"]["timeline"], "yearLabel" | "legend">;
export type MsLite = { year: number; special?: string };

/**
 * Línea de tiempo que se dibuja con el scroll: la línea avanza, cada hito se enciende al pasar
 * y el contador fijo muestra el año. GSAP + ScrollTrigger se cargan recién al acercarse.
 */
export function Timeline({ d, ms, children }: { d: Labels; ms: MsLite[]; children: ReactNode }) {
  const hereIdx = Math.max(
    0,
    ms.findIndex((m) => m.special === "here"),
  );
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);
  const lineRef = useRef<SVGLineElement>(null);
  const runnerRef = useRef<SVGGElement>(null);
  const [geo, setGeo] = useState<Geometry | null>(null);
  const lastKey = useRef("");

  // 1) Medir los marcadores (se recalcula al cambiar el tamaño).
  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const tr = track.getBoundingClientRect();
    const pts = Array.from(track.querySelectorAll<HTMLElement>("[data-marker]")).map((m) => {
      const r = m.getBoundingClientRect();
      return { x: r.left - tr.left + r.width / 2, y: r.top - tr.top + r.height / 2 };
    });
    if (!pts.length) return;
    const key = `${tr.width}|${tr.height}|${pts.map((p) => Math.round(p.y)).join(",")}`;
    if (key === lastKey.current) return;
    lastKey.current = key;
    const hereY = pts[hereIdx]!.y;
    setGeo({
      x: pts[0]!.x,
      top: 0,
      hereY,
      end: Math.min(tr.height, hereY + 120),
      width: tr.width,
      height: tr.height,
      markerYs: pts.map((p) => p.y),
    });
  }, [hereIdx]);

  // 0) Recién se arma cuando la sección se acerca a la pantalla.
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          setArmed(true);
          io.disconnect();
        }
      },
      { rootMargin: "800px 0px" },
    );
    io.observe(root);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!armed) return;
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
  }, [measure, armed]);

  // 2) Sincronizar con el scroll.
  useEffect(() => {
    if (!geo) return;
    const track = trackRef.current;
    const line = lineRef.current;
    const root = rootRef.current;
    if (!track || !line || !root) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const items = Array.from(track.querySelectorAll<HTMLElement>("[data-ms]"));
    const yearEls = Array.from(root.querySelectorAll<HTMLElement>("[data-hud-year]"));
    const total = geo.hereY;
    let lastIdx = -2;

    const update = (progress: number) => {
      const y = Math.min(progress * geo.height, geo.hereY);
      if (!reduce) {
        line.style.strokeDashoffset = String(Math.max(0, total - y));
        runnerRef.current?.setAttribute("transform", `translate(${geo.x} ${y})`);
        runnerRef.current?.setAttribute("opacity", y > 4 && y < geo.hereY - 4 ? "1" : "0");
      }
      let idx = -1;
      geo.markerYs.forEach((my, i) => {
        if (my <= progress * geo.height + 6) idx = i;
      });
      if (idx === lastIdx) return;
      lastIdx = idx;
      items.forEach((el, i) => el.classList.toggle("is-on", reduce || i <= idx));
      const year = ms[Math.max(0, idx)]?.year ?? ms[0]?.year;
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
    };

    line.style.strokeDasharray = `${total}`;
    line.style.strokeDashoffset = reduce ? "0" : `${total}`;
    update(0);

    let st: { kill: () => void } | null = null;
    let bodyRO: ResizeObserver | null = null;
    let cancelled = false;
    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      st = ScrollTrigger.create({
        trigger: track,
        start: "top 62%",
        end: "bottom 62%",
        onUpdate: (self) => update(self.progress),
        onRefresh: (self) => update(self.progress),
      });
      let t = 0;
      bodyRO = new ResizeObserver(() => {
        clearTimeout(t);
        t = window.setTimeout(() => ScrollTrigger.refresh(), 200);
      });
      bodyRO.observe(document.body);
    })();

    return () => {
      cancelled = true;
      st?.kill();
      bodyRO?.disconnect();
    };
  }, [geo, ms]);

  const legend = Object.entries(d.legend) as [Exclude<MilestoneKind, "presente">, string][];

  return (
    <div ref={rootRef} className="relative mt-14 grid gap-8 lg:grid-cols-[15rem_1fr] lg:gap-12">
      {/* Contador fijo (desktop) */}
      <aside className="hidden lg:block" aria-hidden>
        <div className="card sticky top-28 p-6">
          <p className="text-sm font-medium text-ink-mute">{d.yearLabel}</p>
          <p className="mt-1 overflow-hidden text-[4.25rem] font-semibold leading-none tracking-[-0.04em] tabular-nums">
            <span data-hud-year className="text-gradient inline-block">
              {ms[0]?.year}
            </span>
          </p>
          <ul className="mt-6 space-y-2 border-t border-line pt-5 text-sm">
            {legend.map(([k, label]) => (
              <li key={k} className="flex items-center gap-2.5 text-ink-soft">
                <span className={`h-2.5 w-2.5 ${KIND_SHAPE[k]}`} style={{ background: KIND_COLOR[k] }} />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </aside>

      <div className="relative">
        {/* Contador fijo (mobile) */}
        <div className="sticky top-[4.75rem] z-20 mb-6 lg:hidden" aria-hidden>
          <div className="flex items-center justify-between gap-3 rounded-full border border-line bg-paper px-4 py-2 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.3)]">
            <span className="text-sm font-medium text-ink-mute">{d.yearLabel}</span>
            <span data-hud-year className="text-gradient inline-block text-2xl font-semibold tabular-nums">
              {ms[0]?.year}
            </span>
          </div>
        </div>

        <ol ref={trackRef} className="tl-track relative">
          {geo && (
            <svg className="pointer-events-none absolute left-0 top-0 overflow-visible" width={geo.width} height={geo.height} aria-hidden>
              <defs>
                <linearGradient id="tl-grad" x1="0" y1="0" x2="0" y2={geo.hereY} gradientUnits="userSpaceOnUse">
                  <stop offset="0" stopColor="#95f9e3" />
                  <stop offset="0.5" stopColor="#49d49d" />
                  <stop offset="1" stopColor="#558564" />
                </linearGradient>
              </defs>
              <line x1={geo.x} y1={0} x2={geo.x} y2={geo.hereY} stroke="var(--line)" strokeWidth="3" strokeLinecap="round" />
              <line ref={lineRef} x1={geo.x} y1={0} x2={geo.x} y2={geo.hereY} stroke="url(#tl-grad)" strokeWidth="3" strokeLinecap="round" />
              <line x1={geo.x} y1={geo.hereY} x2={geo.x} y2={geo.end} stroke="var(--line-strong)" strokeWidth="3" strokeLinecap="round" strokeDasharray="0.5 10" />
              <g ref={runnerRef} opacity="0">
                <circle r="10" fill="#49d49d" opacity="0.25" />
                <circle r="5" fill="var(--surface)" stroke="#49d49d" strokeWidth="2.5" />
              </g>
            </svg>
          )}
          {children}
        </ol>
      </div>
    </div>
  );
}
