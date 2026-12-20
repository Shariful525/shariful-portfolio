# Design Reference Analysis

Inspected 18 Dec 2026 in a real browser at 1440×900 (desktop) and 375×812 (mobile).
Everything below was observed on the live sites. Anything not directly observable is marked as such.

---

## Reference 1: Musemind (musemind.com)

### What was observed

| Area | Observation |
| --- | --- |
| Loading | Full-black preloader: wordmark centred, a large percentage counter (`83%` → `100%`) bottom-right. The site waits for this before showing the hero. |
| Hero | Full-viewport black. A video of luminous light ribbons sits behind the content. The headline ("One partner for every digital experience") is **anchored bottom-left**, not centred, set at roughly 100px. There is a small outlined pill label above it, and a single pill CTA plus a rating badge under it. |
| Hero baseline bar | A thin rule across the bottom of the hero holds three tiny uppercase labels: `SCROLL — DOWN`, `GLOBALLY BASED`, and a live clock `[ 20 : 26 : 47 ]`. This is the strongest "small technical metadata vs. huge headline" contrast on the site. |
| Navigation | Wordmark top-left. Top-right holds a gradient `Contact us` pill and a `MENU ●●` pill. There are no inline links: everything lives in the menu. The header hides when you scroll down. |
| Typography | A single geometric grotesk (a custom face loaded as `heading`/`body`). H2 is 60px / 1.2 / −0.02em / 700; showcase words reach 150px / 0.98 / −0.03em. Labels are 11–12px uppercase with wide tracking. Hierarchy comes from scale jumps, not from weight variety. |
| Surfaces | Black hero, then a navy-to-black gradient band, then **warm off-white** sections (`98% of clients came back`), then dark again. Light and dark alternate roughly every 1–2 sections. |
| Project presentation | Big **split cards**. On the left half, a product screenshot floats on a blurred photo of the same project. The right half is a solid brand-colour panel with tags (`Web Design`, `QATAR`), industry, a 30px bold title, a description and an outlined CTA. The cards **stack**: each pins slightly below the previous one so the earlier card peeks out. |
| Two-tone headings | "Long-term partnerships for quality proven in numbers" mixes white and grey words in one headline, read as emphasis or progress. |
| Services | Dark section. A left vertical tab list sits beside a two-column list of services, each row with a small thumbnail. |
| Mobile | The hero headline wraps to 3–4 lines. The nav collapses to wordmark plus `MENU`. Project cards stack into a single column, with the image above the text. |

### Principles taken (not copied)
1. **Anchor the hero headline to the bottom-left**, and give the top of the viewport to small metadata. The asymmetry reads as confident.
2. **A baseline metadata bar** with tiny uppercase labels and a live clock, under a huge headline.
3. **Scale contrast**: tiny tracked labels against 9–11vw headlines.
4. **Alternate dark and warm-light surfaces** deliberately.
5. **Two-tone text as storytelling**: in this site it becomes a scroll-scrubbed word fill.

### Not taken
Gradient pill buttons, the light-ribbon video, rating badges, logo walls, testimonial carousels, the FAQ and the long lead form. All of these are agency conversion patterns that don't suit a personal portfolio, and the gradient pill conflicts with the "no purple-blue gradient" brief.

---

## Reference 2: Design Monks (designmonks.co)

### What was observed

| Area | Observation |
| --- | --- |
| Hero | Purple-to-black gradient with a dotted texture, a centred headline that mixes a sans with *italic serif* accent words ("We *Design* Products That Drive *Results*"), and a single CTA. Under it is a **horizontal ribbon of large project thumbnails** that bleeds off both edges. |
| Navigation | A **floating dock fixed to the bottom-centre** (`Projects · Services · Let's Talk · Pricing · More`), with the CTA highlighted in the middle. On mobile it becomes an icon tab bar. |
| Project presentation | Large **colour-blocked split cards** (FMCG/blue, FinTech/lime, EdTech/yellow, Booking/pink). The left side holds an italic category, a ~30px title, a short description, a Scope/Duration metadata pair and a client quote chip. The right side is a big lifestyle mock-up photo. The cards **stack sticky** on scroll, and their category labels stay visible as tabs. |
| Density | Image-led and dense. Photography carries the emotion and the text stays short. Whitespace sits *between* the big blocks rather than inside them. |
| Mobile | Hero thumbnails become a 2-up row, the bottom dock becomes a 5-icon tab bar, and the cards stack image-on-top. |

### Principles taken (not copied)
1. **The image carries the project**: large covers, short copy and structured metadata (Category / Role / Stack).
2. **Metadata as a grid**: small label with a value under it, in 2–4 columns.
3. **Varied colour per project**: each project gets its own surface instead of identical cards.
4. **Big images bleed** past the text column.

### Not taken
Italic-serif accent words (they would break the Satoshi-only brief), the bottom floating dock (it would clash with the black hero's top composition), pastel colour blocks, the purple palette, client quote chips (there are no verified testimonials) and the logo marquee.

---

## Original design decisions for this portfolio

| Decision | Rationale |
| --- | --- |
| **"Engineering grid" motif.** Twelve hairline column guides draw in at the start of the hero. | It references structure and architecture (what a full-stack developer does) instead of a decorative 3D object. It also *is* the layout grid, so the composition visibly sits on it. |
| **Headline set in two staggered blocks.** `I DON'T JUST / WRITE CODE.` is flush-left; `I BUILD / WHAT'S NEXT.` is pushed right, with the portrait inserted into the gap. | Intentional asymmetry that avoids a centred template. The portrait is part of the typography rather than a separate card. |
| **Duotone portrait** in warm sand (#E8DCCB) on black. | Gives a human presence that matches the palette. It is revealed with a clip-path, which meets the visual-element requirement without stock art. |
| **Satoshi Black at 900** for display, and Satoshi Medium uppercase at 11–12px with 0.16em tracking for labels. | A single family whose hierarchy comes from scale and weight, as Musemind does. |
| **Surface rhythm:** black hero → warm-white intro → dark project 01 → sand project 02 → charcoal project 03 → warm-white project 04 → **sage** expertise → warm-white experience → **clay** "beyond the code" → black contact and footer. | The requested dark/light progression, with each section's surface carrying meaning. |
| **Curtain transitions.** The hero is sticky and the intro slides over it. | A surface change that is physical and clear rather than a hard cut. |
| **Project layouts all differ:** (01) offset image with overlapping meta column, (02) full-bleed photo with oversized title, (03) sticky text with a tall parallax image, (04) asymmetric typographic grid. | Meets the "no repeated cards" brief. Takes Design Monks' image-led density, but in editorial compositions. |
| **Covers are the projects' own material.** Araastha uses its real storefront hero asset. BD Commerce, Dream Visa and the npm package use original illustrations drawn from each project's real modules (tenants, POS, workflow snapshot, dual-thumb range). | No stock imagery. The covers are swappable files in `public/work/` and will take real screenshots later. |
| **Blend-mode navigation** (`mix-blend-mode: difference`). | One white nav that stays readable over both black and warm-white surfaces with no extra JS. |
| **No Lenis.** | Native scrolling keeps mobile, accessibility and reduced-motion behaviour intact. Scroll-linked motion comes from ScrollTrigger scrubs instead. |
