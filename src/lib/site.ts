import { es } from "@/content/es";
import { en } from "@/content/en";
import type { Dict, Lang, ProjectSlug } from "@/content/types";

export const SITE_URL = "https://ignacioguerin.github.io";
export const LINKEDIN = "https://www.linkedin.com/in/ignacio-guerin-austral/";
export const INSTAGRAM = "https://www.instagram.com/nachoguerin/";

export const dicts: Record<Lang, Dict> = { es, en };
export const getDict = (lang: Lang): Dict => dicts[lang];

/** Ruta de la home por idioma. */
export const homePath = (lang: Lang) => (lang === "es" ? "/" : "/en/");

/** Ruta de un caso de estudio por idioma. */
export const projectPath = (lang: Lang, slug: ProjectSlug) =>
  lang === "es" ? `/proyectos/${slug}/` : `/en/projects/${slug}/`;

export const otherLang = (lang: Lang): Lang => (lang === "es" ? "en" : "es");

export const PROJECT_SLUGS: ProjectSlug[] = ["mozart", "argos", "toolflip", "iron-horse"];

/** Ruta de "Sobre mí" por idioma. */
export const aboutPath = (lang: Lang) => (lang === "es" ? "/sobre-mi/" : "/en/about/");
