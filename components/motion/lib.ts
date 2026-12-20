/**
 * Shared GSAP motion library for the editorial pages (homepage + case studies).
 * Every function is called inside a gsap.matchMedia() context, so all tweens and
 * ScrollTriggers it creates are reverted together.
 */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

export const q = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T>(sel));

/**
 * Play once, but keep the trigger alive. (`once: true` self-kills inside
 * ScrollTrigger's refresh loop, which can break a matchMedia rebuild.)
 */
export const PLAY_ONCE = "play none none none";

export const CLIP_FROM: Record<string, string> = {
  up: "inset(100% 0% 0% 0%)",
  left: "inset(0% 100% 0% 0%)",
  center: "inset(50% 50% 50% 50%)",
  diagonal: "polygon(0% 100%, 0% 100%, 0% 100%, 0% 100%)",
};
export const CLIP_TO: Record<string, string> = {
  up: "inset(0% 0% 0% 0%)",
  left: "inset(0% 0% 0% 0%)",
  center: "inset(0% 0% 0% 0%)",
  diagonal: "polygon(0% 100%, 0% 0%, 100% 0%, 100% 100%)",
};

/* ------------------------------------------------------------------ */
/* Scroll text: masked line / word reveals via SplitText               */
/* ------------------------------------------------------------------ */
export function splitReveals(desktop: boolean) {
  q("[data-split]").forEach((el) => {
    const mode = el.dataset.split === "words" ? "words" : "lines";
    SplitText.create(el, {
      type: mode === "words" ? "words,lines" : "lines",
      mask: mode,
      autoSplit: true,
      onSplit(self) {
        gsap.set(el, { visibility: "visible" });
        const targets = mode === "words" ? self.words : self.lines;
        return gsap.fromTo(
          targets,
          { yPercent: mode === "words" ? 120 : 110, rotate: mode === "lines" && desktop ? 2.5 : 0 },
          {
            yPercent: 0,
            rotate: 0,
            duration: mode === "words" ? 1.1 : 1.25,
            ease: "expo.out",
            stagger: mode === "words" ? 0.045 : 0.1,
            scrollTrigger: { trigger: el, start: "top 88%", toggleActions: PLAY_ONCE },
          },
        );
      },
    });
  });
}

/* Labels / paragraphs / metadata — each with its own rhythm */
export function blockReveals() {
  q("[data-reveal]").forEach((el) => {
    gsap.fromTo(
      el,
      { autoAlpha: 0, y: 24 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 1.05,
        ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 90%", toggleActions: PLAY_ONCE },
      },
    );
  });

  q("[data-stagger]").forEach((group) => {
    gsap.fromTo(
      group.children,
      { autoAlpha: 0, y: 18 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.85,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: group, start: "top 88%", toggleActions: PLAY_ONCE },
      },
    );
  });

  q("[data-rule]").forEach((el) => {
    gsap.fromTo(
      el,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 1.4,
        ease: "power4.inOut",
        scrollTrigger: { trigger: el, start: "top 92%", toggleActions: PLAY_ONCE },
      },
    );
  });
}

/* ------------------------------------------------------------------ */
/* Images: clip-path reveal + scale-from-larger + parallax             */
/* ------------------------------------------------------------------ */
export function imageReveals(desktop: boolean) {
  q("[data-img-reveal]").forEach((media) => {
    const kind = media.dataset.imgReveal ?? "up";
    const inner = media.querySelector<HTMLElement>("[data-img-inner]");
    const tl = gsap.timeline({
      scrollTrigger: { trigger: media, start: desktop ? "top 82%" : "top 88%", toggleActions: PLAY_ONCE },
    });
    tl.fromTo(
      media,
      { clipPath: CLIP_FROM[kind] ?? CLIP_FROM.up },
      { clipPath: CLIP_TO[kind] ?? CLIP_TO.up, duration: kind === "diagonal" ? 1.7 : 1.5, ease: "power4.inOut" },
    );
    if (inner) {
      tl.fromTo(inner, { scale: 1.35 }, { scale: 1, duration: 2, ease: "expo.out" }, 0.15);
    }
  });

  q("[data-parallax]").forEach((media) => {
    const inner = media.querySelector<HTMLElement>("[data-img-inner]");
    if (!inner) return;
    const amount = Number(media.dataset.parallax || 6) * (desktop ? 1 : 0.5);
    gsap.fromTo(
      inner,
      { yPercent: -amount },
      {
        yPercent: amount,
        ease: "none",
        scrollTrigger: { trigger: media, start: "top bottom", end: "bottom top", scrub: true },
      },
    );
  });
}

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

