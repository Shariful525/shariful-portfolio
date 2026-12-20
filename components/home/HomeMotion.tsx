"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import {
  blockReveals,
  capCards,
  careerStairs,
  capHover,
  drift,
  facts,
  floatCards,
  imageReveals,
  positioning,
  ribbons,
  splitReveals,
  stackCards,
  stackLayers,
  starDrift,
  tagMarkers,
} from "../motion/lib";
import { getLenis } from "../motion/smooth";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

/* ------------------------------------------------------------------ */
/* Hero entrance — one choreographed timeline                          */
/* ------------------------------------------------------------------ */
function heroIntro(desktop: boolean) {
  const tl = gsap.timeline({ defaults: { ease: "expo.out" }, delay: 0.1 });
  const desc = document.querySelector<HTMLElement>("[data-hero-desc]");

  // 1–2. Dark canvas → background lifts from pure black to the hero tone
  tl.fromTo(
    "[data-hero]",
    { backgroundColor: "#000000" },
    { backgroundColor: "#0c0c0c", duration: 1.6, ease: "power2.out" },
    0,
  );

  // 3. Navigation
  tl.fromTo(
    "[data-nav-item]",
    { autoAlpha: 0, y: -14 },
    { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.07, ease: "power3.out" },
    0.35,
  );

  // 4. Greeting — "Hello, I'm" then the name, each from behind its mask
  tl.fromTo(
    '[data-hero-line="greet"] > span',
    { y: 0, yPercent: 112 },
    { yPercent: 0, duration: 1.1, stagger: 0.12, ease: "power4.out" },
    0.5,
  );

  // 5. First headline — lines rise from behind their masks
  tl.fromTo(
    '[data-hero-line="a"] > span',
    { y: 0, yPercent: 112, rotate: desktop ? 3 : 2, transformOrigin: "0% 100%" },
    { yPercent: 0, rotate: 0, duration: 1.3, stagger: 0.11 },
    0.85,
  );

  // 6. Second headline — later, slower, with a lateral settle
  tl.fromTo(
    '[data-hero-line="b"] > span',
    { y: 0, yPercent: 112, x: desktop ? 40 : 16 },
    { yPercent: 0, x: 0, duration: 1.5, stagger: 0.14, ease: "power4.out" },
    1.2,
  );

  // 9. Developer workspace — clip-path wipes up from the bottom edge and the
  // stage settles from larger; then its windows pop in and the editor types.
  tl.fromTo(
    "[data-hero-portrait]",
    { clipPath: "inset(100% 0% 0% 0% round 28px)" },
    { clipPath: "inset(0% 0% 0% 0% round 28px)", duration: 1.4, ease: "power4.inOut" },
    1.1,
  ).fromTo("[data-hero-portrait-img]", { scale: 1.18 }, { scale: 1, duration: 2 }, 1.1);
  stageIntro(tl, 1.75);

  // Baseline rule
  tl.fromTo(
    "[data-hero-rule]",
    { scaleX: 0 },
    { scaleX: 1, duration: 1.4, ease: "power4.inOut" },
    1.45,
  );

  // 7. Supporting description — split into masked lines
  if (desc) {
    gsap.set(desc, { opacity: 1 });
    const split = SplitText.create(desc, { type: "lines", mask: "lines" });
    tl.fromTo(split.lines, { yPercent: 105 }, { yPercent: 0, duration: 1.1, stagger: 0.08 }, 1.7);
  }

  // 8. CTAs, sequentially
  tl.fromTo(
    "[data-hero-cta]",
    { autoAlpha: 0, y: 26 },
    { autoAlpha: 1, y: 0, duration: 1, stagger: 0.14 },
    1.9,
  );

  // 10. Scroll indicator
  tl.fromTo(
    "[data-hero-scroll]",
    { autoAlpha: 0, y: 12 },
    { autoAlpha: 1, y: 0, duration: 0.9, ease: "power3.out" },
    2.1,
  );

  return tl;
}

/**
 * DevStage choreography, nested in the hero timeline at `at`: windows pop in
 * with a slight overshoot, the editor types each line (stepped clip-path, one
 * step per character), and the terminal prints its lines as the code lands.
 */
