import type { ProjectTheme } from "./projects";
import type { Tone } from "./studies";

/** Per-project surfaces, shared by the homepage deck and the case studies. */
export const THEMES: Record<
  ProjectTheme,
  {
    /** Card / stage surface + text colour. */
    surface: string;
    dark: boolean;
    muted: string;
    chip: string;
    badge: string;
    mark: string;
    /** Accent for the full stop after a case-study title (on the dark hero). */
    dot: string;
    /** Role pill on the dark case-study hero. */
    heroBadge: string;
    button: "solid" | "dark";
  }
> = {
  sage: {
    surface: "bg-sage text-ink",
    dark: false,
    muted: "text-ink/65",
    chip: "border-ink/20 text-ink/75",
    badge: "bg-ink text-sage",
    mark: "bg-ink",
    dot: "text-sage",
    heroBadge: "bg-sage text-ink",
    button: "dark",
  },
  forest: {
    surface: "bg-[#0e2a1c] text-paper",
    dark: true,
    muted: "text-paper/65",
    chip: "border-white/20 text-paper/80",
    badge: "bg-lime-300 text-ink",
    mark: "bg-lime-300",
    dot: "text-lime-300",
    heroBadge: "bg-lime-300 text-ink",
    button: "solid",
  },
  clay: {
    surface: "bg-clay text-ink",
    dark: false,
    muted: "text-ink/70",
    chip: "border-ink/25 text-ink/80",
    badge: "bg-ink text-clay",
    mark: "bg-ink",
    dot: "text-clay",
    heroBadge: "bg-clay text-ink",
    button: "dark",
  },
};

/** Bento card tones. */
export const TONES: Record<Tone, { card: string; dark: boolean }> = {
  ink: { card: "bg-ink text-paper", dark: true },
  charcoal: { card: "bg-charcoal text-paper", dark: true },
  white: { card: "bg-white text-ink ring-1 ring-inset ring-ink/[0.06]", dark: false },
  sand: { card: "bg-sand text-ink", dark: false },
  sage: { card: "bg-sage text-ink", dark: false },
  clay: { card: "bg-clay text-ink", dark: false },
};
