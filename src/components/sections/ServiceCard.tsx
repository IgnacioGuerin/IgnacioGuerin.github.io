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

  return (
    <article ref={ref} data-reveal style={{ ["--d" as string]: index % 2 }} className="card flex flex-col overflow-hidden">
      <div className="flex items-start justify-between gap-4 p-6 pb-0 md:p-8 md:pb-0">
        <div>
          <p className="mono text-sm text-ink-mute">0{index + 1}</p>
          <h3 className="mt-1 text-3xl font-semibold tracking-[-0.03em] md:text-[2.125rem]">{item.title}</h3>
          <p className="mt-2 text-lg text-ink-soft">{item.line}</p>
        </div>
      </div>

      <div
        className={`relative mx-6 mt-6 aspect-[16/9] overflow-hidden rounded-[14px] border bg-sand p-4 transition-colors duration-700 md:mx-8 ${
          ordered ? "border-line" : "border-dashed border-line-strong"
        }`}
      >
        <ServiceVisual id={item.id} ordered={ordered} />
        <span
          className={`absolute left-3 top-3 rounded-full border border-line px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider transition-colors duration-500 ${
            ordered ? "border-transparent bg-ink text-bg" : "border-transparent bg-alba-2 text-on-alba-2"
          }`}
          aria-hidden
        >
          {ordered ? labels.after : labels.before}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 md:p-8">
        <div role="group" aria-label={`${labels.toggleAria}: ${item.title}`} className="inline-flex self-start rounded-full border border-line bg-sand p-1">
          {[false, true].map((v) => (
            <button
              key={String(v)}
              type="button"
              aria-pressed={ordered === v}
              onClick={() => set(v)}
              className={`min-h-10 rounded-full px-5 text-sm font-semibold transition-colors duration-300 ${
                ordered === v ? (v ? "bg-ink text-bg" : "bg-paper text-ink") : "text-ink-soft hover:text-ink"
              }`}
            >
              {v ? labels.after : labels.before}
            </button>
          ))}
        </div>

        {/* Las dos listas ocupan la misma celda: la tarjeta tiene siempre el alto de la más larga (sin saltos al alternar). */}
        <div className="mt-5 grid" aria-live="polite">
          {[false, true].map((v) => (
            <ul key={String(v)} className={`space-y-2.5 [grid-area:1/1] ${ordered === v ? "" : "invisible"}`}>
              {(v ? item.after : item.before).map((p) => (
                <li key={p} className="flex items-start gap-3 text-[1.025rem]">
                  <span
                    aria-hidden
                    className={`mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full text-[0.7rem] font-bold text-bg ${v ? "bg-ink" : "bg-danger"}`}
                  >
                    {v ? "✓" : "✕"}
                  </span>
                  <span className={v ? "text-ink" : "text-ink-soft"}>{p}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>

        <ul className="mt-auto flex flex-wrap gap-2 pt-6" aria-label="Stack">
          {item.tools.map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

