import type { ReactNode } from "react";
import { RootShell } from "@/components/RootShell";
export { viewport } from "@/lib/metadata";

export default function EsLayout({ children }: { children: ReactNode }) {
  return <RootShell lang="es">{children}</RootShell>;
}
