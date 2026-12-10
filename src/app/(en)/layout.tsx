import type { ReactNode } from "react";
import { RootShell } from "@/components/RootShell";
export { viewport } from "@/lib/metadata";

export default function EnLayout({ children }: { children: ReactNode }) {
  return <RootShell lang="en">{children}</RootShell>;
}
