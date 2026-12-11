import type { MilestoneKind } from "@/content/types";

/** Color de cada tipo de hito: todo en tinta (la forma manda, DESIGN.md · Señales);
 *  solo el presente va en acento, porque es "lo que está pasando ahora". */
export const KIND_COLOR: Record<MilestoneKind, string> = {
  trabajo: "var(--fg)",
  estudio: "var(--fg)",
  proyecto: "var(--fg)",
  presente: "var(--accent)",
};

/** Forma del punto por tipo, para que no dependa del color. */
export const KIND_SHAPE: Record<MilestoneKind, string> = {
  trabajo: "rounded-full",
  estudio: "rounded-[2px] rotate-45",
  proyecto: "rounded-[3px]",
  presente: "rounded-full",
};