/* Section tags: the mint marker spins into place as the tag appears. */
export function tagMarkers() {
  q("[data-tag-marker]").forEach((m) => {
    gsap.fromTo(
      m,
      { scale: 0, rotate: -135 },
      {
        scale: 1,
        rotate: 0,
        duration: 1.1,
        ease: "back.out(2.2)",
        scrollTrigger: { trigger: m, start: "top 90%", toggleActions: PLAY_ONCE },
      },
    );
  });
}

/* Facts strip: hairline draws, then each fact rises with its icon spinning in. */
export function facts() {
  q("[data-facts]").forEach((wrap) => {
    const tl = gsap.timeline({
      scrollTrigger: { trigger: wrap, start: "top 85%", toggleActions: PLAY_ONCE },
    });
    const rule = wrap.querySelector("[data-facts-rule]");
    if (rule) tl.fromTo(rule, { scaleX: 0 }, { scaleX: 1, duration: 1.3, ease: "power4.inOut" }, 0);
    tl.fromTo(
      q("[data-fact]", wrap),
      { autoAlpha: 0, y: 30 },
      { autoAlpha: 1, y: 0, duration: 1, ease: "expo.out", stagger: 0.12 },
      0.3,
    );
    // Icons are optional (the case-study facts have none).
    const icons = q("[data-fact-icon]", wrap);
    if (icons.length) {
      tl.fromTo(
        icons,
        { scale: 0, rotate: -90 },
        { scale: 1, rotate: 0, duration: 0.9, ease: "back.out(1.8)", stagger: 0.12 },
        0.4,
      );
    }
  });
}

/**
 * Positioning: the ink panel opens from an inset card to full bleed as it
 * arrives, then pins (desktop) while the statement fills word by word —
 * the highlighted phrase underlines itself and the inline UI / API tokens
 * pop in at their place in the sentence. A progress hairline tracks it all.
 */
export function positioning(desktop: boolean) {
  const pin = document.querySelector<HTMLElement>("[data-fill-pin]");
  if (!pin) return;

  const panel = pin.querySelector("[data-fill-panel]");
  if (panel) {
    gsap.fromTo(
      panel,
      { clipPath: desktop ? "inset(6% 3.5% 6% 3.5% round 40px)" : "inset(3% 3% 3% 3% round 24px)" },
      {
        clipPath: "inset(0% 0% 0% 0% round 0px)",
        ease: "none",
        scrollTrigger: { trigger: pin, start: "top bottom", end: "top top", scrub: true },
      },
    );
  }

  const tl = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: desktop
      ? { trigger: pin, start: "top top", end: "+=150%", scrub: 0.6, pin: true }
      : { trigger: pin, start: "top 70%", end: "bottom 65%", scrub: 0.6 },
  });

  // Document order keeps words, tokens and the underline in reading order.
  q("[data-fill-word], [data-fill-token], [data-fill-line]", pin).forEach((el, i) => {
    const at = i * 0.5;
    if (el.hasAttribute("data-fill-token")) {
      tl.fromTo(el, { scale: 0, rotate: -25 }, { scale: 1, rotate: 0, duration: 1, ease: "back.out(2)" }, at);
    } else if (el.hasAttribute("data-fill-line")) {
      tl.fromTo(el, { scaleX: 0 }, { scaleX: 1, duration: 1.4, ease: "power2.inOut" }, at - 0.3);
    } else {
      tl.fromTo(el, { opacity: 0.12, yPercent: 14 }, { opacity: 1, yPercent: 0, duration: 1 }, at);
    }
  });

  const progress = pin.querySelector("[data-fill-progress]");
  if (progress) tl.fromTo(progress, { scaleX: 0 }, { scaleX: 1, duration: tl.duration() }, 0);
}

