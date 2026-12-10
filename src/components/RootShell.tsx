import type { ReactNode } from "react";
import type { Lang } from "@/content/types";
import { display, sans } from "@/lib/fonts";
import { getDict } from "@/lib/site";
import { Nav } from "./Nav";
import { Footer } from "./Footer";
import { Reveal } from "./Reveal";
import { SmoothScroll } from "./SmoothScroll";
import "@/app/globals.css";

// Marca "js" antes del primer pintado para que las animaciones de entrada no parpadeen.
// Si en 4 s no arrancó React (por ejemplo, falló el bundle), muestra todo igual.
const bootScript = `document.documentElement.classList.add('js');setTimeout(function(){if(!window.__ngReady){document.documentElement.classList.remove('js')}},4000);`;

export function RootShell({ lang, children }: { lang: Lang; children: ReactNode }) {
  const d = getDict(lang);
  return (
    <html lang={lang} className={`${display.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-cream"
        >
          {d.nav.skip}
        </a>
        <Nav lang={lang} nav={d.nav} />
        <main id="contenido">{children}</main>
        <Footer lang={lang} />
        <Reveal />
        <SmoothScroll />
      </body>
    </html>
  );
}
