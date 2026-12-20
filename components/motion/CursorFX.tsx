"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const MAGNETIC = ".btn, .nav-pill, [data-magnetic]";
const VIEW = "[data-cursor-target]";
const BUTTON = ".btn, .nav-pill, button, [role='button']";
const LINK = "a, summary, label, select";
const LENS = "h1, h2, [data-cursor='lens']";

/** Walks up to the first element with a solid-ish background and reports its lightness. */
function toneOf(el: Element | null, cache: WeakMap<Element, "light" | "dark">): "light" | "dark" | null {
  for (let n = el; n && n !== document.documentElement; n = n.parentElement) {
    const hit = cache.get(n);
    if (hit) return hit;
    const m = getComputedStyle(n).backgroundColor.match(/[\d.]+/g);
    if (m && (m.length < 4 || Number(m[3]) > 0.5)) {
      const [r, g, b] = m.map(Number);
      const tone = 0.2126 * r + 0.7152 * g + 0.0722 * b > 150 ? "light" : "dark";
      cache.set(n, tone);
      return tone;
    }
  }
  return null;
}

/**
 * Site-wide pointer effects, desktop with a fine pointer only (touch and
 * reduced motion keep the native cursor):
 *  - a lime dot plus a trailing ring that stretches along fast movement;
 *  - the ring changes by what it is over: a halo on links, a labelled disc on
 *    project visuals, an inverting lens on big headlines, a crisp dot on buttons;
 *    it switches to lime-600 on light surfaces;
 *  - buttons are magnetic and their fill blooms from the entry point.
 * Everything is delegated from the document, so it survives navigation.
 */
export function CursorFX() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!root || !fine.matches || reduce.matches) return;

    const html = document.documentElement;
    const dot = root.querySelector<HTMLElement>(".cfx-dot")!;
    const ring = root.querySelector<HTMLElement>(".cfx-ring")!;
    const label = root.querySelector<HTMLElement>(".cfx-label")!;
    const tones = new WeakMap<Element, "light" | "dark">();
    html.classList.add("has-cursor");

    const pos = { x: -100, y: -100 };
    const ringPos = { x: -100, y: -100 };
    let state = "";
    let magnet: HTMLElement | null = null;
    let seen = false;
    const press = { s: 1 };

    const setState = (next: string) => {
      if (next === state) return;
      state = next;
      root.dataset.state = next;
    };

    const bloomFrom = (el: HTMLElement, e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };

    const releaseMagnet = (e?: PointerEvent) => {
      if (!magnet) return;
      if (e) bloomFrom(magnet, e);
      gsap.to(magnet, { x: 0, y: 0, duration: 1, ease: "elastic.out(1, 0.35)", overwrite: "auto" });
      const kids = magnet.children;
      if (kids.length) gsap.to(kids, { x: 0, y: 0, duration: 1, ease: "elastic.out(1, 0.35)", overwrite: "auto" });
      magnet = null;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (!seen) {
        seen = true;
        ringPos.x = pos.x;
        ringPos.y = pos.y;
        root.dataset.hidden = "false";
      }
      gsap.set(dot, { x: pos.x, y: pos.y });

      const m = (e.target as Element).closest<HTMLElement>(MAGNETIC);
      if (m !== magnet) {
        releaseMagnet(e);
        if (m) {
          magnet = m;
          bloomFrom(m, e);
        }
      }
      if (magnet) {
        const r = magnet.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        gsap.to(magnet, { x: dx * 0.22, y: dy * 0.38, duration: 0.6, ease: "power3.out", overwrite: "auto" });
        gsap.to(magnet.children, { x: dx * 0.1, y: dy * 0.14, duration: 0.6, ease: "power3.out", overwrite: "auto" });
      }
    };

    const onOver = (e: PointerEvent) => {
      const t = e.target as Element;
      const tone = toneOf(t, tones);
      if (tone) root.dataset.tone = tone;

      const view = t.closest<HTMLElement>(VIEW);
      if (view) {
        label.textContent = view.dataset.cursorTarget || "View";
        return setState("view");
      }
      if (t.closest(BUTTON)) return setState("button");
      if (t.closest(LINK)) return setState("link");
      if (t.closest(LENS)) return setState("lens");
      setState("");
    };

    const onDown = () => gsap.to(press, { s: 0.75, duration: 0.25, ease: "power3.out", overwrite: true });
    const onUp = () => gsap.to(press, { s: 1, duration: 0.7, ease: "elastic.out(1, 0.4)", overwrite: true });
    const onLeave = () => {
      root.dataset.hidden = "true";
      seen = false;
      releaseMagnet();
    };

    // Ring follows with an eased lag and stretches along its direction of travel.
    let last = performance.now();
    const tick = () => {
      const now = performance.now();
      const dt = Math.min(64, now - last) / 16.67;
      last = now;
      const k = 1 - Math.pow(1 - 0.2, dt);
      const vx = pos.x - ringPos.x;
      const vy = pos.y - ringPos.y;
      ringPos.x += vx * k;
      ringPos.y += vy * k;
      const plain = state === "" || state === "link";
      const speed = plain ? Math.min(Math.hypot(vx, vy) / 160, 0.45) : 0;
      gsap.set(ring, {
        x: ringPos.x,
        y: ringPos.y,
        rotation: speed > 0.02 ? (Math.atan2(vy, vx) * 180) / Math.PI : 0,
        scaleX: (1 + speed) * press.s,
        scaleY: (1 - speed * 0.45) * press.s,
      });
    };
    gsap.ticker.add(tick);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("pointerdown", onDown, { passive: true });
    document.addEventListener("pointerup", onUp, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      releaseMagnet();
      html.classList.remove("has-cursor");
    };
  }, []);

  return (
    <div ref={rootRef} className="cfx" data-hidden="true" aria-hidden="true">
      <div className="cfx-ring">
        <span className="cfx-label" />
      </div>
      <div className="cfx-dot" />
    </div>
  );
}
