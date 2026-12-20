"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import {
  blockReveals,
  capCards,
  capHover,
  floatCards,
  imageReveals,
  splitReveals,
  tagMarkers,
  facts,
} from "../motion/lib";
import { caseIntro, caseStage, flowDiagram, hGallery, matrix, pipeline } from "../motion/case";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

/**
 * Motion orchestrator for a case study: the same vocabulary as the homepage
 * (masked lines, clip reveals, bento cards) plus each project's own set piece.
 * Functions whose markup is absent on a page simply do nothing.
 */
export function CaseMotion() {
  useGSAP(() => {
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
        caseIntro();
        caseStage(desktop);
        splitReveals(desktop);
        blockReveals();
        imageReveals(desktop);
        floatCards(desktop);
        tagMarkers();
        facts();
        capCards(desktop);
        flowDiagram(desktop);
        hGallery(desktop);
        pipeline(ctx);
        matrix();

        const finePointer = window.matchMedia("(pointer: fine)").matches;
        const cleanupCards = desktop && finePointer ? capHover() : undefined;

        document.fonts?.ready.then(() => ScrollTrigger.refresh());

        return () => {
          cleanupCards?.();
        };
      },
    );

    return () => mm.revert();
  });

  return null;
}
