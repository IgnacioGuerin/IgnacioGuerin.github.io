import type { Metadata } from "next";
import { display, sans } from "@/lib/fonts";
import { es } from "@/content/es";
import { en } from "@/content/en";
import "./globals.css";

export const metadata: Metadata = {
  title: "404 · Nacho Guerin",
  robots: { index: false, follow: true },
  icons: { icon: "/favicon.svg" },
};

/** 404 bilingüe (el sitio tiene un layout raíz por idioma, así que esta página trae el suyo). */
export default function GlobalNotFound() {
  return (
    <html lang="es" className={`${display.variable} ${sans.variable}`}>
      <body>
        <main className="flex min-h-svh flex-col">
          <header className="container-x flex h-16 items-center md:h-[4.5rem]">
            <a href="/" className="flex items-center gap-2 font-display text-xl font-extrabold tracking-tight">
              <span className="inline-block h-3 w-3 rounded-full bg-orange" aria-hidden />
              Nacho Guerin
            </a>
          </header>
          <div className="container-x flex flex-1 flex-col justify-center py-16">
            <p className="font-display text-[clamp(6rem,24vw,14rem)] font-extrabold leading-none tracking-tight text-blue">404</p>
            <div className="mt-6 grid gap-10 md:grid-cols-2">
              <section>
                <h1 className="text-4xl font-extrabold md:text-5xl">{es.notFound.title}</h1>
                <p className="mt-3 text-lg text-ink-soft">{es.notFound.text}</p>
                <a href="/" className="btn btn-primary mt-6">
                  {es.notFound.back} <span aria-hidden>→</span>
                </a>
              </section>
              <section lang="en">
                <h2 className="text-4xl font-extrabold md:text-5xl">{en.notFound.title}</h2>
                <p className="mt-3 text-lg text-ink-soft">{en.notFound.text}</p>
                <a href="/en/" className="btn btn-outline mt-6">
                  {en.notFound.back} <span aria-hidden>→</span>
                </a>
              </section>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
