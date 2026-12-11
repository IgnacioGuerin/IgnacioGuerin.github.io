"use client";

import { useId, useState } from "react";
import type { Dict, Lang } from "@/content/types";

// Fórmula de tool·flip (app/src/dominio/calculo.ts), simplificada para la demo:
// adquisición = compra × 1,07 · tenencia = 3 US$/m²/mes × 70 m² × meses · comercialización = reventa × 5 %
// ganancia = reventa − inversión · retorno = ganancia / inversión · techo = reventa × 0,70 − obra
const BUY_COSTS = 0.07;
const SELL_COSTS = 0.05;
const HOLD_PER_MONTH = 3 * 70;

export function calc(buy: number, works: number, resale: number, months: number) {
  const invest = buy * (1 + BUY_COSTS) + works + HOLD_PER_MONTH * Math.max(1, months) + resale * SELL_COSTS;
  const profit = resale - invest;
  const roi = profit / invest;
  const annual = roi * (12 / Math.max(1, months));
  const ceiling = resale * 0.7 - works;
  const verdict: "good" | "fair" | "bad" = roi >= 0.2 ? "good" : roi >= 0.12 ? "fair" : "bad";
  return { invest, profit, roi, annual, ceiling, verdict };
}

export function ToolflipDemo({ d, lang }: { d: Dict["projects"]["demos"]["toolflip"]; lang: Lang }) {
  const id = useId();
  const [buy, setBuy] = useState(75000);
  const [works, setWorks] = useState(30000);
  const [resale, setResale] = useState(150000);
  const [months, setMonths] = useState(8);
  const r = calc(buy, works, resale, months);
  const locale = lang === "es" ? "es-AR" : "en-US";
  const usd = (n: number) => `US$ ${new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(n)}`;
  const pct = (n: number) => `${new Intl.NumberFormat(locale, { maximumFractionDigits: 1, minimumFractionDigits: 1 }).format(n * 100)}%`;

  const sliders = [
    { k: "buy", label: d.purchase, v: buy, set: setBuy, min: 30000, max: 150000, step: 1000, fmt: usd },
    { k: "works", label: d.works, v: works, set: setWorks, min: 5000, max: 70000, step: 1000, fmt: usd },
    { k: "resale", label: d.resale, v: resale, set: setResale, min: 60000, max: 260000, step: 1000, fmt: usd },
    { k: "months", label: d.months, v: months, set: setMonths, min: 3, max: 18, step: 1, fmt: (n: number) => String(n) },
  ];

  const tone = {
    good: "bg-on-night text-night",
    fair: "border border-alba-4 text-alba-4",
    bad: "bg-night-danger text-night",
  }[r.verdict];
  const gauge = Math.max(0, Math.min(1, (r.roi + 0.1) / 0.5)); // -10 % → 40 %

  return (
    <div className="grid h-full gap-3 rounded-2xl border border-line bg-paper p-3 sm:grid-cols-[1fr_1.15fr] sm:p-4">
      <fieldset className="space-y-3">
        <legend className="kicker mb-1">{d.title}</legend>
        {sliders.map((s) => (
          <div key={s.k}>
            <div className="flex items-baseline justify-between gap-2 text-sm">
              <label htmlFor={`${id}-${s.k}`} className="font-semibold">
                {s.label}
              </label>
              <output htmlFor={`${id}-${s.k}`} className="mono font-medium">
                {s.fmt(s.v)}
              </output>
            </div>
            <input
              id={`${id}-${s.k}`}
              type="range"
              min={s.min}
              max={s.max}
              step={s.step}
              value={s.v}
              onChange={(e) => s.set(Number(e.target.value))}
              className="range mt-1.5 w-full"
            />
          </div>
        ))}
      </fieldset>

      <div className="flex flex-col rounded-xl bg-night p-4 text-on-night" aria-live="polite">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-on-night-muted">{d.roi}</span>
          <span className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider transition-colors ${tone}`}>
            <span className="sr-only">{d.verdictLabel}: </span>
            {d.verdict[r.verdict]}
          </span>
        </div>
        <p className="mt-1 text-5xl font-[650] tracking-[-0.045em] tabular-nums">{pct(r.roi)}</p>
        <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-on-night/15" aria-hidden>
          <div className="h-full rounded-full bg-alba-5 transition-[width] duration-300" style={{ width: `${gauge * 100}%` }} />
        </div>
        <dl className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2.5 text-sm">
          <div>
            <dt className="text-on-night-muted">{d.invest}</dt>
            <dd className="whitespace-nowrap mono font-medium">{usd(r.invest)}</dd>
          </div>
          <div>
            <dt className="text-on-night-muted">{d.profit}</dt>
            <dd className={`whitespace-nowrap mono font-medium ${r.profit < 0 ? "text-night-danger" : "text-alba-5"}`}>{usd(r.profit)}</dd>
          </div>
          <div>
            <dt className="text-on-night-muted">{d.annual}</dt>
            <dd className="mono font-medium">{pct(r.annual)}</dd>
          </div>
          <div>
            <dt className="text-on-night-muted">{d.ceiling}</dt>
            <dd className={`whitespace-nowrap mono font-medium ${buy > r.ceiling ? "text-night-danger" : ""}`}>{usd(r.ceiling)}</dd>
          </div>
        </dl>
        <p className="mt-auto pt-3 text-[0.7rem] leading-snug text-on-night-muted">{d.note}</p>
      </div>
    </div>
  );
}
