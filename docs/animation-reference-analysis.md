# Animation Reference Analysis

## What could and could not be verified

The references were inspected in a real browser through screenshots at timed intervals, scrolling and DOM inspection.

- **Verified on Musemind:** a `.lenis` class is on the root, so it uses Lenis smooth scrolling. There is a percentage preloader. The header hides on scroll down. Project cards stack and pin as you scroll. The hero headline is already in place when the preloader exits.
- **Verified on Design Monks:** project cards stack with sticky positioning, and their category tabs stay visible as later cards overlap them. The hero thumbnail ribbon bleeds off the viewport. The dock nav is always fixed.
- **Not verifiable:** the exact easing curves, durations and library each site uses. Musemind exposes no global `gsap` object, and its bundles are minified. Frame-accurate timing can't be read from screenshots. Nothing below claims to reproduce their implementation. It describes the *motion language* observed and the original motion built here.

## Observed motion language

| Pattern | Seen on | How it reads |
| --- | --- | --- |
| Preloader → hero handoff | Musemind | A black canvas resolves into the hero. Expectation first, then reveal. |
| Sticky stacked project cards | Both | Each project physically covers the last one, which gives the list a sense of progression. |
| Hide-on-scroll header | Musemind | The header gets out of the way of the content. |
| Two-tone headline | Musemind | Emphasis through colour on a single line. |
| Edge-bleeding image ribbon | Design Monks | Suggests more work beyond the frame. |

## Motion system built for this portfolio

**Library:** GSAP 3.15 with ScrollTrigger and SplitText (`mask: "lines"`/`"words"`), `gsap.matchMedia()` and `useGSAP` for cleanup.

**Eases.** Expo-out handles reveals: fast start, long settle. Power4-in-out handles the masks and curtains. Scrubbed motion uses `none`, so it maps 1:1 to scroll.

| Token | Value | Use |
| --- | --- | --- |
| `reveal` | `expo.out`, 1.1–1.4s | Text line masks, image inner scale |
| `mask` | `power4.inOut`, 1.2–1.6s | Clip-path image and portrait reveals |
| `ui` | `power3.out`, 0.5–0.8s | Labels, metadata, buttons |
| `hover` | `power3.out`, 0.45s | Nav roll, button fill, project hover |
| stagger | 0.06 (words), 0.1 (lines), 0.08 (metadata) | Never the same everywhere |

### Catalogue

| # | Animation | Technique | Where |
| --- | --- | --- | --- |
| A1 | Hero line-by-line mask | Manual overflow-hidden line wrappers; inner spans start at `yPercent: 110` and rotate 4°, then settle. | Hero headlines |
| A2 | Scroll heading reveal (lines) | `SplitText` `type: "lines", mask: "lines"`, `autoSplit` so lines re-split on resize or font load | All section headings |
| A3 | Word-level reveal | `SplitText` `type: "words", mask: "words"` | Intro heading, contact |
| A4 | Scrubbed word fill (pinned) | Words go from 18% to 100% opacity, scrubbed while the block is pinned (desktop only) | Intro statement |
| B1 | Clip-path image reveal | `clip-path: inset()` with four directional variants: up, left, centre and diagonal `polygon()` | Every project cover |
| B2 | Scale-from-larger | Inner image goes from `scale: 1.35` to `1` while the mask opens | Every project cover |
| B3 | Parallax | Inner image `yPercent: -8 → 8`, scrubbed (reduced on mobile) | Projects 02 and 03 |
| B4 | Hover transform | Image scale 1.05 and a cursor-follow "View" label (fine pointers only) | Project covers |
| B5 | Portrait mask | Polygon clip from a 0-height slit to the full frame, with an inner scale | Hero |
| C1 | Sticky curtain | The hero is sticky and the intro slides over it; hero content scrubs up and dims | Hero → intro |
| C2 | Timeline progression | The vertical line's `scaleY` scrubs 0 → 1 and milestones reveal as the line reaches them | Experience |
| C3 | Horizontal tech rows | Rows move along x in alternating directions, scrubbed | Expertise |
| C4 | Contact background drift | A giant outlined monogram drifts and rotates slightly with scroll | Contact |
| D1 | Nav entrance and roll | The link text duplicates and rolls up on hover; an active-section dot is driven by ScrollTrigger | Navigation |
| D2 | Mobile menu timeline | Full-screen panel opens with `clip-path`, links mask up, meta fades; the timeline reverses on close | Mobile nav |
| D3 | Button fill | A clay fill wipes up from the bottom and the arrow travels out and back in | CTAs |

### Responsive and accessibility rules
- `(min-width: 1024px) and (prefers-reduced-motion: no-preference)` gets the full motion system: pins, parallax and the hover follower.
- `(max-width: 1023px)` keeps the same reveals but with shorter distances, no pinning and no cursor follower. Parallax is halved.
- `(prefers-reduced-motion: reduce)`: no animation runs, and everything is shown in its final state.
- Initial hidden states are set by CSS only under `html.js`, and only when reduced motion is off. Without JS, the page is fully visible.
