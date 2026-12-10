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
  const p = getDict("en").projects.items.find((x) => x.slug === slug)!;
  return buildMetadata("en", {
    esPath: `/proyectos/${slug}/`,
    enPath: `/en/projects/${slug}/`,
    title: `${p.name} · Case study · Nacho Guerin`,
    description: p.line,
  });
}

export default async function Page({ params }: { params: Promise<{ slug: ProjectSlug }> }) {
  const { slug } = await params;
  return <CaseStudy lang="en" slug={slug} />;
}