/**
 * Capability cards: each card is unveiled by a clip-path wipe, its content
 * rides up inside the mask and the icon spins into place. On desktop the
 * reveal is offset by column so a row sweeps left to right, and the large
 * watermark icons drift against the scroll.
 */
export function capCards(desktop: boolean) {
  q("[data-cap-grid]").forEach((grid) => capGrid(grid, desktop));
}

function capGrid(grid: HTMLElement, desktop: boolean) {
  const box = grid.getBoundingClientRect();

  q("[data-cap-card]", grid).forEach((card) => {
    const o = desktop ? ((card.getBoundingClientRect().left - box.left) / box.width) * 0.45 : 0;
    const inner = card.querySelector("[data-cap-inner]");
    const icon = card.querySelector("[data-cap-icon]");
    const mark = card.querySelector("[data-cap-watermark]");

    const tl = gsap.timeline({
      scrollTrigger: { trigger: card, start: desktop ? "top 85%" : "top 90%", toggleActions: PLAY_ONCE },
    });
    tl.fromTo(
      card,
      { clipPath: "inset(100% 0% 0% 0% round 22px)" },
      { clipPath: "inset(0% 0% 0% 0% round 22px)", duration: 1.2, ease: "power4.inOut" },
      o,
    );
    if (inner) tl.fromTo(inner, { yPercent: 22 }, { yPercent: 0, duration: 1.4, ease: "expo.out" }, o + 0.2);
    if (icon) {
      tl.fromTo(icon, { scale: 0.2, rotate: -40 }, { scale: 1, rotate: 0, duration: 1, ease: "back.out(1.7)" }, o + 0.5);
    }
    if (mark) {
      tl.fromTo(mark, { rotate: -30, scale: 0.6 }, { rotate: 0, scale: 1, duration: 1.8, ease: "expo.out" }, o + 0.3);
      if (desktop) {
        gsap.fromTo(
          mark,
          { yPercent: 14 },
          {
            yPercent: -14,
            ease: "none",
            scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      }
    }
  });
}

/* Desktop card hover: a mint spotlight follows the cursor and the icon is gently pulled toward it. */
export function capHover() {
  const offs: Array<() => void> = [];
  q("[data-cap-card]").forEach((card) => {
    const icon = card.querySelector<HTMLElement>("[data-cap-icon]");
    if (!icon) return;
    const xTo = gsap.quickTo(icon, "x", { duration: 0.6, ease: "power3.out" });
    const yTo = gsap.quickTo(icon, "y", { duration: 0.6, ease: "power3.out" });
    const move = (e: PointerEvent) => {
      const r = card.getBoundingClientRect();
      const px = e.clientX - r.left;
      const py = e.clientY - r.top;
      card.style.setProperty("--mx", `${px}px`);
      card.style.setProperty("--my", `${py}px`);
      xTo((px / r.width - 0.5) * 22);
      yTo((py / r.height - 0.5) * 22);
    };
    const enter = () => gsap.to(icon, { rotate: -8, scale: 1.08, duration: 0.6, ease: "back.out(2)", overwrite: "auto" });
    const leave = () => {
      xTo(0);
      yTo(0);
      gsap.to(icon, { rotate: 0, scale: 1, duration: 0.6, ease: "power3.out", overwrite: "auto" });
    };
    card.addEventListener("pointermove", move);
    card.addEventListener("pointerenter", enter);
    card.addEventListener("pointerleave", leave);
    offs.push(() => {
      card.removeEventListener("pointermove", move);
      card.removeEventListener("pointerenter", enter);
      card.removeEventListener("pointerleave", leave);
    });
  });
  return () => offs.forEach((off) => off());
}

/* ------------------------------------------------------------------ */
/* Technical expertise                                                 */
/* ------------------------------------------------------------------ */

/* Crossing ribbons: wipe in, then an endless marquee that scrolling speeds up. */
export function ribbons() {
  q("[data-ribbon]").forEach((rb) => {
    const track = rb.querySelector("[data-ribbon-track]");
    if (!track) return;
    const leftward = rb.dataset.ribbon === "up";
    gsap.fromTo(
      rb,
      { clipPath: leftward ? "inset(0% 100% 0% 0%)" : "inset(0% 0% 0% 100%)" },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 1.5,
        ease: "expo.inOut",
        delay: leftward ? 0 : 0.15,
        scrollTrigger: { trigger: rb, start: "top 95%", toggleActions: PLAY_ONCE },
      },
    );
    // Three copies of the words: one third is exactly one loop.
    const loop = gsap.fromTo(
      track,
      { xPercent: leftward ? 0 : -100 / 3 },
      { xPercent: leftward ? -100 / 3 : 0, duration: 34, ease: "none", repeat: -1, paused: true },
    );
    ScrollTrigger.create({
      trigger: rb,
      start: "top bottom",
      end: "bottom top",
      onToggle: (self) => (self.isActive ? loop.resume() : loop.pause()),
      onUpdate: (self) => {
        const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 250, 7);
        gsap.fromTo(loop, { timeScale: boost }, { timeScale: 1, duration: 1.1, ease: "power2.out", overwrite: true });
      },
    });
  });
}

