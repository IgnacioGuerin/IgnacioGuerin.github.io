"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import type { Dict, Lang } from "@/content/types";
import { homePath } from "@/lib/site";
import { Mark } from "./Mark";
import { ThemeToggle } from "./ThemeToggle";

/** Traduce la ruta actual a su equivalente en el otro idioma. */
function switchPath(pathname: string, lang: Lang): string {
  if (lang === "es") {
    if (pathname.startsWith("/sobre-mi")) return "/en/about/";
    const m = pathname.match(/^\/proyectos\/([^/]+)/);
    return m ? `/en/projects/${m[1]}/` : "/en/";
  }
  if (pathname.startsWith("/en/about")) return "/sobre-mi/";
  const m = pathname.match(/^\/en\/projects\/([^/]+)/);
  return m ? `/proyectos/${m[1]}/` : "/";
}

export function Logo() {
  return (
    <span className="flex items-center gap-2.5 text-[1.0625rem] font-semibold tracking-[-0.035em]">
      <Mark className="h-5 w-5 flex-none" />
      Nacho Guerin
    </span>
  );
}

export function Nav({ lang, nav }: { lang: Lang; nav: Dict["nav"] }) {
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
  const isCurrent = (href: string) => !href.includes("#") && pathname.startsWith(href.replace(/\/$/, ""));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ${
        open ? "border-line bg-bg" : scrolled ? "border-line bg-[var(--glass)] backdrop-blur-xl backdrop-saturate-150" : "border-transparent bg-transparent"
      }`}
    >
      <nav className="container-x flex h-14 items-center justify-between gap-4 md:h-[3.75rem]" aria-label={lang === "es" ? "Principal" : "Main"}>
        <a href={home} aria-label={nav.home}>
          <Logo />
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {nav.links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                aria-current={isCurrent(l.href) ? "page" : undefined}
                className="py-2 text-sm font-medium text-ink-soft transition-colors hover:text-ink aria-[current=page]:text-ink"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle toDark={nav.themeToDark} toLight={nav.themeToLight} />
          <a
            href={other}
            hrefLang={lang === "es" ? "en" : "es"}
            lang={lang === "es" ? "en" : "es"}
            aria-label={nav.switchAria}
            className="mono inline-flex h-11 min-w-11 items-center justify-center rounded-full px-2 text-xs font-medium text-ink-mute transition-colors hover:text-ink"
          >
            {nav.switchShort}
          </a>
                    <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line-strong text-ink lg:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? nav.close : nav.menu}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden>
              <path
                d={open ? "M4 4l12 12M16 4L4 16" : "M3 6h14M3 14h14"}
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                className="transition-all duration-300"
              />
            </svg>
          </button>
        </div>
      </nav>

      <div id="menu-mobile" hidden={!open} className="container-x h-[calc(100dvh-3.5rem)] overflow-y-auto pb-10 pt-6 lg:hidden">
        <ul className="flex flex-col">
          {nav.links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                aria-current={isCurrent(l.href) ? "page" : undefined}
                className="flex items-center justify-between border-b border-line py-4 text-3xl font-semibold tracking-[-0.03em]"
              >
                {l.label}
                <span aria-hidden className="text-xl text-ink-mute">→</span>
              </a>
            </li>
          ))}
        </ul>
        <a href={`${home}#contacto`} onClick={() => setOpen(false)} className="btn btn-primary btn-lg mt-8 w-full">
          {nav.cta}
        </a>
      </div>
    </header>
  );
}
