"use client";

import { useEffect } from "react";

/** Scroll suave con Lenis, solo si la persona no pidió movimiento reducido. Se carga diferido. */
export function SmoothScroll() {
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;
    let destroy: (() => void) | undefined;
    let cancelled = false;
    const start = async () => {
      const { default: Lenis } = await import("lenis");
      if (cancelled) return;
      const lenis = new Lenis({ anchors: { offset: -80 }, lerp: 0.12 });
      let raf = 0;
      const loop = (t: number) => {
        lenis.raf(t);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
      destroy = () => {
        cancelAnimationFrame(raf);
        lenis.destroy();
      };
    };
    // Arranca cuando el navegador está libre, para no competir con la carga inicial.
    const id = setTimeout(() => void start(), 1200);
    return () => {
      cancelled = true;
      clearTimeout(id);
      destroy?.();
    };
  }, []);
  return null;
}
