/**
 * Homepage content. Every fact here is sourced from Shariful's resume (Nov 2026),
 * the existing portfolio data (data/*.ts) or the project repositories themselves.
 * Do not add metrics, clients or testimonials that cannot be verified.
 */

export const PROFILE = {
  name: "Shariful Islam",
  title: "Full-Stack Developer",
  location: "Dhaka, Bangladesh",
  timezone: "Asia/Dhaka",
  email: "sharifulafsar@outlook.com",
  linkedin: "https://www.linkedin.com/in/shariful-islam-729358194",
  github: "https://github.com/Shariful525",
  npm: "https://www.npmjs.com/package/@sharifulislamafsar/multi-range-slider",
  /** Résumé on Google Drive (opens in Google Docs). */
  resume: "https://docs.google.com/document/d/1ix1mqsIiGhj6Z6uLWYxPfONDscRFMCaq",
} as const;

export const NAV_LINKS = [
  { id: "work", label: "Work", index: "01" },
  { id: "about", label: "About", index: "02" },
  { id: "experience", label: "Experience", index: "03" },
  { id: "contact", label: "Contact", index: "04" },
] as const;

export type ImageReveal = "up" | "left" | "center" | "diagonal";

/**
 * Technical expertise as layers of one product, from the surface down.
 * Tool lists come from the resume; "usedIn" only names featured projects
 * whose code was checked for that tool (package.json / infra folders).
 */
export type ToolIcon =
  | "html"
  | "css"
  | "tailwind"
  | "react"
  | "next"
  | "ts"
  | "js"
  | "node"
  | "nest"
  | "express"
  | "postgres"
  | "mongo"
  | "prisma"
  | "redis"
  | "docker"
  | "linux"
  | "nginx"
  | "minio"
  | "git"
  | "github"
  | "api"
  | "postman";

export type LayerTone = "paper" | "sand" | "clay" | "sage" | "stone" | "charcoal";

export interface StackLayer {
  key: string;
  label: string;
  /** Short word printed on the slab. */
  slab: string;
  blurb: string;
  tone: LayerTone;
  tools: { name: string; icon: ToolIcon; usedIn?: string[] }[];
}

const DV = "Dream Visa";
const BD = "BD Commerce";
const GC = "Gulshan Cafe";

export const STACK_LAYERS: StackLayer[] = [
  {
    key: "ui",
    label: "UI Engineering",
    slab: "UI",
    blurb: "Semantic markup and styles that hold up on every screen size.",
    tone: "paper",
    tools: [
      { name: "HTML", icon: "html" },
      { name: "CSS", icon: "css" },
      { name: "Tailwind CSS", icon: "tailwind", usedIn: [DV, BD] },
    ],
  },
  {
    key: "frontend",
    label: "Frontend",
    slab: "APP",
    blurb: "Typed React and Next.js applications: routing, state and data on the client.",
    tone: "sand",
    tools: [
      { name: "React", icon: "react", usedIn: [DV, BD] },
      { name: "Next.js", icon: "next", usedIn: [DV, BD] },
      { name: "TypeScript", icon: "ts", usedIn: [DV, BD, GC] },
      { name: "JavaScript", icon: "js" },
    ],
  },
  {
    key: "backend",
    label: "Backend",
    slab: "API",
    blurb: "APIs, business rules and background jobs on Node.js, with NestJS or Express.",
    tone: "clay",
    tools: [
      { name: "Node.js", icon: "node", usedIn: [DV, GC] },
      { name: "NestJS", icon: "nest", usedIn: [DV, GC] },
      { name: "Express.js", icon: "express" },
    ],
  },
  {
    key: "database",
    label: "Database",
    slab: "DATA",
    blurb: "Relational and document data, modelled with Prisma, with Redis behind the job queues.",
    tone: "sage",
    tools: [
      { name: "PostgreSQL", icon: "postgres", usedIn: [DV, GC] },
      { name: "Prisma", icon: "prisma", usedIn: [DV, GC] },
      { name: "Redis", icon: "redis", usedIn: [DV, GC] },
      { name: "MongoDB", icon: "mongo" },
    ],
  },
  {
    key: "infra",
    label: "Infrastructure",
    slab: "OPS",
    blurb: "Containers on Linux servers, behind Nginx, with S3-compatible object storage.",
    tone: "stone",
    tools: [
      { name: "Docker", icon: "docker", usedIn: [DV, GC] },
      { name: "Nginx", icon: "nginx", usedIn: [DV, GC] },
      { name: "MinIO", icon: "minio", usedIn: [DV, GC] },
      { name: "Linux VPS", icon: "linux" },
    ],
  },
  {
    key: "workflow",
    label: "Workflow",
    slab: "GIT",
    blurb: "Version control, REST API design, and endpoints tested in Postman.",
    tone: "charcoal",
    tools: [
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "REST APIs", icon: "api" },
      { name: "Postman", icon: "postman" },
    ],
  },
];

