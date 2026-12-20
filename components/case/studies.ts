/**
 * Case-study content. Sourced from the code itself (schema, services, DTOs,
 * constants, comments, git history) and, for BD Commerce, the product's own
 * screenshots. No outcomes, metrics or client quotes: only what the code shows.
 */
import type { ProjectSlug } from "./projects";

export type BuiltIcon =
  | "route"
  | "forms"
  | "files"
  | "partners"
  | "invoice"
  | "bell"
  | "chart"
  | "orders"
  | "product"
  | "pos"
  | "users"
  | "store"
  | "table"
  | "calendar"
  | "menu"
  | "ledger"
  | "shield";

export type Tone = "ink" | "white" | "sand" | "sage" | "charcoal" | "clay";

export interface BuiltCard {
  title: string;
  blurb: string;
  tags: string[];
  icon: BuiltIcon;
  tone: Tone;
  wide?: boolean;
}

export interface Decision {
  title: string;
  body: string;
  /** A short line from the code that backs the decision up. */
  code?: string;
}

export interface CaseStudy {
  slug: ProjectSlug;
  /** Hero title, one entry per masked line. */
  title: string[];
  overview: { statement: string; problem: string; part: string };
  builtTitle: string;
  built: BuiltCard[];
  decisions: Decision[];
  stack: { label: string; items: string[] }[];
}

