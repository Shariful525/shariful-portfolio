# Motion checklist: homepage

Verified on 18 Dec 2026 in a real browser against both `next dev` and the production build (`next build && next start`), at 1440×900, 800×900 and 375×812.

**Note on the test environment:** the embedded browser used for QA renders at roughly 1–2 fps. GSAP's lag smoothing therefore stretches animations in wall-clock time. In dev, a dev-only handle (`window.__gsap`, which is stripped in production) was used to disable lag smoothing and to inspect trigger counts. Timing still needs a final pass on a real 60 fps display.

| # | Animation | Runs | Mask/clip visible | Trigger moment | Ends visible | Mobile |
| --- | --- | --- | --- | --- | --- | --- |
| A1 | Hero line masks (`[data-hero-line]`) | ✅ | ✅ Lines captured mid-rise and cut by the mask boundary | On load, from 0.85s (A) and 1.2s (B) | ✅ All 4 lines end at `translateY 0` | ✅ Lines fit 375px after measuring (6.38em widest line) |
| A1b | Hero description (SplitText lines) | ✅ | ✅ | 1.7s | ✅ | ✅ |
| A1c | Hero greeting lines ("Hello, I'm" / name in mint), masked | ✅ | ✅ | 0.5s | ✅ | ✅ |
| B5 | Hero portrait (right column) clip wipes up from the bottom, scale 1.3 → 1 | ✅ | ✅ | 1.1s | ✅ `inset(0%)` | ✅ Sits beside the greeting |
| — | Background lift (#000 → #0c0c0c), nav, CTAs, scroll indicator | ✅ | n/a | Sequenced in a single timeline | ✅ | ✅ |
| C1 | Sticky hero curtain (content recedes as intro covers it) | ✅ | n/a | `#about` top-bottom → top-top, scrubbed | n/a | ✅ Lighter values |
| A2/A3 | SplitText heading reveals (lines / words, masked) | ✅ | ✅ | `top 88%` | ✅ 0 displaced lines after a full scroll | ✅ |
| A4 | Positioning panel: ink panel clip opens inset → full bleed, pins, words fill in order, highlight underline draws, UI/API tokens pop, progress hairline | ✅ | ✅ Sampled `inset(3% 1.75% round 20px)` mid-open | Panel `top bottom → top top`; pin `top top` +150% (desktop) | ✅ | ✅ No pin, scrubbed through the viewport |
| A5 | About facts strip: hairline draws, facts rise, icons spin in | ✅ | n/a | `top 85%` | ✅ | ✅ |
| B6 | Capability cards: clip wipe from bottom (offset by column), content rides up, icon spins in, watermark drifts | ✅ | ✅ Sampled 0.2% / 8.7% / 28.6% across one row | `top 85%` | ✅ All 8 `inset(0)` | ✅ Single column, no column offset |
| D4 | Card hover: mint spotlight follows cursor, icon pulled toward it and tilts | ✅ | n/a | pointermove | n/a | ✅ Disabled (fine pointer and ≥1024px only) |
| B7 | Selected work deck: cards are CSS-sticky under the nav; as the next card slides up, the one beneath scrubs to scale 0.9, tilts back 7° and dims (shade 0 → 0.6) | ✅ Sampled `scale 0.95` / shade 0.30 halfway | n/a | Next card `top bottom` → its own sticky line, scrubbed | ✅ Last card ends at scale 1; section scrolls on | ✅ Plain stack: no sticky, no scrub |
| B8 | Floating screenshots: clip wipe up + rise, then drift against the scroll | ✅ | ✅ | `top 95%`; drift scrubbed | ✅ | ✅ Half the drift |
| C5 | Starfield layers drift at two speeds behind the deck | ✅ | n/a | Scrubbed | n/a | ✅ |
| B1/B2 | Snapshot clip reveals (browser frames) with inner scale 1.35 → 1 | ✅ | ✅ | `top 82%` desktop, `top 88%` mobile | ✅ All end fully open | ✅ |
| B3 | Parallax on the RMS entity diagram | ✅ | n/a | Scrubbed through the viewport | n/a | ✅ Halved amount |
| B4 | Project hover: clay cursor chip ("Case study" / "Next project") | ✅ | n/a | pointerenter | n/a | ✅ Disabled (fine pointer and ≥1024px only) |
| C2 | Experience staircase: three role cards, each one step higher; surfaces wipe up (rounded clip), contents rise, layer tags pop, left to right. A marker climbs the stair (along each tread, up each riser) while the line draws behind it and the year chips pop | ✅ Sampled mid-climb (marker on the second riser) and at the end (marker at the top step, all lines drawn) | ✅ `inset(100% … round 28px)` → open, then `clip-path: none` so the hover shadow shows | Cards `top 75%`; climb scrubbed `top 72%` → `top 8%`, positions re-measured on refresh | ✅ All treads and risers at scale 1 | ✅ No stair or marker; each card reveals on its own at `top 85%` |
| C3 | Expertise ribbons: two crossing marquee bands wipe in from opposite sides, loop endlessly, and speed up with scroll velocity; paused while off screen | ✅ | ✅ Clip wipe | `top 95%`; loop runs only while on screen | ✅ | ✅ |
| C6 | Expertise stack, entrance: six isometric layers fall onto the stack bottom-first while it turns 37° (slots and `--spin`, kept apart from the walk-through's slabs and `--rz`) | ✅ | n/a | Scrubbed `top bottom` → `top top` (mobile `top 30%`) | ✅ Slots end at z 0 | ✅ |
| C7 | Expertise stack, walk-through: pinned for 3 viewports; the stack opens, then each layer slides toward the viewer and lifts while the others dim; the panel swaps (title exits up / next rises through its mask, tool cards flip in) and the layer index fills | ✅ Sampled UI → Frontend → Database → Workflow; a fast jump into the pin still ends fully open | ✅ Title mask | Pin `top top` → `+=300vh`, scrub 0.8 | ✅ All layers undimmed and back in the stack at the end; one panel visible at a time | ✅ No pin: the stack opens on scroll and the layers become cards whose tools reveal at `top 82%` |
| C4 | Contact monogram drift | ✅ | n/a | Scrubbed | n/a | ✅ |
| D1 | Nav entrance, text roll on hover, active dot, hide on scroll down; transparent (difference blend) at the top, a white bar slides down behind it once scrolled past 24px | ✅ Home, case study and mobile | n/a | Active when a section crosses 45% of the viewport | ✅ | ✅ |
| D2 | Mobile menu: clip open, masked links, focus to first link, Esc closes, focus returns, scroll lock released | ✅ | ✅ | Click | ✅ `visibility:hidden` and `inert` when closed | ✅ |
| D3 | Pill buttons: lime-600 fill blooms from the pointer's entry point, sheen sweep, label roll, icon-chip swap and tilt, press scale; magnetic pull with elastic release (CursorFX) | ✅ Bloom from entry side, magnet offset measured, chip turns ink/lime | ✅ | hover / focus-visible / press | n/a | ✅ Bloom from centre without JS; no magnet on touch |
| D5 | Smooth scroll (Lenis on GSAP's ticker): wheel eased (`lerp 0.075`) and slowed (`wheelMultiplier 0.8`); in-page links glide; paused while the mobile menu is open | ✅ One notch ≈ 80px, gliding; `#work` / `#contact` land at top 0; pins and the sticky deck unaffected | n/a | Wheel / anchor click | n/a | ✅ Touch stays native; off entirely with reduced motion |
| D6 | Custom cursor (CursorFX): lime dot + trailing ring that stretches with speed; halo on links, crisp dot on buttons, labelled disc on project visuals, inverting lens on h1/h2; lime-600 over light surfaces; press squeeze | ✅ All four states checked on home and case pages | n/a | Pointer over target | n/a | ✅ Off for touch, coarse pointers and reduced motion (native cursor kept) |
| D7 | Project vibes: glass cards with drifting glows; visa route with a flying plane, pin pings and rotating stamp; floating shop tags; kitchen steam and receipt (CSS + SMIL) | ✅ | n/a | Always (ambient) | n/a | ✅ Paused/hidden with reduced motion |
| A9 | Hero developer workspace (DevStage, replaces the portrait): clip wipe, windows pop in, editor types each line (stepped clip-path, one step per character), terminal prints, orbit of stack icons, pointer parallax by depth; compact </> badge with orbit below 1024px | ✅ All 10 code lines and 4 terminal lines complete, no line overflow, no window overlap at 1440 | ✅ 375 / 768 badge | Page load | ✅ | ✅ Everything shown statically with reduced motion |

## Structural checks
- **No duplicate ScrollTriggers:** 87 on desktop and 87 below 1024px (after the "Beyond the code" section was removed), and 87 again after a mobile → tablet → desktop round-trip (no accumulation). There are two `.pin-spacer`s on desktop (About positioning, Expertise stack) and none on mobile.
- **Nav active state:** the nav's section triggers use `refreshPriority: -1`, so they are measured after the pins add their scroll length. Before this, "Work" lit up 1,350px early and "Experience"/"Contact" 4,050px early; all four now match their sections.
- **Arriving at `/#work` from a case study** lands with the section at the top of the viewport (re-measured after pins are added).
- **No permanently invisible elements:** after scrolling the full page, every `[data-split]`, `[data-reveal]`, `[data-stagger] > *` and `[data-step-part]` reached `opacity: 1` / `visible`, in both dev and production.
- **No layout shift from motion:** reveals animate `transform`, `opacity` and `clip-path` only. Covers have fixed aspect ratios.
- **No horizontal overflow:** `scrollWidth === innerWidth` at 375px and 1440px.
- **No console errors** on the production build through load, full scroll and two breakpoint changes.
- **Fixed during QA:**
  - `once: true` triggers could self-kill inside ScrollTrigger's refresh loop during a matchMedia rebuild (`Cannot read properties of undefined (reading 'end')`). Replaced with `toggleActions: "play none none none"`.
  - The unlayered `editorial.css` was overriding Tailwind size utilities. It now lives in `@layer components`.

## Reduced motion
`prefers-reduced-motion: reduce` matches neither matchMedia branch, so no GSAP animation is created. Pre-animation hidden states are declared only under `prefers-reduced-motion: no-preference`, so content renders in its final state. The existing global rule in `globals.css` stops the CSS loops (scroll tick, availability ping). The header hide and mobile menu use zero-duration transitions. *This branch was verified by reading the code. The QA browser can't emulate the reduced-motion media feature.*

## Known dev-only caveat
During hot reload, React can throw `removeChild` on a heading that SplitText has already split. This can't happen in production because these sections are static server components that never re-render on the client.


# Motion checklist: case studies (`/work/[slug]`)

Same orchestrator pattern (`components/case/CaseMotion.tsx`), sharing the homepage functions in `components/motion/lib.ts`; project set pieces live in `components/motion/case.ts`.

| # | Animation | Runs | Mask / clip visible | Trigger | Never stuck hidden | Mobile |
|---|---|---|---|---|---|---|
| E1 | Hero: nav, back link and role pill fade in; title lines rise from behind masks (second line 0.16s later); summary split into masked lines | ✅ | ✅ | On load, 0.15s → 0.95s | ✅ | ✅ |
| E2 | Stage: the project's own card colour opens as a clip-path wipe, then drifts ±4% | ✅ `inset(0%)` at rest | ✅ | `top 92%` | ✅ | ✅ No drift |
| E3 | Facts strip (no icons on case pages; icon tween skipped) | ✅ | n/a | `top 85%` | ✅ | ✅ |
| E4 | "What I built" bento cards (same as B6) | ✅ | ✅ | `top 85%` | ✅ | ✅ |
| E5 | Dream Visa: pinned diagram; each template step lights up and its copy clips in to the timeline, beams draw, then student steps arrive and the internal step is held back | ✅ Sampled at 45% (4 of 6 copied) and at the end | ✅ `inset(0 100% 0 0)` → open | Pin `top top` +170% (desktop) | ✅ | ✅ No pin, scrubbed `top 70%` → `bottom 80%` |
| E6 | BD Commerce: pinned horizontal gallery of 13 real screens; each frame scales/rotates in via `containerAnimation`, images drift inside, progress hairline | ✅ | n/a | Pin `top top`, track moves 1 / 0.65 × scroll | ✅ All frames end at opacity 1 | ✅ Native swipe with scroll-snap, no pin |
| E7 | Gulshan Cafe: order pipeline line scrubs; each step activates and lights its lines in the sample-order console (fast scrolls handled with enter/leave callbacks) | ✅ | n/a | Steps at 62% of the viewport | ✅ | ✅ Console hidden; steps carry their own code line |
| E8 | Gulshan Cafe: status transition table, closed cells settle then allowed cells pop in | ✅ | n/a | `top 80%` | ✅ | ✅ List form instead of the table |
| E9 | Next project: name in masked lines, arrow turns 45° on hover, snapshot lifts | ✅ | ✅ | `top 88%` | ✅ | ✅ |

## Case-study structural checks
- **Triggers:** RMS page 87 on desktop, 84 below 1024px, 87 again; Dream Visa and BD Commerce each have one pin on desktop and none on mobile.
- **Nothing left hidden** after a full scroll on all three pages at 1440px.
- **No GSAP "target not found" warnings** on load or across a breakpoint change, on the case pages or the homepage.
- **No horizontal overflow** at 375px, 768px and 1440px.
- **Old URLs** `/work/visaprime` and `/work/restaurant-management-system` redirect permanently to the new slugs.

## Small-screen pass (320 / 360 / 414 px)

- No horizontal scroll on the homepage or any case study at 320, 360 or 414 px (layout viewport equals the screen width).
- Every display heading fits: About, project titles, Expertise panel titles, case-study titles and the footer name scale with the viewport below 640 px; the positioning phrase may wrap.
- Hero below 640 px is not sticky and grows to fit, so the headline never overlaps the description and buttons; the scroll cue and clock are hidden, and the developer badge is square without its file label.
- The "Next project" band keeps only its glow below 1024 px; contact email wraps instead of truncating; footer and menu links get taller tap targets.
- Desktop unchanged: hero still sticky, deck still stacks at 92 / 110 px.
