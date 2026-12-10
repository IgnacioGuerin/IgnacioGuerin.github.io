import type { Metadata } from "next";
import type { ProjectSlug } from "@/content/types";
import { CaseStudy } from "@/components/pages/CaseStudy";
import { buildMetadata } from "@/lib/metadata";
import { getDict, PROJECT_SLUGS } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return PROJECT_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: ProjectSlug }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getDict("es").projects.items.find((x) => x.slug === slug)!;
  return buildMetadata("es", {
    esPath: `/proyectos/${slug}/`,
    enPath: `/en/projects/${slug}/`,
    title: `${p.name} · Caso de estudio · Nacho Guerin`,
    description: p.line,
  });
}

export default async function Page({ params }: { params: Promise<{ slug: ProjectSlug }> }) {
  const { slug } = await params;
  return <CaseStudy lang="es" slug={slug} />;
}