function stageIntro(tl: gsap.core.Timeline, at: number) {
  const pops = gsap.utils.toArray<HTMLElement>("[data-stage-pop]");
  tl.fromTo(
    pops,
    // yPercent, not y: heroStage's pointer parallax owns x/y on these elements
    { autoAlpha: 0, yPercent: 22, scale: 0.92 },
    { autoAlpha: 1, yPercent: 0, scale: 1, duration: 1, stagger: 0.16, ease: "back.out(1.6)" },
    at,
  );

  const typing = gsap.timeline();
  gsap.utils.toArray<HTMLElement>("[data-type-line]").forEach((line) => {
    const chars = Math.max(1, Number(getComputedStyle(line).getPropertyValue("--chars")) || line.textContent!.length);
    typing.fromTo(
      line,
      { clipPath: "inset(0 100% 0 0)" },
      { clipPath: "inset(0 0% 0 0)", duration: chars * 0.016, ease: `steps(${chars})` },
      "+=0.05",
    );
  });
  tl.add(typing, at + 0.35);

  tl.fromTo(
    "[data-term-line]",
    { autoAlpha: 0, x: -8 },
    { autoAlpha: 1, x: 0, duration: 0.4, stagger: 0.55, ease: "power2.out" },
    at + 1.4,
  );
}

/**
 * Pointer parallax for the workspace (desktop, fine pointer): each window
 * drifts by its data-depth, so the stage reads as layered glass.
 */
function heroStage() {
  const stage = document.querySelector<HTMLElement>("[data-hero-portrait]");
  const layers = gsap.utils.toArray<HTMLElement>("[data-depth]");
  if (!stage || !layers.length) return () => {};
  const movers = layers.map((el) => ({
    depth: Number(el.dataset.depth) || 1,
    x: gsap.quickTo(el, "x", { duration: 0.9, ease: "power3.out" }),
    y: gsap.quickTo(el, "y", { duration: 0.9, ease: "power3.out" }),
  }));
  const move = (e: PointerEvent) => {
    const nx = e.clientX / window.innerWidth - 0.5;
    const ny = e.clientY / window.innerHeight - 0.5;
    movers.forEach((m) => {
      m.x(nx * 22 * m.depth);
      m.y(ny * 16 * m.depth);
    });
  };
  window.addEventListener("pointermove", move, { passive: true });
  return () => window.removeEventListener("pointermove", move);
}

/* Sticky-hero curtain: the intro slides over while hero content recedes. */
function heroCurtain(desktop: boolean) {
  const about = document.getElementById("about");
  const content = document.querySelector("[data-hero-content]");
  if (!about || !content) return;
  gsap.to(content, {
    yPercent: desktop ? -14 : -8,
    scale: desktop ? 0.94 : 0.97,
    autoAlpha: 0.25,
    ease: "none",
    scrollTrigger: { trigger: about, start: "top bottom", end: "top top", scrub: true },
  });
}

/**
 * Single motion orchestrator for the homepage. Sections are server components
 * that only carry data-attributes; everything animated lives here so cleanup
 * is centralised (useGSAP context + matchMedia revert).
 */
export function HomeMotion() {
  useGSAP(() => {
    // Dev-only handle for motion QA in the browser console.
    if (process.env.NODE_ENV !== "production") {
      (window as unknown as { __gsap?: typeof gsap; __ST?: typeof ScrollTrigger }).__gsap = gsap;
      (window as unknown as { __ST?: typeof ScrollTrigger }).__ST = ScrollTrigger;
    }
    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        mobile: "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
      },
      (ctx) => {
        const desktop = Boolean(ctx.conditions?.desktop);
        heroIntro(desktop);
        heroCurtain(desktop);
        splitReveals(desktop);
        blockReveals();
        imageReveals(desktop);
        tagMarkers();
        facts();
        positioning(desktop);
        capCards(desktop);
        stackCards(desktop);
        floatCards(desktop);
        starDrift();
        ribbons();
        const cleanupStack = stackLayers(desktop, ctx);
        careerStairs(desktop);
        drift();

        const finePointer = window.matchMedia("(pointer: fine)").matches;
        const cleanupCards = desktop && finePointer ? capHover() : undefined;
        const cleanupStage = desktop && finePointer ? heroStage() : undefined;

        // Recalculate trigger positions once webfonts have settled.
        document.fonts?.ready.then(() => ScrollTrigger.refresh());

        return () => {
          cleanupCards?.();
          cleanupStage?.();
          cleanupStack?.();
        };
      },
    );

    // Arriving from another page at /#section: pins add height after the
    // browser's own jump, so land again once triggers have been measured.
    const id = decodeURIComponent(window.location.hash.slice(1));
    const target = id ? document.getElementById(id) : null;
    if (target) {
      document.fonts?.ready.then(() => {
        ScrollTrigger.refresh();
        const y = target.getBoundingClientRect().top + window.scrollY;
        const lenis = getLenis();
        if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
        else window.scrollTo(0, y);
      });
    }

    return () => mm.revert();
  });

  return null;
}
