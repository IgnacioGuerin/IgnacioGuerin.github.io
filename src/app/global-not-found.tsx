import type { Metadata } from "next";
import { mono, sans } from "@/lib/fonts";
import { es } from "@/content/es";
import { en } from "@/content/en";
import { Logo } from "@/components/Nav";
import { bootScript } from "@/components/RootShell";
import "./globals.css";

export const metadata: Metadata = {
  title: "404 · Nacho Guerin",
  robots: { index: false, follow: true },
  icons: { icon: "/favicon.svg" },
};

/** 404 bilingüe (el sitio tiene un layout raíz por idioma, así que esta página trae el suyo). */
export default function GlobalNotFound() {
  return (
    <html lang="es" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <main className="flex min-h-svh flex-col">
          <header className="container-x flex h-14 items-center md:h-[3.75rem]">
            <a href="/" aria-label={es.nav.home}>
              <Logo />
            </a>
          </header>
          <div className="container-x flex flex-1 flex-col justify-center py-16">
            <p className="mono text-[clamp(6rem,22vw,12rem)] font-medium leading-none tracking-[-0.05em]">404</p>
            <div className="mt-6 grid gap-10 md:grid-cols-2">
              <section>
                <h1 className="text-3xl font-semibold tracking-[-0.03em] md:text-4xl">{es.notFound.title}</h1>
                <p className="lead mt-3">{es.notFound.text}</p>
                <a href="/" className="btn btn-primary mt-6">
                  {es.notFound.back} <span aria-hidden>→</span>
                </a>
              </section>
              <section lang="en">
                <h2 className="text-3xl font-semibold tracking-[-0.03em] md:text-4xl">{en.notFound.title}</h2>
                <p className="lead mt-3">{en.notFound.text}</p>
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
