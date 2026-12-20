/**
 * Featured projects — shared by the homepage showcase and the /work case studies.
 *
 * Every fact is taken from the project repositories (schema, modules, routes,
 * package.json, git authorship) or from the product's own screenshots. Nothing
 * here is a metric, client claim or outcome that cannot be checked in the code.
 */

export type ProjectSlug = "dream-visa-consultancy" | "bd-commerce" | "gulshan-cafe-rms";
export type ProjectTheme = "sage" | "forest" | "clay";

export interface Project {
  slug: ProjectSlug;
  name: string;
  /** Short name for tight spots (next-project links, cursor labels). */
  short: string;
  kind: string;
  role: string;
  /** One-word role badge. */
  badge: "Full-stack" | "Frontend" | "Backend";
  summary: string;
  highlights: string[];
  stack: string[];
  theme: ProjectTheme;
  /** Case-study meta row. */
  facts: { label: string; value: string }[];
}

export const PROJECTS: Project[] = [
  {
    slug: "dream-visa-consultancy",
    name: "Dream Visa Consultancy",
    short: "Dream Visa",
    kind: "Visa consultancy platform",
    role: "Full-stack Developer",
    badge: "Full-stack",
    summary:
      "One API and three web panels that run a visa consultancy end to end: for its staff, its partner agencies and the students who apply.",
    highlights: [
      "Workflow templates snapshotted into each application's timeline",
      "Forms and document requirements defined as data",
      "Partner agencies with commission rules",
      "Invoices, payments and an audit log",
    ],
    stack: ["NestJS", "Prisma", "PostgreSQL", "Redis", "BullMQ", "MinIO", "Next.js"],
    theme: "sage",
    facts: [
      { label: "Role", value: "Full-stack Developer" },
      { label: "My part", value: "API + all three panels" },
      { label: "Surface", value: "Super admin · Partner · Student" },
      { label: "Data model", value: "45 Prisma models" },
    ],
  },
  {
    slug: "bd-commerce",
    name: "BD Commerce",
    short: "BD Commerce",
    kind: "Multi-tenant e-commerce SaaS",
    role: "Frontend Developer",
    badge: "Frontend",
    summary:
      "A SaaS that lets a merchant open an online store: a seller panel to run the business, and storefront themes for their customers.",
    highlights: [
      "Business dashboard and selling statistics",
      "Orders, customers and brands",
      "Product editor with variants",
      "Point-of-sale screen and storefront themes",
    ],
    stack: ["Next.js", "React", "TypeScript", "Redux Toolkit", "Tailwind CSS"],
    theme: "forest",
    facts: [
      { label: "Role", value: "Frontend Developer" },
      { label: "My part", value: "Frontend" },
      { label: "Surface", value: "Seller panel · POS · Storefront" },
      { label: "Built with", value: "Next.js · Redux Toolkit" },
    ],
  },
  {
    slug: "gulshan-cafe-rms",
    name: "Gulshan Cafe RMS",
    short: "Gulshan Cafe",
    kind: "Restaurant management system",
    role: "Backend Developer",
    badge: "Backend",
    summary:
      "The API behind Gulshan Cafe's restaurant system: orders from the POS, the floor and table QR codes, menus on in-store TV screens, and the cash ledger behind it all.",
    highlights: [
      "Order pipeline with a forward-only status machine",
      "Table occupancy kept in step with orders",
      "Cash ledger for sales, expenses and salaries",
      "Real-time notifications over Socket.IO",
    ],
    stack: ["NestJS", "Prisma", "PostgreSQL", "Redis", "BullMQ", "Socket.IO", "MinIO"],
    theme: "clay",
    facts: [
      { label: "Role", value: "Backend Developer" },
      { label: "My part", value: "The whole API" },
      { label: "Modules", value: "24 NestJS modules" },
      { label: "Data model", value: "29 Prisma models" },
    ],
  },
];

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);

export const nextProject = (slug: ProjectSlug) => {
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  return PROJECTS[(i + 1) % PROJECTS.length];
};
