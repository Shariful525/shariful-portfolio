"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getLenis, setLenis } from "./smooth";

gsap.registerPlugin(ScrollTrigger);

/**
 * Site-wide smooth scrolling. Lenis eases the mouse wheel (slower and softer
 * than native) and drives the window's real scroll position, so CSS sticky
 * and ScrollTrigger pins keep working. It runs on GSAP's ticker so scrubbed
 * animations and the scroll stay in the same frame. Touch keeps native
 * scrolling; with reduced motion Lenis is not started at all.
 */
export function SmoothScroll() {
  // "#top" links (footer "To the top", the homepage wordmark) go to the very top
  // of the page. The hero is position: sticky, so it always measures as already
  // on screen and a normal anchor jump (native or Lenis) would barely move.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href="#top"]');
      if (!link) return;
      e.preventDefault();
      e.stopPropagation(); // keep Lenis's own anchor handler from re-targeting the sticky hero
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(0, { duration: 1.6 });
      else window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      history.replaceState(null, "", window.location.pathname + window.location.search);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      lerp: 0.075, // lower = longer, softer glide
      wheelMultiplier: 0.8, // each wheel notch travels 80% of the native distance
      anchors: true, // in-page links (#work, #contact…) glide instead of jumping
      allowNestedScroll: true, // horizontal galleries and code blocks scroll natively
    });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    setLenis(lenis);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  return null;
}