/**
 * The stack as six isometric layers. Desktop: the layers drop into place as
 * the stage arrives, then it pins; the stack opens and each layer slides out
 * in turn while the panel beside it swaps to that layer. Mobile: the stack
 * drops and opens on scroll, and the layer panels reveal as cards.
 * Returns a cleanup for the pointer listener.
 */
export function stackLayers(desktop: boolean, ctx: gsap.Context) {
  const stage = document.querySelector<HTMLElement>("[data-xp]");
  const iso = stage?.querySelector<HTMLElement>("[data-xp-iso]");
  if (!stage || !iso) return;
  const slabs = q("[data-xp-slab]", stage);
  const panels = q("[data-xp-panel]", stage);
  const navItems = q("[data-xp-nav-item]", stage);
  const navFills = q("[data-xp-nav-fill]", stage);
  const n = slabs.length;
  const mid = (n - 1) / 2;
  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
  const SHUT = 1.05 * rem; // just over a slab's thickness
  const OPEN = (desktop ? 2.9 : 1.7) * rem;
  const depth = (gap: number) => (i: number) => (mid - i) * gap;

  const slots = q("[data-xp-slot]", stage);
  gsap.set(slabs, { "--dim": 0, z: depth(SHUT) });

  // Entrance: bottom layer first, each one falling onto the last while the stack turns.
  // It moves the slots and --spin, so it never fights the walk-through (slabs, --rz).
  const drop = gsap.timeline({
    scrollTrigger: {
      trigger: stage,
      start: "top bottom",
      end: desktop ? "top top" : "top 30%",
      scrub: 0.6,
    },
  });
  drop
    .fromTo(
      slots,
      { z: (i: number) => 640 + (n - i) * 40 },
      { z: 0, ease: "power3.out", stagger: { each: 0.14, from: "end" }, duration: 1 },
      0,
    )
    .fromTo(iso, { "--spin": "-37deg" }, { "--spin": "0deg", ease: "power2.out", duration: 1.7 }, 0);

  if (!desktop) {
    gsap.fromTo(
      slabs,
      { z: depth(SHUT) },
      {
        z: depth(OPEN),
        ease: "power2.inOut",
        immediateRender: false,
        scrollTrigger: { trigger: stage, start: "top 30%", end: "top -25%", scrub: 0.6 },
      },
    );
    panels.forEach((panel) => {
      const title = panel.querySelector("[data-xp-title]");
      const tools = panel.querySelectorAll("[data-xp-tools] > li");
      const tl = gsap.timeline({ scrollTrigger: { trigger: panel, start: "top 82%", toggleActions: PLAY_ONCE } });
      if (title) tl.fromTo(title, { yPercent: 110 }, { yPercent: 0, duration: 1, ease: "expo.out" }, 0);
      tl.fromTo(
        tools,
        { autoAlpha: 0, y: 26, scale: 0.92 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.8, stagger: 0.06, ease: "expo.out" },
        0.15,
      );
    });
    return;
  }

  /* ---- desktop: pinned walk through the layers ---- */
  let current = -1;
  const show = ctx.add("xpShow", (i: number) => {
    if (i === current || !panels[i]) return;
    const prev = panels[current];
    current = i;
    if (prev) {
      const parts = prev.querySelectorAll("[data-xp-kicker], [data-xp-copy], [data-xp-tools] > li");
      gsap.to(prev.querySelector("[data-xp-title]"), { yPercent: -110, duration: 0.4, ease: "power2.in", overwrite: true });
      gsap.to(parts, { autoAlpha: 0, y: -12, duration: 0.25, ease: "power1.in", overwrite: true });
      gsap.to(prev, { autoAlpha: 0, duration: 0.01, delay: 0.4, overwrite: true });
    }
    const panel = panels[i];
    gsap.to(panel, { autoAlpha: 1, duration: 0.01, overwrite: true });
    gsap.fromTo(
      panel.querySelector("[data-xp-title]"),
      { yPercent: 110, rotate: 2 },
      { yPercent: 0, rotate: 0, duration: 0.95, ease: "expo.out", delay: 0.12, overwrite: true },
    );
    gsap.fromTo(
      panel.querySelectorAll("[data-xp-kicker], [data-xp-copy]"),
      { autoAlpha: 0, y: 14 },
      { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.08, ease: "power3.out", delay: 0.18, overwrite: true },
    );
    gsap.fromTo(
      panel.querySelectorAll("[data-xp-tools] > li"),
      { autoAlpha: 0, y: 34, rotationX: -55, transformPerspective: 700, transformOrigin: "50% 0%" },
      { autoAlpha: 1, y: 0, rotationX: 0, duration: 0.85, stagger: 0.055, ease: "expo.out", delay: 0.26, overwrite: true },
    );
    navItems.forEach((el, j) =>
      gsap.to(el, { color: j === i ? "#f7f6f1" : "rgba(247, 246, 241, 0.4)", duration: 0.35, overwrite: "auto" }),
    );
    navFills.forEach((el, j) =>
      gsap.to(el, { scaleX: j <= i ? 1 : 0, duration: 0.6, ease: "expo.out", overwrite: "auto" }),
    );
  });

  // First layer shows as the stage arrives, before the pin.
  ScrollTrigger.create({ trigger: stage, start: "top 60%", onEnter: () => current < 0 && show(0) });

  const OPEN_AT = 0.6;
  const LIFT = 1.2 * rem;
  const tl = gsap.timeline({
    defaults: { ease: "power2.inOut" },
    onUpdate() {
      const t = this.time();
      if (t > 0) show(Math.max(0, Math.min(n - 1, Math.floor(t - OPEN_AT + 0.02))));
    },
    scrollTrigger: {
      trigger: stage,
      start: "top top",
      end: () => `+=${window.innerHeight * 3}`,
      pin: true,
      scrub: 0.8,
      invalidateOnRefresh: true,
    },
  });
  tl.fromTo(slabs, { z: depth(SHUT) }, { z: depth(OPEN), duration: OPEN_AT, immediateRender: false }, 0).fromTo(
    iso,
    { "--rz": "-45deg" },
    { "--rz": "-30deg", duration: n + OPEN_AT + 0.4, ease: "none", immediateRender: false },
    0,
  );
  slabs.forEach((slab, i) => {
    const t = OPEN_AT + i;
    const others = slabs.filter((_, j) => j !== i);
    // Local +y runs toward the viewer's right, so the layer clears the ones above it.
    tl.to(slab, { yPercent: 50, z: depth(OPEN)(i) + LIFT, "--dim": 0, duration: 0.35, ease: "power3.out" }, t)
      .to(others, { "--dim": 0.55, duration: 0.25 }, t)
      .to(slab, { yPercent: 0, z: depth(OPEN)(i), duration: 0.35 }, t + 0.65);
  });
  tl.to(slabs, { "--dim": 0, duration: 0.3 }, n + OPEN_AT - 0.1);

  // Pointer parallax on the whole scene (fine pointers only).
  if (!window.matchMedia("(pointer: fine)").matches) return;
  const tilt = stage.querySelector<HTMLElement>("[data-xp-tilt]");
  if (!tilt) return;
  const toX = gsap.quickTo(tilt, "x", { duration: 0.9, ease: "power3.out" });
  const toY = gsap.quickTo(tilt, "y", { duration: 0.9, ease: "power3.out" });
  const onMove = (e: PointerEvent) => {
    toX((e.clientX / window.innerWidth - 0.5) * 28);
    toY((e.clientY / window.innerHeight - 0.5) * 18);
  };
  stage.addEventListener("pointermove", onMove);
  return () => stage.removeEventListener("pointermove", onMove);
}

