"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Dict } from "@/content/types";
import { ServiceVisual } from "./ServiceVisual";

type Item = Dict["services"]["items"][number];

function Block({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <h4 className="kicker">{label}</h4>
      <div className="mt-2 text-[1.025rem] leading-relaxed text-ink-soft">{children}</div>
    </div>
  );
}

/**
 * Servicio expandible (DESIGN.md · Servicio expandible): acordeón nativo, uno abierto a la vez
 * (atributo `name`), funciona sin JavaScript. Al abrirse, la ilustración pasa sola de "Antes" a "Después".
 */
export function ServiceCard({
  item,
  index,
  labels,
  caseHref,
}: {
  item: Item;
  index: number;
  labels: Dict["services"]["labels"];
  caseHref?: string;
}) {
  const [ordered, setOrdered] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const onToggle = (e: React.SyntheticEvent<HTMLDetailsElement>) => {
    window.clearTimeout(timer.current);
    setOrdered(false);
    if (e.currentTarget.open) timer.current = window.setTimeout(() => setOrdered(true), 650);
  };

  return (
    <details name="servicios" onToggle={onToggle} data-reveal style={{ ["--d" as string]: index }} className="faq card group overflow-hidden">
      <summary className="flex cursor-pointer list-none items-center gap-4 p-6 md:gap-6 md:p-8 [&::-webkit-details-marker]:hidden">
        <span className="mono w-6 flex-none self-start pt-1.5 text-sm text-ink-mute md:pt-2.5">0{index + 1}</span>
        <div className="min-w-0 flex-1">
          <h3 className="text-2xl font-semibold tracking-[-0.03em] md:text-[2rem]">{item.title}</h3>
          <p className="mt-1 text-ink-soft md:text-lg">{item.line}</p>
        </div>
        <span
          aria-hidden
          className="inline-flex h-10 min-w-10 flex-none items-center justify-center gap-2 rounded-full border border-line-strong px-3 text-sm font-medium transition-colors duration-300 group-hover:border-ink group-open:border-transparent group-open:bg-ink group-open:text-bg sm:px-4"
        >
          <span className="hidden sm:inline group-open:sm:hidden">{labels.more}</span>
          <span className="hidden group-open:sm:inline">{labels.less}</span>
          <span className="relative flex h-3.5 w-3.5 items-center justify-center">
            <span className="absolute h-[1.75px] w-3.5 bg-current" />
            <span className="absolute h-3.5 w-[1.75px] bg-current transition-transform duration-300 group-open:rotate-90 group-open:scale-0" />
          </span>
        </span>
      </summary>

      <div className="faq-body">
        <div className="grid gap-8 border-t border-line p-6 md:p-8 lg:grid-cols-[1fr_1.15fr] lg:gap-12">
          <div className="flex flex-col gap-5">
            <div
              className={`relative aspect-[16/9] overflow-hidden rounded-[14px] border bg-sand p-4 transition-colors duration-700 ${
                ordered ? "border-line" : "border-dashed border-line-strong"
              }`}
            >
              <ServiceVisual id={item.id} ordered={ordered} />
              <span
                aria-hidden
                className={`absolute left-3 top-3 rounded-full px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider transition-colors duration-500 ${
                  ordered ? "bg-ink text-bg" : "bg-alba-2 text-on-alba-2"
                }`}
              >
                {ordered ? labels.after : labels.before}
              </span>
            </div>
            <div className="rounded-[14px] bg-sand p-5">
              <h4 className="kicker">{labels.example}</h4>
              <p className="mt-2 leading-relaxed">{item.example.text}</p>
              {caseHref && (
                <a href={caseHref} className="link-u mt-3 inline-flex items-center gap-1.5 text-sm font-semibold">
                  {labels.seeCase} <span aria-hidden>→</span>
                </a>
              )}
            </div>
          </div>

          <div className="order-first flex flex-col gap-6 lg:order-none">
            <Block label={labels.what}>
              <p>{item.what}</p>
            </Block>
            <Block label={labels.why}>
              <p>{item.why}</p>
            </Block>
            <Block label={labels.edge}>
              <p className="font-medium text-ink">{item.edge}</p>
            </Block>
            <Block label={labels.includes}>
              <ul className="space-y-2">
                {item.includes.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-ink">
                    <span aria-hidden className="mt-1 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-ink text-[0.7rem] font-bold text-bg">
                      ✓
                    </span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </Block>
            <div>
              <h4 className="kicker">{labels.tools}</h4>
              <ul className="mt-3 flex flex-wrap gap-2">
                {item.tools.map((t) => (
                  <li key={t} className="chip">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </details>
  );
}
