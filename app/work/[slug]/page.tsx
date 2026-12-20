import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { HomeNav } from "@/components/home/HomeNav";
import { SiteFooter } from "@/components/home/SiteFooter";
import { CaseHero, CaseNotes, CaseOverview, NextProject } from "@/components/case/CaseSections";
import { CaseMotion } from "@/components/case/CaseMotion";
import { DreamVisaFlow } from "@/components/case/signature/DreamVisaFlow";
import { BdGallery } from "@/components/case/signature/BdGallery";
import { RmsPipeline } from "@/components/case/signature/RmsPipeline";
import { PROJECTS, getProject, nextProject, type ProjectSlug } from "@/components/case/projects";
import { STUDIES } from "@/components/case/studies";
import { PERSON_ID, SITE_URL, jsonLd, personJsonLd } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

// Only the three featured projects have pages; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Case study not found" };
  const title = `${project.name} — ${project.kind} case study`;
  return {
    title,
    description: `${project.summary} ${project.role} work by Shariful Islam.`,
    keywords: [project.name, project.kind, ...project.stack, "Shariful Islam", "case study", `${project.badge} developer`],
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: `${title} · Shariful Islam`,
      description: project.summary,
      type: "article",
      url: `/work/${project.slug}`,
      authors: ["Shariful Islam"],
    },
    twitter: { card: "summary_large_image", title: `${title} · Shariful Islam`, description: project.summary },
  };
}

const SIGNATURE: Record<ProjectSlug, () => React.JSX.Element> = {
  "dream-visa-consultancy": DreamVisaFlow,
  "bd-commerce": BdGallery,
  "gulshan-cafe-rms": RmsPipeline,
};

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const study = STUDIES[project.slug];
  const Signature = SIGNATURE[project.slug];

  const url = `${SITE_URL}/work/${project.slug}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${url}#work`,
        url,
        name: project.name,
        headline: `${project.name} — ${project.kind}`,
        description: project.summary,
        genre: project.kind,
        keywords: project.stack.join(", "),
        inLanguage: "en",
        image: `${url}/opengraph-image`,
        author: { "@id": PERSON_ID },
        creator: { "@id": PERSON_ID },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Work", item: `${SITE_URL}/#work` },
          { "@type": "ListItem", position: 3, name: project.name, item: url },
        ],
      },
      personJsonLd(),
    ],
  };

  return (
    <div className="ed relative">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }} />
      <a
        href="#overview"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-paper focus:px-4 focus:py-3 focus:text-ink"
      >
        Skip to content
      </a>
      <HomeNav base="/" />
      <main>
        <CaseHero project={project} study={study} />
        <CaseOverview study={study} />
        <Signature />
        <CaseNotes study={study} />
        <NextProject project={nextProject(project.slug)} />
      </main>
      <SiteFooter base="/" />

      <CaseMotion />
    </div>
  );
}
