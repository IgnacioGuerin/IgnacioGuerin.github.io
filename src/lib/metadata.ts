import type { Metadata, Viewport } from "next";
import type { Lang } from "@/content/types";
import { SITE_URL, getDict } from "./site";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fcf9f7" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0707" },
  ],
  width: "device-width",
  initialScale: 1,
};

/** Metadatos por página con hreflang ES/EN. */
export function buildMetadata(lang: Lang, opts: { esPath: string; enPath: string; title?: string; description?: string }): Metadata {
  const d = getDict(lang);
  const path = lang === "es" ? opts.esPath : opts.enPath;
  const title = opts.title ?? d.meta.title;
  const description = opts.description ?? d.meta.description;
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    authors: [{ name: "Nacho Guerin" }],
    alternates: {
      canonical: path,
      languages: { es: opts.esPath, en: opts.enPath, "x-default": opts.esPath },
    },
    openGraph: {
      type: "website",
      url: path,
      siteName: "Nacho Guerin",
      title,
      description,
      locale: d.locale,
      alternateLocale: lang === "es" ? "en_US" : "es_AR",
      images: [{ url: d.meta.ogImage, width: 1200, height: 630, alt: d.meta.ogAlt }],
    },
    twitter: { card: "summary_large_image", title, description, images: [d.meta.ogImage] },
    icons: { icon: "/favicon.svg" },
    robots: { index: true, follow: true },
  };
}
