import Link from "next/link";
import { IconArrowUpRight, IconArrowDownRight, IconFileCv } from "@tabler/icons-react";
import { clsx } from "clsx";

/** Two stacked copies that roll vertically on hover (CSS only). */
export function Roll({ children }: { children: string }) {
  return (
    <span className="roll">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  );
}

type ArrowButtonProps = {
  href: string;
  children: string;
  variant?: "solid" | "dark" | "ghost";
  direction?: "up" | "down";
  /** Swap the arrow for a document icon (the résumé link). */
  icon?: "arrow" | "resume";
  external?: boolean;
  className?: string;
};

/**
 * Pill CTA. A bright lime fill blooms from where the pointer enters, the label
 * nudges forward and the icon chip swaps its glyph; CursorFX adds the magnetic pull.
 */
export function ArrowButton({
  href,
  children,
  variant = "solid",
  direction = "up",
  icon = "arrow",
  external,
  className,
}: ArrowButtonProps) {
  const Icon = icon === "resume" ? IconFileCv : direction === "down" ? IconArrowDownRight : IconArrowUpRight;
  const dir = icon === "resume" ? "resume" : direction;
  const classes = clsx("btn", `btn-${variant}`, className);
  const inner = (
    <>
      <span className="btn-label">{children}</span>
      <span className="btn-arrow" data-dir={dir} aria-hidden="true">
        <Icon size={20} stroke={1.75} />
        <Icon size={20} stroke={1.75} />
      </span>
    </>
  );

  if (external || href.startsWith("mailto:") || href.startsWith("http")) {
    return (
      <a
        href={href}
        className={classes}
        {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
      >
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {inner}
    </Link>
  );
}

/**
 * Section eyebrow: a small outlined tag with a mint marker, e.g. [■ About me].
 * The marker pulses once on reveal (see HomeMotion → tagMarkers).
 */
export function SectionTag({ children, className }: { children: string; className?: string }) {
  return (
    <p
      className={clsx(
        "t-label inline-flex items-center gap-2.5 rounded-full border border-current/20 py-2 pl-2.5 pr-3.5",
        className,
      )}
      data-reveal
    >
      <span data-tag-marker aria-hidden="true" className="block size-2 rounded-[2px] bg-lime-300 text-white" />
      <span>{children}</span>
    </p>
  );
}
