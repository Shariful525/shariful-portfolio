import { HomeNav } from "@/components/home/HomeNav";
import { Hero } from "@/components/home/Hero";
import { Intro } from "@/components/home/Intro";
import { SelectedWork } from "@/components/home/SelectedWork";
import { Expertise } from "@/components/home/Expertise";
import { Experience } from "@/components/home/Experience";
import { Contact } from "@/components/home/Contact";
import { SiteFooter } from "@/components/home/SiteFooter";
import { HomeMotion } from "@/components/home/HomeMotion";
import { PROJECTS } from "@/components/case/projects";
import { PERSON_ID, SITE_DESCRIPTION, SITE_URL, jsonLd, personJsonLd } from "@/lib/site";

/** ProfilePage + Person + WebSite, so search engines can tie the name to this site. */
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profile`,
      url: SITE_URL,
      name: "Shariful Islam — Full-Stack Developer",
      description: SITE_DESCRIPTION,
      inLanguage: "en",
      mainEntity: { "@id": PERSON_ID },
      hasPart: PROJECTS.map((p) => ({ "@id": `${SITE_URL}/work/${p.slug}#work` })),
    },
    personJsonLd(),
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Shariful Islam",
      publisher: { "@id": PERSON_ID },
      inLanguage: "en",
    },
  ],
};

/**
 * Homepage. Every section is a server component; the only client islands are
 * the navigation, the clock and the motion orchestrator (plus the global
 * smooth scroll and cursor in the root layout).
 */
export default function Home() {
  return (
    <div className="ed relative">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }} />
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-paper focus:px-4 focus:py-3 focus:text-ink"
      >
        Skip to content
      </a>
      <HomeNav />
      <main>
        <Hero />
        <Intro />
        <SelectedWork />
        <Expertise />
        <Experience />
        <Contact />
      </main>
      <SiteFooter />

      <HomeMotion />
    </div>
  );
}
