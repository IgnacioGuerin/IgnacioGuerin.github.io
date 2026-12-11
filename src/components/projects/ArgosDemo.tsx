"use client";

import { useEffect, useRef, useState } from "react";
import type { Dict } from "@/content/types";
import { useInView, usePrefersReducedMotion } from "./useInView";

const CYCLE = 5; // 0 portal · 1 expediente · 2 LexDoctor · 3-4 fuera

export function ArgosDemo({ d }: { d: Dict["projects"]["demos"]["argos"] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const reduce = usePrefersReducedMotion();
  const [tick, setTick] = useState(0);
  const [done, setDone] = useState(0);

  useEffect(() => {
    if (reduce || !inView) return;
    const id = window.setInterval(() => setTick((t) => t + 1), 1100);
    return () => clearInterval(id);
  }, [inView, reduce]);

  // Cada vez que una fila llega a LexDoctor, suma una novedad procesada.
  useEffect(() => {
    if (tick === 0) return;
    const arrived = d.kinds.filter((_, i) => (((tick - i * 1) % CYCLE) + CYCLE) % CYCLE === 2).length;
    if (arrived) setDone((n) => n + arrived);
  }, [tick, d.kinds]);

  const cols = [d.inbox, d.match, d.load];

  return (
    <div ref={ref} className="flex h-full flex-col rounded-2xl border border-line bg-paper p-3 sm:p-4" aria-hidden>
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-2 rounded-full bg-night px-3 py-1 text-xs font-semibold text-on-night">
          <svg width="12" height="12" viewBox="0 0 12 12" className="text-alba-5">
            <path d="M8.5 1.5A5 5 0 1 0 10.5 8 4 4 0 0 1 8.5 1.5Z" fill="currentColor" />
          </svg>
          {d.night} · <span className="mono">03:00</span>
        </span>
        <span className="text-right text-xs font-semibold text-ink-soft">
          <span className="mono text-2xl font-medium text-ink">{reduce ? d.kinds.length : done}</span> {d.processed}
        </span>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-ink-mute">
        {cols.map((c) => (
          <span key={c} className="rounded-lg bg-sand py-1.5">
            {c}
          </span>
        ))}
      </div>

      <div className="relative mt-2 flex flex-1 flex-col justify-around gap-2">
        {d.kinds.map((k, i) => {
          const col = reduce ? 2 : (((tick - i) % CYCLE) + CYCLE) % CYCLE;
          const visible = col <= 2;
          return (
            <div key={i} className="relative h-14 sm:h-12">
              <div className="absolute inset-y-0 left-0 right-0 flex items-center">
                <div className="mx-[16%] h-0 w-[68%] border-t border-dashed border-line-strong" />
              </div>
              <div
                className="absolute inset-y-0 w-1/3 px-1 transition-[left,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ left: `${(Math.min(col, 2) * 100) / 3}%`, opacity: visible ? 1 : 0 }}
              >
                <div
                  className={`flex h-full flex-col justify-center rounded-xl border px-1.5 text-left text-[0.65rem] leading-tight sm:px-2 sm:text-[0.7rem] transition-colors duration-500 ${
                    col === 0 ? "border-line-strong bg-paper" : col === 1 ? "border-ink bg-paper" : "border-accent bg-accent-subtle"
                  }`}
                >
                  <span className="font-bold [overflow-wrap:anywhere]">{k}</span>
                  <span className="line-clamp-1 text-ink-soft">{col === 0 ? "· · ·" : col === 1 ? `✓ ${d.matched}` : `${d.loaded} ${d.deadline}`}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
