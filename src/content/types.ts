export type Lang = "es" | "en";
export type MilestoneKind = "vida" | "trabajo" | "estudio" | "proyecto" | "deporte" | "valores" | "presente" | "futuro";
export type ValueId = "burbuja" | "constancia" | "equipo" | "medir";
export type ServiceId = "web" | "martech" | "datos" | "ia";
export type ProjectSlug = "mozart" | "argos" | "toolflip" | "iron-horse";

export interface Milestone {
  id: string;
  /** Texto de fecha tal como se muestra. Vacío si falta el dato (TODO(nacho)). */
  date: string;
  /** Año para el contador fijo. null si falta el dato. */
  year: number | null;
  kind: MilestoneKind;
  value: ValueId;
  title: string;
  text: string;
  /** km corridos en competencia (suma al contador). */
  km?: number;
  special?: "tsp" | "here" | "goals";
  link?: ProjectSlug;
}

export interface Project {
  slug: ProjectSlug;
  name: string;
  tag: string;
  period: string;
  status: string;
  line: string;
  client: string;
  problem: string;
  solution: string[];
  results: string[];
  stack: string[];
  extraLink?: { href: string; label: string };
}

export interface Dict {
  lang: Lang;
  locale: string;
  meta: { title: string; description: string; ogImage: string; ogAlt: string };
  nav: {
    skip: string;
    home: string;
    links: { href: string; label: string }[];
    cta: string;
    menu: string;
    close: string;
    switchLabel: string;
    switchShort: string;
    switchAria: string;
  };
  hero: {
    eyebrow: string;
    titleA: string;
    titleB: string;
    subtitle: string;
    primary: string;
    secondary: string;
    photoAlt: string;
    toolsLabel: string;
    badge: string;
  };
  steps: { kicker: string; title: string; intro: string; items: { title: string; text: string }[] };
  services: {
    kicker: string;
    title: string;
    intro: string;
    before: string;
    after: string;
    toggleAria: string;
    items: { id: ServiceId; title: string; line: string; before: string[]; after: string[]; tools: string[] }[];
  };
  story: {
    kicker: string;
    title: string;
    intro: string;
    yearLabel: string;
    kmLabel: string;
    kmHint: string;
    here: string;
    next: string;
    seeProject: string;
    legend: Record<"vida" | "trabajo" | "estudio" | "proyecto" | "deporte" | "valores", string>;
    tsp: { from: string; to: string; team: string; mine: string; aria: string };
    elevationAria: string;
    milestones: Milestone[];
  };
  values: { kicker: string; title: string; lifeLabel: string; workLabel: string; items: { id: ValueId; title: string; life: string; work: string }[] };
  projects: {
    kicker: string;
    title: string;
    intro: string;
    more: string;
    demo: string;
    statusLabel: string;
    stackLabel: string;
    items: Project[];
    demos: {
      mozart: { chatTitle: string; message: string; parsed: string; confirm: string; cancel: string; recorded: string; ledger: string; balances: string; boxUsd: string; boxArs: string; opBuy: string; keys: [string, string, string, string]; typeValue: string };
      argos: { inbox: string; match: string; load: string; processed: string; kinds: string[]; matched: string; loaded: string; deadline: string; night: string };
      toolflip: { title: string; purchase: string; works: string; resale: string; months: string; invest: string; profit: string; roi: string; annual: string; ceiling: string; verdictLabel: string; verdict: { good: string; fair: string; bad: string }; note: string };
      ironhorse: { chart: string; rsi: string; signal: string; aiTitle: string; aiText: string; aiNote: string };
    };
    caseLabels: { back: string; client: string; problem: string; solution: string; results: string; period: string; next: string; cta: string };
  };
  numbers: { kicker: string; title: string; note: string; items: { value: number; prefix: string; suffix: string; label: string }[] };
  process: { kicker: string; title: string; intro: string; items: { title: string; text: string }[] };
  faq: { kicker: string; title: string; items: { q: string; a: string }[] };
  contact: {
    kicker: string;
    title: string;
    text: string;
    whatsapp: string;
    email: string;
    linkedin: string;
    waMessage: string;
    emailSubject: string;
    noscript: string;
  };
  footer: { tagline: string; navTitle: string; contactTitle: string; rights: string; built: string; top: string };
  notFound: { title: string; text: string; back: string };
}
