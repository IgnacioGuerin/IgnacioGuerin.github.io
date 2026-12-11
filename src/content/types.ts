export type Lang = "es" | "en";
export type MilestoneKind = "trabajo" | "estudio" | "proyecto" | "presente";
export type ServiceId = "automatizacion" | "agentes" | "geo" | "datos" | "medicion";
export type ProjectSlug = "mozart" | "argos" | "toolflip" | "iron-horse";

export interface Milestone {
  id: string;
  /** Texto de fecha tal como se muestra. */
  date: string;
  /** Año para el contador fijo. */
  year: number;
  kind: MilestoneKind;
  title: string;
  text: string;
  special?: "here";
  /** Caso de estudio relacionado. */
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
    themeToDark: string;
    themeToLight: string;
  };
  hero: {
    eyebrow: string;
    titleA: string;
    titleB: string;
    subtitle: string;
    primary: string;
    secondary: string;
    /** Diagrama del hero: de lo disperso a lo que queda funcionando. */
    flow: {
      summary: string;
      before: string;
      work: string;
      after: string;
      inputs: [string, string, string, string];
      inputsShort: [string, string, string, string];
      hub: string;
      /** Salidas: los servicios en palabras simples; la de tiempo lleva el dato en mono. */
      outputs: { label: string; data?: string; time?: boolean }[];
      projects: string;
      projectsLabel: string;
    };
  };
  services: {
    kicker: string;
    title: string;
    intro: string;
    /** Etiquetas del acordeón (iguales para todos los servicios). */
    labels: {
      more: string;
      less: string;
      what: string;
      why: string;
      edge: string;
      includes: string;
      example: string;
      seeCase: string;
      tools: string;
      before: string;
      after: string;
    };
    items: {
      id: ServiceId;
      title: string;
      /** Una línea simple, para quien no sabe de tecnología. */
      line: string;
      what: string;
      why: string;
      edge: string;
      includes: string[];
      /** Ejemplo de un proyecto propio (sin inventar datos). */
      example: { text: string; project?: ProjectSlug };
      tools: string[];
    }[];
  };
  about: {
    meta: { title: string; description: string };
    kicker: string;
    title: string;
    intro: string[];
    photoAlt: string;
    facts: { label: string; value: string }[];
    timeline: {
      kicker: string;
      title: string;
      intro: string;
      yearLabel: string;
      here: string;
      seeProject: string;
      legend: Record<"trabajo" | "estudio" | "proyecto", string>;
      milestones: Milestone[];
    };
    skills: { kicker: string; title: string; groups: { title: string; items: string[] }[] };
  };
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
  impact: {
    kicker: string;
    title: string;
    intro: string;
    items: { value: number; prefix: string; suffix: string; label: string; project: string }[];
    hours: {
      title: string;
      intro: string;
      manualLabel: string;
      autoLabel: string;
      unit: string;
      rows: { project: string; task: string; period: string; manualMin: number; manualMax: number; manualText: string; autoText: string }[];
      totalValue: string;
      totalLabel: string;
      note: string;
    };
  };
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