/**
 * Experience staircase. Cards: each surface wipes up, its contents rise and
 * the layer tags pop (desktop: left to right as one sequence; mobile: each
 * card on its own). Desktop also scrubs the climb: a marker runs along each
 * tread and up each riser while the stair line draws behind it and the year
 * chips pop as it reaches them.
 */
export function careerStairs(desktop: boolean) {
  const wrap = document.querySelector<HTMLElement>("[data-stairs]");
  if (!wrap) return;
  const steps = q("[data-step]", wrap);
  const CLIP_IN = "inset(0% 0% 0% 0% round 28px)";

  const reveal = (step: HTMLElement, tl: gsap.core.Timeline, at: number) => {
    const surface = step.querySelector("[data-step-surface]");
    tl.fromTo(
      surface,
      { clipPath: "inset(100% 0% 0% 0% round 28px)" },
      { clipPath: CLIP_IN, duration: 1.25, ease: "expo.inOut" },
      at,
    )
      .fromTo(
        step.querySelectorAll("[data-step-part]"),
        { autoAlpha: 0, y: 30 },
        { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.07, ease: "expo.out" },
        at + 0.45,
      )
      .fromTo(
        step.querySelectorAll("[data-step-layer]"),
        { scale: 0, rotate: -14 },
        { scale: 1, rotate: 0, duration: 0.6, stagger: 0.05, ease: "back.out(2.2)" },
        at + 0.8,
      )
      // Drop the clip once open so the hover shadow isn't cut off.
      .set(surface, { clipPath: "none" }, at + 1.3);
  };

  if (!desktop) {
    steps.forEach((step) => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: step, start: "top 85%", toggleActions: PLAY_ONCE } });
      tl.fromTo(
        step.querySelector("[data-step-chip]"),
        { scale: 0 },
        { scale: 1, duration: 0.6, ease: "back.out(2)" },
        0,
      );
      reveal(step, tl, 0.1);
    });
    return;
  }

  const cards = gsap.timeline({ scrollTrigger: { trigger: wrap, start: "top 75%", toggleActions: PLAY_ONCE } });
  steps.forEach((step, i) => reveal(step, cards, i * 0.2));

  const ball = wrap.querySelector<HTMLElement>("[data-stair-ball]");
  const treads = steps.map((s) => s.querySelector<HTMLElement>("[data-tread]"));
  const risers = steps.map((s) => s.querySelector<HTMLElement>("[data-riser]"));
  const chips = steps.map((s) => s.querySelector<HTMLElement>("[data-step-chip]"));
  if (!ball || treads.some((t) => !t)) return;

  // Offsets ignore transforms, so the scaled-down lines still measure true.
  const geo = (i: number) => {
    const s = steps[i];
    const t = treads[i] as HTMLElement;
    const x0 = s.offsetLeft + t.offsetLeft;
    return { x0, x1: x0 + t.offsetWidth, y: s.offsetTop + t.offsetTop + t.offsetHeight / 2 };
  };

  gsap.set(ball, { xPercent: -50, yPercent: -50 });
  const climb = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: { trigger: wrap, start: "top 72%", end: "top 8%", scrub: 0.6, invalidateOnRefresh: true },
  });
  climb
    .fromTo(ball, { x: () => geo(0).x0, y: () => geo(0).y }, { x: () => geo(0).x1, duration: 1 }, 0)
    .fromTo(treads[0], { scaleX: 0 }, { scaleX: 1, duration: 1 }, 0)
    .fromTo(chips[0], { scale: 0 }, { scale: 1, duration: 0.3, ease: "back.out(2)" }, 0);
  for (let i = 1; i < steps.length; i++) {
    const t = 1 + (i - 1) * 1.6;
    climb
      .to(ball, { y: () => geo(i).y, duration: 0.6 }, t)
      .fromTo(risers[i], { scaleY: 0 }, { scaleY: 1, duration: 0.6 }, t)
      .fromTo(chips[i], { scale: 0 }, { scale: 1, duration: 0.3, ease: "back.out(2)" }, t + 0.45)
      .to(ball, { x: () => geo(i).x1, duration: 1 }, t + 0.6)
      .fromTo(treads[i], { scaleX: 0 }, { scaleX: 1, duration: 1 }, t + 0.6);
  }
}

