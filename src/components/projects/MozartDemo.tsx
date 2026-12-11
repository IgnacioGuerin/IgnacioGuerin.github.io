"use client";

import { useEffect, useRef, useState } from "react";
import type { Dict, Lang } from "@/content/types";
import { useInView, usePrefersReducedMotion } from "./useInView";

// Demo ilustrativa con el ejemplo de mensaje del caso ("compra 600 usd a 1415"). No son datos del cliente.
const AMOUNT = 600;
const RATE = 1415;

export function MozartDemo({ d, lang }: { d: Dict["projects"]["demos"]["mozart"]; lang: Lang }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const reduce = usePrefersReducedMotion();
  const [step, setStep] = useState(4); // 0 tipeando · 1 JSON · 2 confirmado · 3 libro · 4 saldos
  const [typed, setTyped] = useState(d.message.length);
  const nf = new Intl.NumberFormat(lang === "es" ? "es-AR" : "en-US");

  useEffect(() => {
    // Fuera de pantalla (o con movimiento reducido) muestra el resultado final.
    if (reduce || !inView) {
      setTyped(d.message.length);
      setStep(4);
      return;
    }
    let alive = true;
    const timers: number[] = [];
    const at = (ms: number, fn: () => void) => timers.push(window.setTimeout(() => alive && fn(), ms));
    const run = () => {
      setStep(0);
      setTyped(0);
      for (let i = 1; i <= d.message.length; i++) at(300 + i * 55, () => setTyped(i));
      const t = 300 + d.message.length * 55;
      at(t + 500, () => setStep(1));
      at(t + 1700, () => setStep(2));
      at(t + 2400, () => setStep(3));
      at(t + 3000, () => setStep(4));
      at(t + 6500, run);
    };
    run();
    return () => {
      alive = false;
      timers.forEach(clearTimeout);
    };
  }, [inView, reduce, d.message]);

  const show = (n: number) => `transition-all duration-500 ${step >= n ? "opacity-100 translate-y-0" : "pointer-events-none translate-y-2 opacity-0"}`;
  const [kType, kCur, kAmt, kRate] = d.keys;

  return (
    <div ref={ref} className="grid h-full gap-3 sm:grid-cols-[1fr_1fr]" aria-hidden>
      {/* Chat */}
      <div className="flex flex-col rounded-2xl border border-line bg-sand p-3">
        <div className="flex items-center gap-2 border-b border-line pb-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[linear-gradient(135deg,#95f9e3,#49d49d)] text-xs font-black text-[#10201a]">M</span>
          <span className="text-sm font-bold">{d.chatTitle}</span>
        </div>
        <div className="flex flex-1 flex-col gap-2 pt-3 text-[0.8rem]">
          <div className="self-end rounded-2xl rounded-br-sm bg-mint px-3 py-2 font-medium shadow-sm">
            <span className={step === 0 && !reduce ? "caret" : ""}>{d.message.slice(0, typed)}</span>
          </div>
          <div className={`self-start rounded-2xl rounded-bl-sm border border-line bg-paper px-3 py-2 font-mono text-[0.72rem] leading-relaxed shadow-sm ${show(1)}`}>
            <p className="mb-1 font-sans text-[0.7rem] font-bold text-ink-mute">{d.parsed}</p>
            <p>
              {"{ "}
              <span className="text-violet">{kType}</span>: <span className="text-warn-ink">&quot;{d.typeValue}&quot;</span>,
            </p>
            <p className="pl-3">
              <span className="text-violet">{kCur}</span>: <span className="text-warn-ink">&quot;USD&quot;</span>,{" "}
              <span className="text-violet">{kAmt}</span>: <span className="text-accent-ink">{AMOUNT}</span>,
            </p>
            <p className="pl-3">
              <span className="text-violet">{kRate}</span>: <span className="text-accent-ink">{RATE}</span> {"}"}
            </p>
            <div className="mt-2 flex gap-1.5 font-sans">
              <span className={`rounded-full px-2.5 py-1 text-[0.7rem] font-bold transition-colors duration-300 ${step >= 2 ? "bg-ok text-bg" : "bg-paper"}`}>
                ✓ {d.confirm}
              </span>
              <span className="rounded-full bg-paper px-2.5 py-1 text-[0.7rem] font-bold text-ink-mute">{d.cancel}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Libro + saldos */}
      <div className="flex flex-col gap-3">
        <div className="rounded-2xl border border-line bg-paper p-3">
          <p className="text-xs font-bold uppercase tracking-wider text-ink-mute">{d.ledger}</p>
          <div className="mt-2 space-y-1.5 text-[0.78rem]">
            <div className="flex justify-between rounded-lg bg-sand/70 px-2 py-1.5 text-ink-soft">
              <span>···</span>
              <span>···</span>
            </div>
            <div className={`flex flex-wrap items-center justify-between gap-x-2 gap-y-1 rounded-lg bg-mint px-2 py-1.5 font-semibold ${show(3)}`}>
              <span className="whitespace-nowrap">
                {d.opBuy} · {AMOUNT} USD
              </span>
              <span className="whitespace-nowrap tabular-nums">× {nf.format(RATE)}</span>
              <span className="rounded-full bg-ok px-2 text-[0.65rem] text-bg">{d.recorded}</span>
            </div>
          </div>
        </div>
        <div className="flex-1 rounded-2xl border border-line bg-navy p-3 text-cream">
          <p className="text-xs font-bold uppercase tracking-wider text-cream/70">{d.balances}</p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {[
              { label: d.boxUsd, delta: `+${nf.format(AMOUNT)}`, color: "text-aquamarine" },
              { label: d.boxArs, delta: `−${nf.format(AMOUNT * RATE)}`, color: "text-[#f3a58c]" },
            ].map((b) => (
              <div key={b.label} className="rounded-xl bg-cream/10 p-2.5">
                <p className="text-[0.7rem] text-cream/75">{b.label}</p>
                <p className={`mt-1 text-lg font-semibold tabular-nums transition-all duration-500 ${step >= 4 ? b.color : "text-cream/40"}`}>
                  {step >= 4 ? b.delta : "—"}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-3 flex h-10 items-end gap-1">
            {[30, 45, 38, 52, 48, 60, 56, 72].map((h, i) => (
              <span
                key={i}
                className="flex-1 rounded-t bg-emerald transition-[height] duration-700"
                style={{ height: `${step >= 4 && i === 7 ? 100 : h}%`, transitionDelay: `${i * 40}ms` }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
