/**
 * Case-study motion. Like the shared library, every function runs inside a
 * gsap.matchMedia() context; anything created later (in scroll callbacks) goes
 * through ctx.add so it is reverted with the rest.
 */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { PLAY_ONCE, q } from "./lib";

gsap.registerPlugin(ScrollTrigger, SplitText);

/* ------------------------------------------------------------------ */
/* Hero entrance                                                      */
/* ------------------------------------------------------------------ */
export function caseIntro() {
  const tl = gsap.timeline({ defaults: { ease: "expo.out" }, delay: 0.1 });

  tl.fromTo("[data-hero]", { backgroundColor: "#000000" }, { backgroundColor: "#0c0c0c", duration: 1.4, ease: "power2.out" }, 0)
    .fromTo(
      "[data-nav-item]",
      { autoAlpha: 0, y: -14 },
      { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.07, ease: "power3.out" },
      0.15,
    )
    .fromTo(
      "[data-hero-fade]",
      { autoAlpha: 0, y: 12 },
      { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.07, ease: "power3.out" },
      0.3,
    )
    // Title lines rise from behind their masks, the second a beat later
    .fromTo(
      '[data-hero-line="case"] > span',
      { y: 0, yPercent: 112 },
      { yPercent: 0, duration: 1.3, stagger: 0.16, ease: "power4.out" },
      0.4,
    );

  const desc = document.querySelector<HTMLElement>("[data-hero-desc]");
  if (desc) {
    gsap.set(desc, { opacity: 1 });
    const split = SplitText.create(desc, { type: "lines", mask: "lines" });
    tl.fromTo(split.lines, { yPercent: 105 }, { yPercent: 0, duration: 1.1, stagger: 0.08 }, 0.95);
  }
}

/* The project's card opens up as a stage, then drifts gently on scroll. */
export function caseStage(desktop: boolean) {
  const stage = document.querySelector<HTMLElement>("[data-case-stage]");
  if (!stage) return;
  gsap.fromTo(
    stage,
    { clipPath: "inset(100% 0% 0% 0% round 28px)" },
    {
      clipPath: "inset(0% 0% 0% 0% round 0px)",
      duration: 1.6,
      ease: "power4.inOut",
      scrollTrigger: { trigger: stage, start: "top 92%", toggleActions: PLAY_ONCE },
    },
  );
  const inner = stage.querySelector("[data-case-stage-inner]");
  if (inner && desktop) {
    gsap.fromTo(
      inner,
      { yPercent: 4 },
      { yPercent: -4, ease: "none", scrollTrigger: { trigger: stage, start: "top bottom", end: "bottom top", scrub: true } },
    );
  }
}

/* ------------------------------------------------------------------ */
/* Dream Visa: template → timeline → student view                     */
/* ------------------------------------------------------------------ */
export function flowDiagram(desktop: boolean) {
  const pin = document.querySelector<HTMLElement>("[data-flow-pin]");
  if (!pin) return;
  const src = q("[data-flow-src]", pin);
  const dst = q("[data-flow-dst]", pin);
  const student = q("[data-flow-student]", pin);
  const ghost = q("[data-flow-ghost]", pin);
  const beams = q("[data-flow-beam]", pin);
  const progress = pin.querySelector("[data-flow-progress]");

  const tl = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: desktop
      ? { trigger: pin, start: "top top", end: "+=170%", pin: true, scrub: 0.6, anticipatePin: 1 }
      : { trigger: pin, start: "top 70%", end: "bottom 80%", scrub: 0.6 },
  });

  if (beams[0]) tl.fromTo(beams[0], { scaleX: 0 }, { scaleX: 1, duration: 0.4 }, 0);

  // Each template step lights up and its copy slides into the timeline
  const STEP = 0.55;
  src.forEach((row, i) => {
    const at = 0.3 + i * STEP;
    tl.fromTo(
      row,
      { backgroundColor: "rgba(169, 185, 165, 0)" },
      { backgroundColor: "rgba(169, 185, 165, 0.24)", duration: 0.2 },
      at,
    ).to(row, { backgroundColor: "rgba(169, 185, 165, 0.07)", duration: 0.3 }, at + 0.35);
    if (dst[i]) {
      tl.fromTo(
        dst[i],
        { autoAlpha: 0, x: -48, clipPath: "inset(0% 100% 0% 0%)" },
        { autoAlpha: 1, x: 0, clipPath: "inset(0% 0% 0% 0%)", duration: 0.45, ease: "power2.out" },
        at + 0.08,
      );
    }
  });

  // Then on to the student: visible steps arrive, the internal one is held back
  const t2 = 0.3 + src.length * STEP;
  if (beams[1]) tl.fromTo(beams[1], { scaleX: 0 }, { scaleX: 1, duration: 0.4 }, t2);
  tl.fromTo(student, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.22, ease: "power2.out" }, t2 + 0.2);
  if (ghost.length) {
    tl.fromTo(ghost, { autoAlpha: 0, x: 14 }, { autoAlpha: 1, x: 0, duration: 0.4, ease: "power2.out" }, t2 + 0.2 + 0.22 * 4);
  }
  if (progress) tl.fromTo(progress, { scaleX: 0 }, { scaleX: 1, duration: tl.duration() }, 0);
}