export const STUDIES: Record<ProjectSlug, CaseStudy> = {
  "dream-visa-consultancy": {
    slug: "dream-visa-consultancy",
    title: ["Dream Visa", "Consultancy"],
    overview: {
      statement: "One application, three people looking at it.",
      problem:
        "A visa consultancy works with three groups at once: its own staff, the partner agencies that send it students, and the students themselves. Each needs a different view of the same application, and none of them should see what belongs to the others.",
      part:
        "I wrote most of the NestJS API and built all three Next.js panels: super admin for the consultancy, a panel for partner agencies, and one for students.",
    },
    builtTitle: "Everything an application touches.",
    built: [
      {
        title: "Workflow timelines",
        blurb:
          "Each service has a versioned workflow template. On submission its steps become the application's own timeline, with expected dates, notes and a visibility flag per step.",
        tags: ["WorkflowTemplate", "ApplicationTimelineStep"],
        icon: "route",
        tone: "ink",
        wide: true,
      },
      {
        title: "Forms as data",
        blurb:
          "Forms are sections and fields stored in the database, with 13 field types from text and dates to files, countries and addresses. Answers are saved per field.",
        tags: ["Form", "FormField"],
        icon: "forms",
        tone: "white",
      },
      {
        title: "Document review",
        blurb:
          "Each service lists the documents it requires. Uploads go to object storage and are approved, rejected or sent back for resubmission.",
        tags: ["MinIO", "Review states"],
        icon: "files",
        tone: "sand",
      },
      {
        title: "Partner agencies",
        blurb:
          "Agencies get their own panel, team and sessions. Commission rules, a percentage or a fixed amount, produce commission records.",
        tags: ["B2BPartner", "CommissionRule"],
        icon: "partners",
        tone: "white",
      },
      {
        title: "Invoices & payments",
        blurb:
          "Invoices with line items move from draft to issued, partially paid, paid or overdue, with payments recorded against them.",
        tags: ["Invoice", "Payment"],
        icon: "invoice",
        tone: "sage",
      },
      {
        title: "Live updates & audit",
        blurb:
          "Socket.IO pushes notifications to the panels, SMS goes out through a BullMQ queue, and an audit log keeps track of changes.",
        tags: ["Socket.IO", "BullMQ", "AuditLog"],
        icon: "bell",
        tone: "charcoal",
        wide: true,
      },
    ],
    decisions: [
      {
        title: "Snapshot the workflow, don't point at it",
        body: "Submitting an application copies the template's steps into rows that belong to that application. Editing a template later changes new applications only, never one already in progress.",
        code: "the rows are a snapshot, so editing a template later never mutates an already-submitted application",
      },
      {
        title: "All or nothing on submit",
        body: "The timeline is built inside the same database transaction as the submission, so a failure part-way rolls the whole submission back instead of leaving a half-made application.",
      },
      {
        title: "Freeze what was derived",
        body: "Form version, workflow and required documents come from the service. Once an application leaves draft, the service can no longer be swapped, so those values can't drift apart.",
      },
      {
        title: "Two notes on every step",
        body: "A timeline step carries a note for the applicant and an internal note for staff, plus a flag that keeps internal-only steps out of the student panel.",
        code: "applicantVisible · applicantNote · internalNote",
      },
    ],
    stack: [
      { label: "API", items: ["NestJS", "Prisma", "PostgreSQL", "Redis", "BullMQ", "Socket.IO"] },
      { label: "Panels", items: ["Next.js 16", "React 19", "shadcn/ui", "SWR", "React Hook Form", "Zod"] },
      { label: "Infrastructure", items: ["Docker", "Nginx", "MinIO"] },
    ],
  },

  "bd-commerce": {
    slug: "bd-commerce",
    title: ["BD", "Commerce"],
    overview: {
      statement: "A shop, a counter and a storefront in one product.",
      problem:
        "BD Commerce is a SaaS for merchants: they sign up, get a store, and run it from one seller panel, from products and orders to a point-of-sale counter and the storefront their customers see.",
      part:
        "My role was frontend. Every screen on this page is a screenshot of the product itself: the seller panel and two storefront themes.",
    },
    builtTitle: "The seller's whole day, in one panel.",
    built: [
      {
        title: "Business dashboard",
        blurb:
          "Net profit, order value, customers and expenses, order counts from placed to complete, cancellations and returns, and a monthly selling chart.",
        tags: ["Recharts", "Date range"],
        icon: "chart",
        tone: "ink",
        wide: true,
      },
      {
        title: "Orders",
        blurb:
          "Online and in-shop orders in one list with today's sales and profit, filters by payment status, date and order type, and a tracked order detail.",
        tags: ["Filters", "Tracking"],
        icon: "orders",
        tone: "white",
      },
      {
        title: "Product editor",
        blurb:
          "Brand, category, unit, warranty and tax, images and a video link, and variants such as colour and storage with their own pricing.",
        tags: ["Variants", "Barcode"],
        icon: "product",
        tone: "sand",
      },
      {
        title: "Point of sale",
        blurb:
          "A product grid by category with variant options, and a bill with customer, subtotal, tax, shipping, discount and total.",
        tags: ["POS", "Bill"],
        icon: "pos",
        tone: "white",
      },
      {
        title: "Customers & brands",
        blurb: "Customer profiles with their order history and spend, and a brand catalogue with product counts.",
        tags: ["CRM", "Catalogue"],
        icon: "users",
        tone: "sage",
      },
      {
        title: "Storefront themes",
        blurb:
          "A storefront per store: home, featured products, search with suggested keywords, product pages and sign-up by phone or email.",
        tags: ["Themes", "Responsive"],
        icon: "store",
        tone: "charcoal",
        wide: true,
      },
    ],
    decisions: [
      {
        title: "One store, a slice per job",
        body: "The product editor, the POS cart, orders and shop setup each keep their state in their own Redux Toolkit slice of a single store, so a screen only reads the part it needs.",
        code: "reducer: { addProduct, editProduct, cartSlice, orderSlice, shopSetup, deliveryFee, seoSlice, … }",
      },
      {
        title: "Typed all the way through",
        body: "The store's state and dispatch types are inferred from the store itself, and 62 components use the typed hooks, so TypeScript checks every selector and dispatch.",
        code: "useSelector.withTypes<RootState>()",
      },
      {
        title: "Charts that read at a glance",
        body: "Dashboards use Recharts: bar charts that pair sales and profit month by month, with line and pie charts where a trend or a share reads better.",
      },
    ],
    stack: [
      { label: "Framework", items: ["Next.js 15", "React 19", "TypeScript"] },
      { label: "State & data", items: ["Redux Toolkit"] },
      { label: "Interface", items: ["Tailwind CSS", "Recharts", "Tabler Icons", "Lottie"] },
    ],
  },

  "gulshan-cafe-rms": {
    slug: "gulshan-cafe-rms",
    title: ["Gulshan Cafe", "RMS"],
    overview: {
      statement: "Orders arrive from everywhere at once.",
      problem:
        "A restaurant takes orders at the counter, from waiters on the floor and from guests scanning a QR code at their table. Tables fill and empty, the kitchen needs to know, and every payment has to land in the books.",
      part:
        "I built the backend: every one of the 29 commits in the API repository is mine. The admin panel on top of it was built by other developers.",
    },
    builtTitle: "Floor, kitchen and till, behind one API.",
    built: [
      {
        title: "Orders from three sources",
        blurb:
          "POS, dine-in and QR orders, eaten in or taken away. A public endpoint takes QR orders without a staff login.",
        tags: ["POS", "DINE_IN", "QR"],
        icon: "orders",
        tone: "ink",
        wide: true,
      },
      {
        title: "Tables",
        blurb: "Vacant, reserved or occupied, and kept in step with the orders and reservations on them.",
        tags: ["Table engine"],
        icon: "table",
        tone: "white",
      },
      {
        title: "Reservations",
        blurb: "A BullMQ job runs every minute to keep each table in step with its reservations.",
        tags: ["BullMQ", "Cron"],
        icon: "calendar",
        tone: "sand",
      },
      {
        title: "Menus & TV boards",
        blurb: "Products with variants and add-ons, grouped into menus. In-store TV boards show them, and each theme decides whether a board shows name, price, description or photo.",
        tags: ["Variants", "Add-ons", "TV"],
        icon: "menu",
        tone: "white",
      },
      {
        title: "Cash ledger",
        blurb:
          "Sales, payments, refunds, expenses, salaries and customer dues all land in one ledger, paid by cash, card, bank or mobile wallet.",
        tags: ["Ledger", "MFS"],
        icon: "ledger",
        tone: "sage",
      },
      {
        title: "Staff, access & sessions",
        blurb:
          "Role-based guards, JWT access and refresh tokens, and a session per device with browser, OS and IP. Throttling and Helmet in front.",
        tags: ["RBAC", "JWT", "Sessions"],
        icon: "shield",
        tone: "charcoal",
        wide: true,
      },
    ],
    decisions: [
      {
        title: "A pipeline, not one big service",
        body: "Creating an order runs through small parts with one job each: a validator, an item builder, a calculator, a status engine, a table engine and side effects.",
      },
      {
        title: "Statuses only move forward",
        body: "A transition table lists where each status may go. Steps can be skipped but never reversed, and a cancelled order stays cancelled.",
        code: "Status cannot transition from ${from} to ${to}",
      },
      {
        title: "Dues need a name",
        body: "An order can be left partly unpaid only when a customer is attached. Without one, it has to be paid in full, and no order can be overpaid.",
        code: "Paid amount exceeds the order total",
      },
      {
        title: "Tables follow their orders",
        body: "A table turns occupied with its first active order and is released to vacant only when no active order is left on it.",
      },
    ],
    stack: [
      { label: "API", items: ["NestJS 11", "Prisma 7", "PostgreSQL"] },
      { label: "Real time & jobs", items: ["Socket.IO", "Redis", "BullMQ"] },
      { label: "Security", items: ["JWT", "RBAC", "Throttler", "Helmet"] },
      { label: "Infrastructure", items: ["Docker", "Nginx", "MinIO"] },
    ],
  },
};