/* Contact: oversized outlined monogram drifts with scroll */
export function drift() {
  q("[data-drift]").forEach((el) => {
    gsap.fromTo(
      el,
      { xPercent: -6, rotate: -3 },
      {
        xPercent: 6,
        rotate: 2,
        ease: "none",
        scrollTrigger: {
          trigger: el.parentElement ?? el,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      },
    );
  });
}

/* Desktop project hover: a clay "View" chip follows the cursor */


/* ------------------------------------------------------------------ */
/* Selected work: card deck                                            */
/* ------------------------------------------------------------------ */

/**
 * Desktop card deck. Cards are CSS-sticky; as the next card slides up to its
 * own sticky line, the one beneath tilts back, shrinks and dims, so the deck
 * reads as receding into the starfield.
 */
export function stackCards(desktop: boolean) {
  if (!desktop) return;
  const cards = q("[data-stack-card]");
  cards.forEach((card, i) => {
    const next = cards[i + 1];
    const inner = card.querySelector("[data-stack-inner]");
    const shade = card.querySelector("[data-stack-shade]");
    if (!next || !inner) return;
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: next,
        start: "top bottom",
        end: () => `top ${parseFloat(getComputedStyle(next).top) || 0}px`,
        scrub: true,
        invalidateOnRefresh: true,
      },
    });
    tl.fromTo(
      inner,
      { scale: 1, rotationX: 0, transformPerspective: 1400 },
      { scale: 0.9, rotationX: 7, transformPerspective: 1400 },
      0,
    );
    if (shade) tl.fromTo(shade, { opacity: 0 }, { opacity: 0.6 }, 0);
  });
}

/** Floating screenshots: wipe up into view, then drift against the scroll. */
export function floatCards(desktop: boolean) {
  q("[data-float]").forEach((el) => {
    const amt = Number(el.dataset.float || 10) * (desktop ? 1 : 0.5);
    gsap.fromTo(
      el,
      { clipPath: "inset(100% 0% 0% 0%)", y: 50 },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        y: 0,
        duration: 1.4,
        ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 95%", toggleActions: PLAY_ONCE },
      },
    );
    gsap.fromTo(
      el,
      { yPercent: amt },
      {
        yPercent: -amt,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
      },
    );
  });
}

/* Starfield layers drift at different speeds for depth. */
export function starDrift() {
  q("[data-stars]").forEach((layer) => {
    const far = layer.dataset.stars === "far";
    gsap.fromTo(
      layer,
      { yPercent: far ? 4 : 8 },
      {
        yPercent: far ? -4 : -8,
        ease: "none",
        scrollTrigger: { trigger: layer.parentElement ?? layer, start: "top bottom", end: "bottom top", scrub: true },
      },
    );
  });
}