export type CapabilityIcon =
  | "frontend"
  | "backend"
  | "database"
  | "api"
  | "auth"
  | "commerce"
  | "saas"
  | "deploy";

export interface Capability {
  title: string;
  blurb: string;
  tags: string[];
  icon: CapabilityIcon;
}

/** Areas of work. Blurbs only restate the stack and project work listed elsewhere on the page. */
export const CAPABILITIES: Capability[] = [
  {
    title: "Frontend engineering",
    blurb: "Responsive, accessible interfaces built with React and Next.js, typed end to end.",
    tags: ["React", "Next.js", "TypeScript", "Tailwind"],
    icon: "frontend",
  },
  {
    title: "Backend development",
    blurb: "Business logic and services on Node.js, Express and NestJS.",
    tags: ["Node.js", "Express", "NestJS"],
    icon: "backend",
  },
  {
    title: "Database design",
    blurb: "Schemas, relations and queries shaped around how the product is used.",
    tags: ["PostgreSQL", "MongoDB", "Prisma", "Mongoose"],
    icon: "database",
  },
  {
    title: "API architecture",
    blurb: "REST APIs with clear resources and predictable contracts.",
    tags: ["REST", "Postman"],
    icon: "api",
  },
  {
    title: "Authentication & authorization",
    blurb: "Sign-in, roles and access control for multi-user products.",
    tags: ["Sessions", "Roles", "Access control"],
    icon: "auth",
  },
  {
    title: "E-commerce applications",
    blurb: "Storefronts, product variants, inventory, orders and point-of-sale workflows.",
    tags: ["Storefront", "Inventory", "POS"],
    icon: "commerce",
  },
  {
    title: "SaaS applications",
    blurb: "Tenant-aware platforms with a dashboard for every business.",
    tags: ["Multi-tenant", "Dashboards"],
    icon: "saas",
  },
  {
    title: "Deployment & infrastructure",
    blurb: "Containerised apps shipped to Linux servers behind Nginx, with object storage.",
    tags: ["Docker", "Nginx", "Linux VPS", "MinIO"],
    icon: "deploy",
  },
];

/**
 * Career at ExpertSquad, one role per step. Years come from the LinkedIn
 * profile export; the project placement comes from git history (BD Commerce
 * frontends Apr 2025 – Feb 2026; Dream Visa and RMS Aug – Nov 2026).
 */
export type StepLayer = "UI" | "APP" | "API" | "DATA" | "OPS";

export interface CareerStep {
  from: string;
  to: string;
  span: string;
  role: string;
  company: string;
  track: string;
  summary: string;
  points: string[];
  layers: StepLayer[];
  projects?: { name: string; href: string }[];
  current?: boolean;
  tone: "white" | "sand" | "ink";
}

export const CAREER: CareerStep[] = [
  {
    from: "2022",
    to: "2024",
    span: "2 years",
    role: "Junior Web Developer",
    company: "ExpertSquad",
    track: "Frontend",
    summary: "Where it started: the screens people actually use, built in React and JavaScript.",
    points: [
      "Responsive interfaces built from design files",
      "Reusable components, forms and validation",
      "Screens wired to the backend team's REST APIs",
    ],
    layers: ["UI", "APP"],
    tone: "white",
  },
  {
    from: "2024",
    to: "2026",
    span: "1 year 4 months",
    role: "Senior Lead Frontend Developer",
    company: "ExpertSquad",
    track: "Frontend lead",
    summary: "The frontend of BD Commerce, a multi-tenant e-commerce SaaS, across 1,000+ commits.",
    points: [
      "Seller dashboard: products, variants, orders and inventory",
      "A point-of-sale screen with barcode scanning",
      "The storefront and the product's landing site",
    ],
    layers: ["UI", "APP"],
    projects: [{ name: "BD Commerce", href: "/work/bd-commerce" }],
    tone: "sand",
  },
  {
    from: "2026",
    to: "Now",
    span: "Current role",
    role: "Full-Stack Developer",
    company: "ExpertSquad",
    track: "Full stack",
    summary: "Whole products now: the API, the database, the server, and the panels on top.",
    points: [
      "NestJS APIs on PostgreSQL and Prisma, with auth, RBAC and sessions",
      "Background jobs on BullMQ and Redis",
      "Docker deployments behind Nginx, with MinIO storage",
    ],
    layers: ["UI", "APP", "API", "DATA", "OPS"],
    projects: [
      { name: "Dream Visa", href: "/work/dream-visa-consultancy" },
      { name: "Gulshan Cafe RMS", href: "/work/gulshan-cafe-rms" },
    ],
    current: true,
    tone: "ink",
  },
];
