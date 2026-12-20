# Shariful Islam — Portfolio 2026

The personal portfolio of Shariful Islam, Full-Stack Developer: a single editorial homepage and three case
studies, art-directed in Satoshi and animated with GSAP.

## Stack

- **Next.js 16** (App Router, Turbopack, standalone output) and **React 19**
- **Tailwind CSS 4** for layout utilities; the editorial system lives in `app/editorial.css`
- **GSAP 3** with ScrollTrigger, SplitText and `useGSAP`
- **Lenis** smooth wheel scrolling on GSAP's ticker (touch stays native), plus a custom cursor and magnetic buttons (`components/motion/CursorFX.tsx`)
- **Satoshi**, self-hosted from `app/fonts`
- **Tabler Icons**

No database, no API routes and no authentication: every page is static.

## Pages

| Route | What it is |
| --- | --- |
| `/` | Hero, about, selected work, technical expertise, experience, contact |
| `/work/dream-visa-consultancy` | Case study: full-stack visa consultancy platform |
| `/work/bd-commerce` | Case study: multi-tenant e-commerce SaaS frontend |
| `/work/gulshan-cafe-rms` | Case study: restaurant management API |

Old case-study links (`/work/visaprime`, `/work/restaurant-management-system`) redirect permanently
(see `next.config.ts`).

## Structure

```
app/
  page.tsx            homepage
  work/[slug]/        case-study pages (statically generated)
  editorial.css       type scale, surfaces and animation pre-states
  globals.css         Tailwind import and design tokens
components/
  home/               homepage sections, nav, footer, content data
  case/               case-study sections, project data and visuals
  motion/             GSAP motion library (lib.ts, case.ts), SmoothScroll, CursorFX
public/
  images/             portrait
  work/               project screenshots and diagrams
docs/                 design references and the motion QA checklist
```

Sections are server components that carry only `data-*` attributes. Each page has one client
"motion island" (`HomeMotion`, `CaseMotion`) that builds every animation inside `gsap.matchMedia()`, so
desktop, mobile and reduced-motion variants are set up and torn down together. Without JavaScript or
with reduced motion, all content is shown in its final state.

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
```

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` for the sitemap.

## SEO

- Metadata, Open Graph and Twitter cards in `app/layout.tsx` and each case study; shared values in `lib/site.ts`.
- Structured data: `ProfilePage` + `Person` + `WebSite` on the homepage, `CreativeWork` + `BreadcrumbList` on case studies.
- Generated files: `robots.txt`, `sitemap.xml`, `manifest.webmanifest`, the favicon and app icons, and share images (`app/opengraph-image.tsx`, `app/work/[slug]/opengraph-image.tsx`, rendered with Satoshi TTFs from `assets/og`).
- Set `NEXT_PUBLIC_SITE_URL` to the live domain and, optionally, `GOOGLE_SITE_VERIFICATION` for Search Console.
