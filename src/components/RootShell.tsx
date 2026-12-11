import type { ReactNode } from "react";
import type { Lang } from "@/content/types";
import { mono, sans } from "@/lib/fonts";
import { getDict } from "@/lib/site";
import { Nav } from "./Nav";
import { Footer } from "./Footer";
import { Reveal } from "./Reveal";
import { SmoothScroll } from "./SmoothScroll";
import "@/app/globals.css";

// Antes del primer pintado: 1) tema (elección guardada o el del sistema), para que no parpadee;
// 2) clase "js" para las animaciones de entrada. Si en 4 s no arrancó React, muestra todo igual.
export const bootScript = `(function(){var d=document.documentElement;try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}d.setAttribute('data-theme',t)}catch(e){}d.classList.add('js');setTimeout(function(){if(!window.__ngReady){d.classList.remove('js')}},4000)})();`;

export function RootShell({ lang, children }: { lang: Lang; children: ReactNode }) {
  const d = getDict(lang);
  return (
    <html lang={lang} className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-bg"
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
