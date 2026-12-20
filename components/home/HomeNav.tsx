"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { IconArrowUpRight, IconFileCv } from "@tabler/icons-react";
import { NAV_LINKS, PROFILE } from "./content";
import { Roll } from "./ui";
import { getLenis } from "../motion/smooth";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Site navigation. On the homepage links are in-page anchors; elsewhere pass
 * `base="/"` so they point back to the homepage sections.
 */
export function HomeNav({ base = "" }: { base?: string }) {
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuTl = useRef<gsap.core.Timeline | null>(null);
  const [open, setOpen] = useState(false);

  // Active-section indicator + hide-on-scroll-down header.
  useGSAP(
    () => {
      const header = headerRef.current;
      if (!header) return;

      NAV_LINKS.forEach(({ id }) => {
        const section = document.getElementById(id);
        if (!section) return;
        ScrollTrigger.create({
          trigger: section,
          start: "top 45%",
          end: "bottom 45%",
          // Measure after the page's pins (created later, in HomeMotion) add their scroll length.
          refreshPriority: -1,
          onToggle: (self) => {
            header
              .querySelectorAll<HTMLElement>(`[data-nav-target="${id}"]`)
              .forEach((link) => {
                link.dataset.active = String(self.isActive);
                if (self.isActive) link.setAttribute("aria-current", "location");
                else link.removeAttribute("aria-current");
              });
          },
        });
      });

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const show = gsap.quickTo(header, "yPercent", { duration: reduce ? 0 : 0.6, ease: "power3.out" });
      // Off the very top the nav sits on a white bar (see .site-nav in editorial.css).
      const markScrolled = (y: number) => {
        header.dataset.scrolled = String(y > 24);
      };
      markScrolled(window.scrollY);
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onRefresh: (self) => markScrolled(self.scroll()),
        onUpdate: (self) => {
          markScrolled(self.scroll());
          if (self.scroll() < 160) show(0);
          else show(self.direction === 1 ? -110 : 0);
        },
      });
    },
    { scope: headerRef },
  );

  // Mobile menu timeline (built once, played / reversed).
  useGSAP(
    () => {
      const menu = menuRef.current;
      if (!menu) return;
      const tl = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });
      tl.set(menu, { visibility: "visible" })
        .fromTo(
          menu,
          { clipPath: "inset(0% 0% 100% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "power4.inOut" },
        )
        .fromTo(
          menu.querySelectorAll("[data-menu-link] > span"),
          { yPercent: 110, rotate: 4 },
          { yPercent: 0, rotate: 0, duration: 1, stagger: 0.07 },
          0.45,
        )
        .fromTo(
          menu.querySelectorAll("[data-menu-meta]"),
          { autoAlpha: 0, y: 16 },
          { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.06 },
          0.7,
        );
      menuTl.current = tl;
      return () => {
        menuTl.current = null;
      };
    },
    { scope: menuRef },
  );

  const close = useCallback((restoreFocus = true) => {
    setOpen(false);
    menuTl.current?.timeScale(1.6).reverse();
    document.documentElement.style.overflow = "";
    getLenis()?.start();
    if (restoreFocus) toggleRef.current?.focus();
  }, []);

  const openMenu = useCallback(() => {
    setOpen(true);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tl = menuTl.current;
    if (tl) {
      tl.timeScale(1).play();
      if (reduce) tl.progress(1);
    }
    document.documentElement.style.overflow = "hidden";
    getLenis()?.stop();
    requestAnimationFrame(() => {
      menuRef.current?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });
    });
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) close(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open, close]);

  return (
    <>
      <header ref={headerRef} className={`site-nav fixed inset-x-0 top-0 ${open ? "z-[80]" : "z-50"}`}>
        <div className="shell flex h-[72px] items-center justify-between md:h-20">
          <a
            href={base || "#top"}
            data-nav-item
            className="flex items-baseline gap-2"
            aria-label={base ? "Shariful Islam, home" : "Shariful Islam, back to top"}
          >
            <span className="text-[1.05rem] font-black uppercase tracking-[-0.04em]">Shariful Islam</span>
          </a>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-10">
              {NAV_LINKS.map((link) => (
                <li key={link.id} data-nav-item>
                  <a
                    href={`${base}#${link.id}`}
                    data-nav-target={link.id}
                    className="nav-link flex items-center gap-2 text-[0.8125rem] font-medium uppercase tracking-[0.12em]"
                  >
                    <span className="nav-dot" aria-hidden="true" />
                    <Roll>{link.label}</Roll>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div data-nav-item className="hidden items-center gap-2 lg:flex">
            <a
              href={PROFILE.resume}
              target="_blank"
              rel="noreferrer"
              className="nav-pill nav-pill-ghost"
            >
              <Roll>Résumé</Roll>
              <IconFileCv size={16} stroke={1.75} aria-hidden="true" />
            </a>
            <a href={`mailto:${PROFILE.email}`} className="nav-pill nav-pill-solid">
              <Roll>Let&rsquo;s talk</Roll>
              <IconArrowUpRight size={16} stroke={2} aria-hidden="true" />
            </a>
          </div>

          <button
            ref={toggleRef}
            type="button"
            data-nav-item
            onClick={() => (open ? close() : openMenu())}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="relative flex h-11 items-center gap-3 text-[0.8125rem] font-bold uppercase tracking-[0.12em] lg:hidden"
          >
            <Roll>{open ? "Close" : "Menu"}</Roll>
            <span className="relative block h-3 w-6" aria-hidden="true">
              <span
                className="absolute left-0 top-0 h-[2px] w-full bg-current transition-transform duration-500 ease-[var(--ease-expo)]"
                style={{ transform: open ? "translateY(5px) rotate(45deg)" : "none" }}
              />
              <span
                className="absolute bottom-0 left-0 h-[2px] w-full bg-current transition-transform duration-500 ease-[var(--ease-expo)]"
                style={{ transform: open ? "translateY(-5px) rotate(-45deg)" : "none" }}
              />
            </span>
          </button>
        </div>
      </header>

      {/* Full-screen mobile menu */}
      <div
        ref={menuRef}
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        inert={!open}
        className="invisible fixed inset-0 z-[60] flex flex-col bg-paper text-ink lg:hidden"
      >
        <div className="shell flex flex-1 flex-col justify-between pb-8 pt-28">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.id} className="border-b border-ink/10 pb-2">
                <a
                  href={`${base}#${link.id}`}
                  onClick={() => close(false)}
                  data-menu-link
                  className="mask-line flex items-baseline gap-4"
                >
                  <span className="text-[clamp(2.4rem,12.4vw,6rem)] font-black uppercase leading-[0.95] tracking-[-0.05em]">
                    {link.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <div className="grid grid-cols-2 gap-6 text-[0.6875rem] uppercase tracking-[0.16em]">
            <div data-menu-meta>
              <p className="text-ink/50">Write</p>
              <a href={`mailto:${PROFILE.email}`} className="mt-2 block font-bold normal-case tracking-normal text-[0.95rem]">
                {PROFILE.email}
              </a>
            </div>
            <div data-menu-meta className="flex flex-col items-end gap-2 text-right">
              <p className="text-ink/50">Elsewhere</p>
              <a href={PROFILE.resume} target="_blank" rel="noreferrer" className="font-bold">Résumé</a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="font-bold">LinkedIn</a>
              <a href={PROFILE.github} target="_blank" rel="noreferrer" className="font-bold">GitHub</a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
