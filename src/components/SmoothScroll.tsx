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
    // Arranca con la primera interacción (rueda, touch o teclado): no suma trabajo a la carga inicial.
    const events = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
    const kick = () => {
      events.forEach((ev) => window.removeEventListener(ev, kick));
      void start();
    };
    events.forEach((ev) => window.addEventListener(ev, kick, { passive: true, once: true }));
    return () => {
      cancelled = true;
      events.forEach((ev) => window.removeEventListener(ev, kick));
      destroy?.();
    };
  }, []);
  return null;
}
