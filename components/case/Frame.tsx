import Image from "next/image";
import { clsx } from "clsx";
import type { ImageReveal } from "../home/content";

type FrameProps = {
  src: string;
  alt: string;
  /** Text in the fake address bar. */
  url?: string;
  sizes: string;
  tone?: "light" | "dark";
  /** Clip-path reveal direction (animated by the motion library). */
  reveal?: ImageReveal;
  parallax?: number;
  objectPosition?: string;
  className?: string;
  priority?: boolean;
};

/**
 * A screenshot inside minimal browser chrome. The outer element is the
 * clipping boundary for the reveal; the image layer carries the scale.
 */
export function Frame({
  src,
  alt,
  url,
  sizes,
  tone = "light",
  reveal,
  parallax,
  objectPosition = "50% 0%",
  className,
  priority,
}: FrameProps) {
  const dark = tone === "dark";
  return (
    <figure
      {...(reveal ? { "data-img-reveal": reveal } : {})}
      {...(parallax ? { "data-parallax": String(parallax) } : {})}
      className={clsx(
        "flex flex-col overflow-hidden rounded-[14px] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.55)] ring-1",
        dark ? "bg-[#1d1a17] ring-white/10" : "bg-white ring-black/10",
        className,
      )}
    >
      <div
        className={clsx(
          "flex h-8 shrink-0 items-center gap-1.5 px-3.5",
          dark ? "bg-[#1d1a17]" : "border-b border-black/[0.06] bg-[#f4f3ee]",
        )}
        aria-hidden="true"
      >
        <span className="size-2 rounded-full bg-clay" />
        <span className={clsx("size-2 rounded-full", dark ? "bg-white/25" : "bg-black/15")} />
        <span className={clsx("size-2 rounded-full", dark ? "bg-white/25" : "bg-black/15")} />
        {url && (
          <span
            className={clsx(
              "mx-auto truncate rounded-full px-3 py-0.5 text-[0.62rem] tracking-wide",
              dark ? "bg-white/5 text-white/45" : "bg-white text-black/45",
            )}
          >
            {url}
          </span>
        )}
      </div>
      <div className="relative min-h-0 flex-1 overflow-hidden">
        <div data-img-inner className="absolute inset-0">
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            unoptimized={src.endsWith(".svg")}
            className="object-cover"
            style={{ objectPosition }}
            {...(priority ? { loading: "eager" as const, fetchPriority: "high" as const } : {})}
          />
        </div>
      </div>
    </figure>
  );
}

/** A loose screenshot card (no chrome) that floats over a frame. */
export function FloatShot({
  src,
  alt,
  sizes,
  float = 10,
  objectPosition = "50% 0%",
  className,
  rounded = "rounded-[12px]",
}: {
  src: string;
  alt: string;
  sizes: string;
  float?: number;
  objectPosition?: string;
  className?: string;
  rounded?: string;
}) {
  return (
    <figure
      data-float={float}
      className={clsx(
        "absolute overflow-hidden shadow-[0_24px_60px_-20px_rgba(0,0,0,0.6)] ring-1 ring-black/10",
        rounded,
        className,
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        unoptimized={src.endsWith(".svg")}
        className="object-cover"
        style={{ objectPosition }}
      />
    </figure>
  );
}
