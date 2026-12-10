import { Home } from "@/components/pages/Home";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("es", { esPath: "/", enPath: "/en/" });

export default function Page() {
  return <Home lang="es" />;
}
