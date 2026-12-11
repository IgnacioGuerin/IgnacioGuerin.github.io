"use client";

import { useEffect, useRef, useState } from "react";
import type { Dict } from "@/content/types";
import { useInView, usePrefersReducedMotion } from "./useInView";

// Serie de ejemplo (no son datos reales de mercado): sube, cae fuerte y rebota.
const N = 40;
function series() {
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) - 0.5;
  const out: { o: number; h: number; l: number; c: number }[] = [];
  let p = 100;
  for (let i = 0; i < N; i++) {
    const drift = i < 12 ? 0.9 : i < 29 ? -1.6 : 1.5;
    const o = p;
    const c = o + drift + rnd() * 2.6;
    const h = Math.max(o, c) + Math.abs(rnd()) * 1.6;
    const l = Math.min(o, c) - Math.abs(rnd()) * 1.6;
    out.push({ o, h, l, c });
    p = c;
  }
  return out;
}
/** RSI de Wilder, período 14. */
function rsi(closes: number[], period = 14) {
  const r: (number | null)[] = closes.map(() => null);
  let g = 0;
  let l = 0;
  for (let i = 1; i <= period; i++) {
    const ch = closes[i]! - closes[i - 1]!;
    g += Math.max(ch, 0);
    l += Math.max(-ch, 0);
  }
  g /= period;
  l /= period;
  r[period] = 100 - 100 / (1 + g / (l || 1e-9));
  for (let i = period + 1; i < closes.length; i++) {
    const ch = closes[i]! - closes[i - 1]!;
    g = (g * (period - 1) + Math.max(ch, 0)) / period;
    l = (l * (period - 1) + Math.max(-ch, 0)) / period;
    r[i] = 100 - 100 / (1 + g / (l || 1e-9));
  }
  return r;
}

const DATA = series();
const RSI = rsi(DATA.map((c) => c.c));
const minIdx = RSI.reduce<number>((m, v, i) => (v !== null && v < (RSI[m] ?? 101) ? i : m), 14);
const W = 320;
const H = 150;
const RH = 54;
const hi = Math.max(...DATA.map((c) => c.h));
const lo = Math.min(...DATA.map((c) => c.l));
const x = (i: number) => 8 + (i * (W - 16)) / (N - 1);
const y = (v: number) => 8 + ((hi - v) * (H - 16)) / (hi - lo);
const ry = (v: number) => 6 + ((100 - v) * (RH - 12)) / 100;
const rsiPath = RSI.map((v, i) => (v === null ? null : `${x(i)} ${ry(v)}`))
  .filter(Boolean)
  .map((p, i) => `${i ? "L" : "M"}${p}`)
  .join(" ");

