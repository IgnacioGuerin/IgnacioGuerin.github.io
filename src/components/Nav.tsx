"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import type { Dict, Lang } from "@/content/types";
import { homePath } from "@/lib/site";

/** Traduce la ruta actual a su equivalente en el otro idioma. */
function switchPath(pathname: string, lang: Lang): string {
  if (lang === "es") {
    const m = pathname.match(/^\/proyectos\/([^/]+)/);
    return m ? `/en/projects/${m[1]}/` : "/en/";
  }
  const m = pathname.match(/^\/en\/projects\/([^/]+)/);
  return m ? `/proyectos/${m[1]}/` : "/";
}

export function Nav({ lang, nav }: { lang: Lang; nav: Dict["nav"] }) {
  const d = { nav };
  const pathname = usePathname() ?? homePath(lang);
  const home = homePath(lang);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const other = switchPath(pathname, lang);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
        open ? "bg-cream" : scrolled ? "bg-cream/85 shadow-[0_1px_0_var(--color-line)] backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <nav className="container-x flex h-16 items-center justify-between gap-4 md:h-[4.5rem]" aria-label="Principal">
        <a href={home} className="group flex items-center gap-2 font-display text-xl font-extrabold tracking-tight" aria-label={d.nav.home}>
          <span className="relative inline-block h-3 w-3 rounded-full bg-orange transition-transform duration-500 group-hover:scale-125" aria-hidden />
          Nacho Guerin
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {d.nav.links.map((l) => (
            <li key={l.href}>
              <a href={`${home}${l.href}`} className="rounded-full px-4 py-2 text-[0.95rem] font-semibold transition-colors hover:bg-sand">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={other}
            hrefLang={lang === "es" ? "en" : "es"}
            lang={lang === "es" ? "en" : "es"}
            aria-label={d.nav.switchAria}
            className="inline-flex h-11 min-w-11 items-center justify-center rounded-full border-2 border-ink px-3 text-sm font-bold transition-colors hover:bg-ink hover:text-cream"
          >
            {d.nav.switchShort}
          </a>
          <a href={`${home}#contacto`} className="btn btn-primary hidden !min-h-11 !py-2 sm:inline-flex">
            {d.nav.cta}
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-ink text-cream lg:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? d.nav.close : d.nav.menu}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden>
              <path
                d={open ? "M4 4l12 12M16 4L4 16" : "M3 6h14M3 14h14"}
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                className="transition-all duration-300"
              />
            </svg>
          </button>
        </div>
      </nav>

      <div
        id="menu-mobile"
        hidden={!open}
        className="container-x h-[calc(100dvh-4rem)] overflow-y-auto pb-10 pt-6 lg:hidden"
      >
        <ul className="flex flex-col gap-1">
          {d.nav.links.map((l) => (
            <li key={l.href}>
              <a
                href={`${home}${l.href}`}
                onClick={() => setOpen(false)}
                className="block border-b-2 border-line py-4 font-display text-4xl font-extrabold tracking-tight"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a href={`${home}#contacto`} onClick={() => setOpen(false)} className="btn btn-primary mt-8 w-full">
          {d.nav.cta}
        </a>
      </div>
    </header>
  );
}
