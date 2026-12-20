import { PROFILE, STACK_LAYERS } from "@/components/home/content";

/** Canonical origin. Set NEXT_PUBLIC_SITE_URL to the live domain in production. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://sharifulislam.dev").replace(/\/$/, "");

export const SITE_NAME = "Shariful Islam — Full-Stack Developer";

export const SITE_DESCRIPTION =
  "Shariful Islam is a Full-Stack Developer in Dhaka, Bangladesh, building scalable web applications with React, Next.js, TypeScript, Node.js, NestJS, PostgreSQL and MongoDB — from thoughtful interfaces to powerful backend systems, APIs and deployment.";

/** Search phrases this site should be relevant for. Every one is backed by the page content. */
export const SITE_KEYWORDS = [
  "Shariful Islam",
  "Shariful Islam developer",
  "Shariful Islam full-stack developer",
  "full-stack developer Bangladesh",
  "full-stack developer Dhaka",
  "web developer Bangladesh",
  "Next.js developer",
  "React developer",
  "TypeScript developer",
  "Node.js developer",
  "NestJS developer",
  "MERN stack developer",
  "PostgreSQL",
  "REST API development",
  "SaaS developer",
  "e-commerce developer",
  "frontend developer",
  "backend developer",
  "developer portfolio",
];

export const PERSON_ID = `${SITE_URL}/#person`;

/** Every tool named in the Technical Expertise section. */
const SKILLS = STACK_LAYERS.flatMap((l) => l.tools.map((t) => t.name));

/** schema.org Person for the homepage (and referenced by case studies). */
export function personJsonLd() {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: PROFILE.name,
    url: SITE_URL,
    image: `${SITE_URL}/images/shariful-hero.webp`,
    jobTitle: PROFILE.title,
    description:
      "Full-Stack Developer focused on building scalable web applications, solving real-world problems, and creating meaningful digital experiences.",
    email: `mailto:${PROFILE.email}`,
    worksFor: { "@type": "Organization", name: "ExpertSquad" },
    address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "BD" },
    knowsAbout: SKILLS,
    sameAs: [PROFILE.linkedin, PROFILE.github, PROFILE.npm],
  };
}

/** Serialises JSON-LD safely for a <script> tag (see Next's JSON-LD guide). */
export const jsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