export function IronHorseDemo({ d }: { d: Dict["projects"]["demos"]["ironhorse"] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const reduce = usePrefersReducedMotion();
  const [play, setPlay] = useState(true);

  useEffect(() => {
    // Fuera de pantalla (o con movimiento reducido) muestra el gráfico completo.
    if (reduce || !inView) {
      setPlay(true);
      return;
    }
    const timers: number[] = [];
    const replay = () => {
      setPlay(false);
      timers.push(window.setTimeout(() => setPlay(true), 350));
    };
    replay();
    const id = window.setInterval(replay, 9000);
    return () => {
      clearInterval(id);
      timers.forEach(clearTimeout);
    };
  }, [inView, reduce]);

  const sig = minIdx;
  const sigV = RSI[sig] ?? 30;
  // Ancho de la pastilla según el largo del rótulo (≈5,4 px por carácter a 9 px).
  const labelW = Math.round((d.signal.length + 5) * 5.4 + 14);

  return (
    <div ref={ref} className="flex h-full flex-col gap-3 rounded-2xl border border-line bg-night p-3 text-on-night sm:p-4" aria-hidden>
      <div className="flex items-center justify-between text-xs font-semibold text-on-night-muted">
        <span>{d.chart}</span>
        <span className="flex gap-3">
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-sm bg-on-night" /> ▲
          </span>
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-sm bg-alba-2" /> ▼
          </span>
        </span>
      </div>
      <svg viewBox={`0 0 ${W} ${H + RH + 10}`} className="w-full">
        {[0.25, 0.5, 0.75].map((f) => (
          <path key={f} d={`M0 ${H * f}H${W}`} stroke="var(--color-on-night)" strokeOpacity="0.08" />
        ))}
        {DATA.map((c, i) => {
          const up = c.c >= c.o;
          const col = up ? "var(--color-on-night)" : "var(--alba-2)";
          return (
            <g
              key={i}
              style={{
                opacity: play ? 1 : 0,
                transform: play ? "none" : "translateY(6px)",
                transition: `opacity .3s ${i * 45}ms, transform .5s ${i * 45}ms`,
              }}
            >
              <path d={`M${x(i)} ${y(c.h)}V${y(c.l)}`} stroke={col} strokeWidth="1.2" />
              <rect x={x(i) - 2.6} y={y(Math.max(c.o, c.c))} width="5.2" height={Math.max(1.2, Math.abs(y(c.o) - y(c.c)))} fill={col} rx="0.8" />
            </g>
          );
        })}
        {/* Panel RSI */}
        <g transform={`translate(0 ${H + 10})`}>
          <rect width={W} height={RH} rx="6" fill="var(--color-on-night)" fillOpacity="0.04" />
          <rect y={ry(30)} width={W} height={ry(0) - ry(30)} fill="var(--color-on-night)" fillOpacity="0.06" />
          <path d={`M0 ${ry(70)}H${W}M0 ${ry(30)}H${W}`} stroke="var(--color-on-night)" strokeOpacity="0.18" strokeDasharray="3 4" />
          <text x="4" y="12" fontSize="8.5" fill="var(--color-on-night-muted)">
            {d.rsi}
          </text>
          <path
            d={rsiPath}
            pathLength={1}
            fill="none"
            stroke="var(--color-on-night)" strokeOpacity="0.75"
            strokeWidth="1.8"
            strokeDasharray="1"
            style={{ strokeDashoffset: play ? 0 : 1, transition: play ? "stroke-dashoffset 1.6s ease-out .4s" : "none" }}
          />
          <g style={{ opacity: play ? 1 : 0, transition: play ? "opacity .4s 2s" : "none" }}>
            <circle cx={x(sig)} cy={ry(sigV)} r="4" fill="var(--alba-5)" />
            <circle cx={x(sig)} cy={ry(sigV)} r="8" fill="none" stroke="var(--alba-5)" strokeOpacity="0.5" />
          </g>
        </g>
        <g style={{ opacity: play ? 1 : 0, transition: play ? "opacity .4s 2s" : "none" }}>
          <path d={`M${x(sig)} ${y(DATA[sig]!.l) + 6}V${H + 10 + ry(sigV) - 8}`} stroke="var(--alba-5)" strokeDasharray="2 3" />
          <rect x={x(sig) - labelW / 2} y={y(DATA[sig]!.l) + 8} width={labelW} height="16" rx="8" fill="var(--alba-5)" />
          <text x={x(sig)} y={y(DATA[sig]!.l) + 19.5} textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--color-night)">
            {d.signal} · {Math.round(sigV)}
          </text>
        </g>
      </svg>
      <div
        className="rounded-xl border border-on-night/20 bg-on-night/5 p-3 text-[0.8rem] transition-all duration-500"
        style={{ opacity: play ? 1 : 0, transform: play ? "none" : "translateY(8px)", transitionDelay: play ? "2.4s" : "0s" }}
      >
        <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-alba-5">
          <svg width="12" height="12" viewBox="0 0 12 12">
            <path d="M6 0l1.4 4.6L12 6 7.4 7.4 6 12 4.6 7.4 0 6l4.6-1.4z" fill="currentColor" />
          </svg>
          {d.aiTitle}
        </p>
        <p className="mt-1 leading-snug text-on-night">{d.aiText}</p>
        <p className="mt-1.5 text-[0.7rem] text-on-night-muted">{d.aiNote}</p>
      </div>
    </div>
  );
}
