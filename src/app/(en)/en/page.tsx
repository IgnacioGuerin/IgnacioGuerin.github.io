import { Home } from "@/components/pages/Home";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("en", { esPath: "/", enPath: "/en/" });

export default function Page() {
  return <Home lang="en" />;
}
