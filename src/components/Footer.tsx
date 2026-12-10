import type { Lang } from "@/content/types";
import { getDict, homePath, INSTAGRAM, LINKEDIN } from "@/lib/site";

export function Footer({ lang }: { lang: Lang }) {
  const d = getDict(lang);
  const home = homePath(lang);
  return (
    <footer className="on-dark bg-black text-cream">
      <div className="container-x grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr] md:py-20">
        <div>
          <a href={home} className="flex items-center gap-2 font-display text-3xl font-extrabold tracking-tight">
            <span className="h-3.5 w-3.5 rounded-full bg-orange" aria-hidden />
            Nacho Guerin
          </a>
          <p className="mt-4 max-w-sm text-cream/75">{d.footer.tagline}</p>
        </div>
        <nav aria-label={d.footer.navTitle}>
          <h2 className="mb-4 font-sans text-sm font-bold uppercase tracking-[0.08em] text-cream/70">{d.footer.navTitle}</h2>
          <ul className="space-y-2">
            {d.nav.links.map((l) => (
              <li key={l.href}>
                <a className="link-u" href={`${home}${l.href}`}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="mb-4 font-sans text-sm font-bold uppercase tracking-[0.08em] text-cream/70">{d.footer.contactTitle}</h2>
          <ul className="space-y-2">
            <li>
              <a className="link-u" href={`${home}#contacto`}>
                {d.nav.cta}
              </a>
            </li>
            <li>
              <a className="link-u" href={LINKEDIN} target="_blank" rel="noopener noreferrer me">
                LinkedIn ↗
              </a>
            </li>
            <li>
              <a className="link-u" href={INSTAGRAM} target="_blank" rel="noopener noreferrer me">
                Instagram ↗
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/15">
        <div className="container-x flex flex-col gap-2 py-6 text-sm text-cream/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Nacho Guerin. {d.footer.rights}</p>
          <p>{d.footer.built}</p>
        </div>
      </div>
    </footer>
  );
}
