"use client";

import { useEffect } from "react";
import type Lenis from "lenis";

const OFFSET = 88; // alto del nav + aire (igual que scroll-padding-top en globals.css)

type W = Window & { __lenis?: Lenis };

/**
 * Scroll suave con Lenis (solo sin prefers-reduced-motion; arranca con la primera interacción)
 * y navegación por anclas propia: desplaza, y al llegar vuelve a medir y corrige, porque las
 * secciones con content-visibility cambian de alto al dibujarse.
 */
export function SmoothScroll() {
  useEffect(() => {
    const w = window as W;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let destroy: (() => void) | undefined;
    let cancelled = false;

    const start = async () => {
      const { default: LenisCtor } = await import("lenis");
      if (cancelled || w.__lenis) return;
      const lenis = new LenisCtor({ lerp: 0.12 });
      w.__lenis = lenis;
      let raf = 0;
      const loop = (t: number) => {
        lenis.raf(t);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
      destroy = () => {
        cancelAnimationFrame(raf);
        lenis.destroy();
        w.__lenis = undefined;
      };
    };

    const events = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
    const kick = () => {
      events.forEach((ev) => window.removeEventListener(ev, kick));
      void start();
    };
    if (!reduce) events.forEach((ev) => window.addEventListener(ev, kick, { passive: true, once: true }));

    // ── Anclas ──
    const targetY = (el: HTMLElement) => el.getBoundingClientRect().top + window.scrollY - OFFSET;
    const go = (el: HTMLElement, attempt = 0) => {
      const y = targetY(el);
      const done = () => {
        // Corrige si el destino se movió mientras se dibujaban las secciones.
        if (attempt < 3 && Math.abs(el.getBoundingClientRect().top - OFFSET) > 4) go(el, attempt + 1);
      };
      const lenis = w.__lenis;
      if (lenis && !reduce) {
        lenis.scrollTo(y, { duration: attempt ? 0.45 : 1.1, onComplete: () => setTimeout(done, 60) });
      } else {
        window.scrollTo({ top: y, behavior: reduce || attempt ? "auto" : "smooth" });
        setTimeout(done, attempt ? 120 : 900);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest?.("a[href*='#']") as HTMLAnchorElement | null;
      if (!a) return;
      const url = new URL(a.href, location.href);
      if (url.pathname !== location.pathname || !url.hash) return;
      const el = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!el) return;
      e.preventDefault();
      history.pushState(null, "", url.hash);
      // Espera un frame para que se cierre el menú mobile y se libere el scroll.
      setTimeout(() => {
        go(el);
        el.setAttribute("tabindex", "-1");
        el.focus({ preventScroll: true });
      }, 60);
    };
    document.addEventListener("click", onClick);

    return () => {
      cancelled = true;
      events.forEach((ev) => window.removeEventListener(ev, kick));
      document.removeEventListener("click", onClick);
      destroy?.();
    };
  }, []);
  return null;
}
