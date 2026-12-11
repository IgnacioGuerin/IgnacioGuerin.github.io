import type { Lang } from "@/content/types";
import { getDict, homePath, INSTAGRAM, LINKEDIN } from "@/lib/site";
import { Logo } from "./Nav";

export function Footer({ lang }: { lang: Lang }) {
  const d = getDict(lang);
  const home = homePath(lang);
  return (
    <footer className="border-t border-line bg-paper">
      <div className="container-x grid gap-12 py-14 md:grid-cols-[1.4fr_1fr_1fr] md:py-16">
        <div>
          <a href={home} aria-label={d.nav.home}>
            <Logo />
          </a>
          <p className="mt-4 max-w-sm text-ink-soft">{d.footer.tagline}</p>
        </div>
        <nav aria-label={d.footer.navTitle}>
          <h2 className="mb-4 text-sm font-semibold tracking-normal text-ink-mute">{d.footer.navTitle}</h2>
          <ul className="space-y-2.5">
            {d.nav.links.map((l) => (
              <li key={l.href}>
                <a className="link-u" href={l.href}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="mb-4 text-sm font-semibold tracking-normal text-ink-mute">{d.footer.contactTitle}</h2>
          <ul className="space-y-2.5">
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
      <div className="border-t border-line">
        <div className="container-x flex flex-col gap-2 py-6 text-sm text-ink-mute sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Nacho Guerin. {d.footer.rights}</p>
          <p>{d.footer.built}</p>
        </div>
      </div>
    </footer>
  );
}
