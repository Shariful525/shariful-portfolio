import {
  IconBarcode,
  IconChefHat,
  IconCoffee,
  IconPlaneTilt,
  IconReceipt,
  IconShoppingBag,
  IconTag,
  IconToolsKitchen2,
  IconWorld,
} from "@tabler/icons-react";
import type { CSSProperties } from "react";
import type { ProjectSlug } from "../case/projects";

type VibeName = "visa" | "commerce" | "kitchen";

/**
 * Each project's "vibe": the tint, glow colours and motif that put its glass
 * card in the world of the product it was built for (travel paperwork, an
 * online shop, a busy restaurant kitchen). Purely decorative.
 */
export const VIBES: Record<
  ProjectSlug,
  { name: VibeName; badge: string; mark: string; accent: string }
> = {
  "dream-visa-consultancy": {
    name: "visa",
    badge: "bg-sky-300 text-ink",
    mark: "bg-sky-300",
    accent: "text-sky-300",
  },
  "bd-commerce": {
    name: "commerce",
    badge: "bg-lime-300 text-ink",
    mark: "bg-lime-300",
    accent: "text-lime-300",
  },
  "gulshan-cafe-rms": {
    name: "kitchen",
    badge: "bg-amber-300 text-ink",
    mark: "bg-amber-300",
    accent: "text-amber-300",
  },
};

const chip = (left: string, top: string, delay: string): CSSProperties =>
  ({ left, top, "--d": delay }) as CSSProperties;

function VisaMotif({ slug }: { slug: string }) {
  const route = `vibe-route-${slug}`;
  const stamp = `vibe-stamp-${slug}`;
  return (
    <>
      <svg className="vibe-svg" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
        {/* wireframe globe rising from the bottom-left corner */}
        <g className="vibe-line" transform="translate(150 790)">
          <circle r="340" />
          <ellipse rx="115" ry="340" />
          <ellipse rx="230" ry="340" />
          <ellipse rx="340" ry="115" />
          <ellipse rx="340" ry="230" />
          <line x1="-340" x2="340" />
        </g>
        {/* flight route with a plane flying it */}
        <path id={route} d="M16 690 C 250 150, 760 60, 1140 230" className="vibe-route" />
        <circle cx="16" cy="690" r="6" className="vibe-pin" />
        <circle cx="16" cy="690" r="6" className="vibe-pin-ring" />
        <circle cx="1140" cy="230" r="6" className="vibe-pin" />
        <circle cx="1140" cy="230" r="6" className="vibe-pin-ring vibe-pin-ring-late" />
        <g className="vibe-anim">
          <g className="vibe-plane">
            <animateMotion dur="11s" repeatCount="indefinite" rotate="auto">
              <mpath href={`#${route}`} />
            </animateMotion>
            <path d="M16 0 L5 -2.5 L-4 -14 L-8.5 -14 L-3.5 -2.5 L-11 -2.5 L-14.5 -7 L-17 -7 L-14.5 0 L-17 7 L-14.5 7 L-11 2.5 L-3.5 2.5 L-8.5 14 L-4 14 L5 2.5 Z" />
          </g>
        </g>
      </svg>

      {/* rotating approval-style stamp */}
      <div className="vibe-stamp">
        <svg viewBox="0 0 200 200">
          <defs>
            <path id={stamp} d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
          </defs>
          <circle cx="100" cy="100" r="96" />
          <circle cx="100" cy="100" r="54" />
          <text>
            <textPath href={`#${stamp}`} textLength="462">
              VISA · CONSULTANCY · APPLICATIONS ·
            </textPath>
          </text>
        </svg>
        <IconWorld className="vibe-stamp-icon" size={44} stroke={1.25} />
      </div>
      <span className="vibe-chip" style={chip("34%", "15%", "-3s")}>
        <IconPlaneTilt size={20} stroke={1.5} />
      </span>
    </>
  );
}

function CommerceMotif() {
  return (
    <>
      <div className="vibe-grid" />
      <span className="vibe-chip vibe-chip-lg" style={chip("5%", "16%", "0s")}>
        <IconShoppingBag size={24} stroke={1.5} />
      </span>
      <span className="vibe-chip" style={chip("22%", "27%", "-2s")}>
        <IconTag size={20} stroke={1.5} />
      </span>
      <span className="vibe-chip" style={chip("33%", "13%", "-4s")}>
        <IconBarcode size={20} stroke={1.5} />
      </span>
      <div className="vibe-barcode" />
    </>
  );
}

function KitchenMotif() {
  return (
    <>
      <svg className="vibe-steam" viewBox="0 0 220 260" preserveAspectRatio="xMidYMax meet">
        <path d="M60 250 C 30 200, 90 170, 60 120 S 40 40, 70 0" />
        <path d="M110 250 C 80 200, 140 170, 110 120 S 90 40, 120 0" />
        <path d="M160 250 C 130 200, 190 170, 160 120 S 140 40, 170 0" />
      </svg>
      <div className="vibe-receipt">
        <IconReceipt size={22} stroke={1.5} />
        <span />
        <span />
        <span />
        <span />
        <span className="vibe-receipt-total" />
      </div>
      <span className="vibe-chip vibe-chip-lg" style={chip("34%", "9%", "-1s")}>
        <IconToolsKitchen2 size={24} stroke={1.5} />
      </span>
      <span className="vibe-chip" style={chip("25%", "19%", "-3s")}>
        <IconCoffee size={20} stroke={1.5} />
      </span>
      <span className="vibe-chip" style={chip("40%", "22%", "-5s")}>
        <IconChefHat size={20} stroke={1.5} />
      </span>
    </>
  );
}

/** Decorative backdrop for a project's glass surface. */
export function ProjectVibe({ slug }: { slug: ProjectSlug }) {
  const { name } = VIBES[slug];
  return (
    <div className="vibe" aria-hidden="true">
      <span className="vibe-glow vibe-glow-a" />
      <span className="vibe-glow vibe-glow-b" />
      <div className="vibe-motif">
        {name === "visa" && <VisaMotif slug={slug} />}
        {name === "commerce" && <CommerceMotif />}
        {name === "kitchen" && <KitchenMotif />}
      </div>
    </div>
  );
}