/* ------------------------------------------------------------------ */
/* BD Commerce: horizontal screen gallery                             */
/* ------------------------------------------------------------------ */
export function hGallery(desktop: boolean) {
  const wrap = document.querySelector<HTMLElement>("[data-hg]");
  const track = wrap?.querySelector<HTMLElement>("[data-hg-track]");
  if (!wrap || !track || !desktop) return;

  const distance = () => Math.max(0, track.scrollWidth - document.documentElement.clientWidth);
  const tween = gsap.to(track, {
    x: () => -distance(),
    ease: "none",
    scrollTrigger: {
      trigger: wrap,
      start: "top top",
      // The track travels further than the page scrolls, so 13 screens don't
      // take nine screen-heights of scrolling.
      end: () => `+=${distance() * 0.65}`,
      pin: true,
      scrub: 0.8,
      invalidateOnRefresh: true,
      anticipatePin: 1,
    },
  });

  const progress = wrap.querySelector("[data-hg-progress]");
  if (progress) {
    gsap.fromTo(
      progress,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { trigger: wrap, start: "top top", end: () => `+=${distance() * 0.65}`, scrub: true, invalidateOnRefresh: true },
      },
    );
  }

  q("[data-hg-slide]", track).forEach((slide) => {
    const frame = slide.querySelector("figure");
    if (frame) {
      gsap.fromTo(
        frame,
        { scale: 0.86, rotate: 2.5, autoAlpha: 0.35 },
        {
          scale: 1,
          rotate: 0,
          autoAlpha: 1,
          ease: "none",
          scrollTrigger: { trigger: slide, containerAnimation: tween, start: "left 100%", end: "left 58%", scrub: true },
        },
      );
    }
    const inner = slide.querySelector("[data-img-inner]");
    if (inner) {
      gsap.fromTo(
        inner,
        { xPercent: 3, scale: 1.07 },
        {
          xPercent: -3,
          scale: 1.07,
          ease: "none",
          scrollTrigger: { trigger: slide, containerAnimation: tween, start: "left right", end: "right left", scrub: true },
        },
      );
    }
  });
}

/* ------------------------------------------------------------------ */
/* Gulshan Cafe: order pipeline + sample order console                */
/* ------------------------------------------------------------------ */
export function pipeline(ctx: gsap.Context) {
  const wrap = document.querySelector<HTMLElement>("[data-pipe]");
  if (!wrap) return;
  const steps = q("[data-pipe-step]", wrap);
  const bodies = steps.map((s) => s.querySelector("[data-pipe-body]"));
  const dots = steps.map((s) => s.querySelector("[data-pipe-dot]"));
  const lines = q("[data-pipe-at]");

  const line = wrap.querySelector("[data-pipe-line]");
  if (line) {
    gsap.fromTo(
      line,
      { scaleY: 0 },
      { scaleY: 1, ease: "none", scrollTrigger: { trigger: wrap, start: "top 62%", end: "bottom 62%", scrub: true } },
    );
  }

  gsap.set(bodies, { autoAlpha: 0.35 });
  gsap.set(lines, { autoAlpha: 0.15 });

  let current = -2;
  const activate = ctx.add("pipelineActivate", (i: number) => {
    if (i === current) return;
    current = i;
    steps.forEach((_, j) => {
      gsap.to(bodies[j], { autoAlpha: j <= i ? 1 : 0.35, duration: 0.5, overwrite: "auto" });
      gsap.to(dots[j], {
        backgroundColor: j <= i ? "#c78f76" : "#2a2622",
        color: j <= i ? "#141210" : "#f7f6f1",
        scale: j === i ? 1.18 : 1,
        duration: 0.5,
        ease: "back.out(2)",
        overwrite: "auto",
      });
    });
    lines.forEach((l) => {
      const at = Number(l.dataset.pipeAt);
      gsap.to(l, {
        autoAlpha: at <= i ? 1 : 0.15,
        backgroundColor: at === i ? "rgba(199, 143, 118, 0.16)" : "rgba(199, 143, 118, 0)",
        duration: 0.45,
        overwrite: "auto",
      });
    });
  }) as (i: number) => void;

  steps.forEach((step, i) => {
    ScrollTrigger.create({
      trigger: step,
      start: "top 62%",
      end: "bottom 62%",
      // enter/leave callbacks also fire for steps skipped by a fast scroll
      onEnter: () => activate(i),
      onEnterBack: () => activate(i),
      onLeaveBack: () => activate(i - 1),
    });
  });
}

/* Transition table: closed cells settle, then the allowed ones pop in. */
export function matrix() {
  q("[data-matrix]").forEach((m) => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: m, start: "top 80%", toggleActions: PLAY_ONCE } });
    tl.fromTo(q('[data-matrix-cell="no"]', m), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, stagger: 0.012 }, 0).fromTo(
      q('[data-matrix-cell="ok"]', m),
      { scale: 0, rotate: -30 },
      { scale: 1, rotate: 0, duration: 0.7, ease: "back.out(2)", stagger: 0.05 },
      0.25,
    );
  });
}
