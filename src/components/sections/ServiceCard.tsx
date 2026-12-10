"use client";

import { useEffect, useRef, useState } from "react";
import type { Dict } from "@/content/types";
import { ServiceVisual } from "./ServiceVisual";

type Item = Dict["services"]["items"][number];

export function ServiceCard({ item, index, labels }: { item: Item; index: number; labels: Dict["services"] }) {
  const [ordered, setOrdered] = useState(false);
  const touched = useRef(false);
  const ref = useRef<HTMLElement>(null);

  // Al entrar en pantalla, pasa solo del caos al orden (una vez), salvo que la persona ya haya tocado el toggle.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let t: number | undefined;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          t = window.setTimeout(() => !touched.current && setOrdered(true), 900 + index * 150);
          io.disconnect();
        }
      },
      { threshold: 0.55 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(t);
    };
  }, [index]);

  const set = (v: boolean) => {
    touched.current = true;
    setOrdered(v);
  };
  const list = ordered ? item.after : item.before;

  return (
    <article ref={ref} data-reveal style={{ ["--d" as string]: index % 2 }} className="card flex flex-col overflow-hidden">
      <div className="flex items-start justify-between gap-4 p-6 pb-0 md:p-8 md:pb-0">
        <div>
          <p className="font-display text-sm font-bold text-ink-mute">0{index + 1}</p>
          <h3 className="mt-1 text-3xl font-extrabold md:text-4xl">{item.title}</h3>
          <p className="mt-2 text-lg text-ink-soft">{item.line}</p>
        </div>
      </div>

      <div
        className={`relative mx-6 mt-6 aspect-[16/9] overflow-hidden rounded-2xl border-2 border-ink p-4 transition-colors duration-700 md:mx-8 ${
          ordered ? "bg-[#d9f3e3]" : "bg-[#f7dfd3]"
        }`}
      >
        <ServiceVisual id={item.id} ordered={ordered} />
        <span
          className={`absolute left-3 top-3 rounded-full border-2 border-ink px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider transition-colors duration-500 ${
            ordered ? "bg-[#0b7a3b] text-white" : "bg-paper text-ink"
          }`}
          aria-hidden
        >
          {ordered ? labels.after : labels.before}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 md:p-8">
        <div role="group" aria-label={`${labels.toggleAria}: ${item.title}`} className="inline-flex self-start rounded-full border-2 border-ink bg-sand p-1">
          {[false, true].map((v) => (
            <button
              key={String(v)}
              type="button"
              aria-pressed={ordered === v}
              onClick={() => set(v)}
              className={`min-h-10 rounded-full px-5 text-sm font-bold transition-colors duration-300 ${
                ordered === v ? (v ? "bg-ink text-cream" : "bg-paper text-ink shadow-[0_0_0_2px_var(--color-ink)]") : "text-ink-soft hover:text-ink"
              }`}
            >
              {v ? labels.after : labels.before}
            </button>
          ))}
        </div>

        <ul className="mt-5 space-y-2.5" aria-live="polite">
          {list.map((p) => (
            <li key={p} className="flex items-start gap-3 text-[1.025rem]">
              <span
                aria-hidden
                className={`mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full text-[0.7rem] font-black text-white ${
                  ordered ? "bg-[#0b7a3b]" : "bg-orange-ink"
                }`}
              >
                {ordered ? "✓" : "✕"}
              </span>
              <span className={ordered ? "text-ink" : "text-ink-soft"}>{p}</span>
            </li>
          ))}
        </ul>

        <ul className="mt-auto flex flex-wrap gap-2 pt-6" aria-label="Stack">
          {item.tools.map((t) => (
            <li key={t} className="chip !border-line !bg-cream">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

