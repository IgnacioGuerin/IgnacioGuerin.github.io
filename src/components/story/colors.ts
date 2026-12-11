import type { MilestoneKind } from "@/content/types";

/** Color de cada tipo de hito (siempre acompañado de texto, nunca como única señal). */
export const KIND_COLOR: Record<MilestoneKind, string> = {
  trabajo: "#558564",
  estudio: "#95f9e3",
  proyecto: "#49d49d",
  presente: "#49d49d",
};

/** Forma del punto por tipo, para que no dependa solo del color. */
export const KIND_SHAPE: Record<MilestoneKind, string> = {
  trabajo: "rounded-full",
  estudio: "rounded-[4px] rotate-45",
  proyecto: "rounded-[5px]",
  presente: "rounded-full",
};
