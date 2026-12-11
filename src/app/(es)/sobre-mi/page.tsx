import { About } from "@/components/pages/About";
import { buildMetadata } from "@/lib/metadata";
import { getDict } from "@/lib/site";

const m = getDict("es").about.meta;
export const metadata = buildMetadata("es", { esPath: "/sobre-mi/", enPath: "/en/about/", title: m.title, description: m.description });

export default function Page() {
  return <About lang="es" />;
}
