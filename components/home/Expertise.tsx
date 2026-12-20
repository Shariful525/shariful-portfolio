import type { CSSProperties } from "react";
import { clsx } from "clsx";
import {
  IconApi,
  IconAsterisk,
  IconBolt,
  IconBrandCss3,
  IconBrandDocker,
  IconBrandGit,
  IconBrandGithub,
  IconBrandHtml5,
  IconBrandJavascript,
  IconBrandLinux,
  IconBrandMongodb,
  IconBrandNextjs,
  IconBrandNodejs,
  IconBrandPrisma,
  IconBrandReact,
  IconBrandTailwind,
  IconBrandTypescript,
  IconBucket,
  IconDatabase,
  IconHexagonLetterE,
  IconHexagonLetterN,
  IconSend,
  IconServer2,
  type Icon,
} from "@tabler/icons-react";
import { STACK_LAYERS, type LayerTone, type ToolIcon } from "./content";
import { SectionTag } from "./ui";

/* Brand marks where Tabler has them; neutral glyphs otherwise (no imitation logos). */
const TOOL_ICONS: Record<ToolIcon, Icon> = {
  html: IconBrandHtml5,
  css: IconBrandCss3,
  tailwind: IconBrandTailwind,
  react: IconBrandReact,
  next: IconBrandNextjs,
  ts: IconBrandTypescript,
  js: IconBrandJavascript,
  node: IconBrandNodejs,
  nest: IconHexagonLetterN,
  express: IconHexagonLetterE,
  postgres: IconDatabase,
  mongo: IconBrandMongodb,
  prisma: IconBrandPrisma,
  redis: IconBolt,
  docker: IconBrandDocker,
  linux: IconBrandLinux,
  nginx: IconServer2,
  minio: IconBucket,
  git: IconBrandGit,
  github: IconBrandGithub,
  api: IconApi,
  postman: IconSend,
};

const SLAB: Record<LayerTone, { color: string; ink: string }> = {
  paper: { color: "#f7f6f1", ink: "#111111" },
  sand: { color: "#e8dccb", ink: "#111111" },
  clay: { color: "#c78f76", ink: "#111111" },
  sage: { color: "#a9b9a5", ink: "#111111" },
  stone: { color: "#b6b6b0", ink: "#111111" },
  charcoal: { color: "#2c2b29", ink: "#f7f6f1" },
};

/* Featured projects, by the colour each one wears in Selected work. */
const PROJECT_DOT: Record<string, string> = {
  "Dream Visa": "#a9b9a5",
  "BD Commerce": "#bef264",
  "Gulshan Cafe": "#c78f76",
};

const RIBBON_A = ["React", "Next.js", "TypeScript", "NestJS", "PostgreSQL", "Prisma", "Docker", "Tailwind CSS"];
const RIBBON_B = ["Node.js", "Redis", "MongoDB", "Nginx", "MinIO", "Express.js", "Git"];

function Ribbon({ words, tone, tilt }: { words: string[]; tone: "lime" | "paper"; tilt: "up" | "down" }) {
  const run = (copy: number) =>
    words.map((w) => (
      <span key={`${copy}-${w}`} className="flex items-center gap-[0.55em] pr-[0.55em]">
        <span>{w}</span>
        <IconAsterisk className="size-[0.7em]" stroke={3} />
      </span>
    ));
  return (
    <div
      data-ribbon={tilt}
      className={clsx(
        "absolute inset-x-[-6%] flex h-[clamp(2.75rem,4.6vw,4rem)] items-center overflow-hidden",
        tone === "lime" ? "bg-lime-300 text-ink" : "bg-paper text-ink",
        tilt === "up" ? "top-[14%] -rotate-[3deg]" : "top-[50%] rotate-[2deg]",
      )}
    >
      <div
        data-ribbon-track
        className="flex w-max shrink-0 items-center whitespace-nowrap font-black uppercase leading-none tracking-[-0.03em] [font-size:clamp(1.15rem,2.2vw,2rem)]"
      >
        {run(0)}
        {run(1)}
        {run(2)}
      </div>
    </div>
  );
}

/**
 * Technical expertise — the stack as one product, layer by layer.
 * Desktop pins an isometric stack: it opens up, then each layer slides out in
 * turn while the panel beside it swaps to that layer's tools (HomeMotion →
 * stackLayers). Mobile shows the stack opening on scroll, then the layers as
 * cards. The animated stage is aria-hidden; a plain list carries the content.
 */
export function Expertise() {
  const n = STACK_LAYERS.length;
  return (
    <section
      id="expertise"
      aria-labelledby="expertise-title"
      className="relative z-20 bg-[#0c0c0c] text-paper [overflow-x:clip]"
    >
      {/* Crossing ribbons straddle the seam with Selected work */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[clamp(7rem,12vw,10rem)] -translate-y-1/2"
      >
        <Ribbon words={RIBBON_B} tone="paper" tilt="down" />
        <Ribbon words={RIBBON_A} tone="lime" tilt="up" />
      </div>

      <div className="shell grid-12 items-end gap-y-8 pb-[clamp(2rem,4vw,3.5rem)] pt-[clamp(7rem,13vw,11rem)]">
        <div className="col-span-12 lg:col-span-8">
          <SectionTag className="text-paper/75">Technical expertise</SectionTag>
          <h2 id="expertise-title" data-split="lines" className="t-display mt-6">
            One stack,
            <br />
            end to end<span className="text-lime-300">.</span>
          </h2>
        </div>
        <p data-reveal className="t-body col-span-12 max-w-[38ch] text-paper/60 lg:col-span-3 lg:col-start-10">
          From the surface a customer touches, down through the API and the data, to the server it all runs on.
        </p>
      </div>

      {/* Accessible content */}
      <ul className="sr-only">
        {STACK_LAYERS.map((l) => (
          <li key={l.key}>
            {l.label}: {l.blurb} Tools:{" "}
            {l.tools.map((t) => (t.usedIn ? `${t.name} (used in ${t.usedIn.join(", ")})` : t.name)).join(", ")}.
          </li>
        ))}
      </ul>

      {/* Animated stage */}
      <div data-xp aria-hidden="true" className="xp-stage relative">
        <div className="xp-stage-grid shell grid-12 items-center gap-y-10">
          {/* Layer index (desktop) */}
          <ol className="col-span-2 hidden flex-col gap-5 self-center lg:flex">
            {STACK_LAYERS.map((l) => (
              <li key={l.key} data-xp-nav-item className="t-label flex items-center gap-3 text-paper/40">
                <span className="relative block h-[2px] w-8 overflow-hidden bg-paper/15">
                  <span data-xp-nav-fill className="absolute inset-0 block origin-left scale-x-0 bg-lime-300" />
                </span>
                {l.label}
              </li>
            ))}
          </ol>

          {/* Isometric stack */}
          <div className="xp-stack-col col-span-12 lg:col-span-5">
            <div className="xp-scene">
              <div data-xp-tilt className="xp-tilt">
                <div data-xp-iso className="xp-iso">
                  <span className="xp-floor" />
                  {STACK_LAYERS.map((l, i) => {
                    const s = SLAB[l.tone];
                    return (
                      <div key={l.key} data-xp-slot className="xp-slot">
                        <div
                          data-xp-slab
                          className="xp-slab"
                          style={
                            {
                              "--slab": s.color,
                              "--slab-ink": s.ink,
                              "--z": (n - 1) / 2 - i,
                            } as CSSProperties
                          }
                        >
                          <span className="xp-face xp-face-front" />
                          <span className="xp-face xp-face-left" />
                          <span className="xp-slab-word">{l.slab}</span>
                          <span className="xp-slab-icons">
                            {l.tools.slice(0, 4).map((t) => {
                              const ToolGlyph = TOOL_ICONS[t.icon];
                              return <ToolGlyph key={t.name} stroke={1.75} />;
                            })}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Layer panels */}
          <div data-xp-panels className="xp-panels col-span-12 lg:col-span-5">
            {STACK_LAYERS.map((l) => {
              const s = SLAB[l.tone];
              return (
                <article key={l.key} data-xp-panel className="xp-panel">
                  <p data-xp-kicker className="t-label flex items-center gap-2.5 text-paper/55">
                    <span className="block size-3 rounded-[3px]" style={{ background: s.color }} />
                    Layer · {l.slab}
                  </p>
                  <h3 className="mask-line mt-4 font-black uppercase leading-[0.9] tracking-[-0.05em] [font-size:clamp(1.5rem,7.9vw,2.4rem)] sm:[font-size:clamp(2.4rem,4.4vw,4.75rem)]">
                    <span data-xp-title>{l.label}</span>
                  </h3>
                  <p data-xp-copy className="t-body mt-4 max-w-[44ch] text-paper/60">
                    {l.blurb}
                  </p>
                  <ul data-xp-tools className="mt-7 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                    {l.tools.map((t) => {
                      const ToolGlyph = TOOL_ICONS[t.icon];
                      return (
                        <li
                          key={t.name}
                          className="group relative rounded-2xl bg-white/[0.045] p-4 ring-1 ring-inset ring-white/[0.08] transition-colors duration-500 hover:bg-white/[0.08]"
                        >
                          <span className="grid size-11 place-items-center rounded-xl bg-paper text-ink transition-[transform,background-color] duration-500 ease-[var(--ease-expo)] group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-lime-300">
                            <ToolGlyph size={22} stroke={1.7} />
                          </span>
                          <span className="mt-4 block text-[0.98rem] font-bold leading-tight tracking-[-0.015em]">
                            {t.name}
                          </span>
                          <span className="mt-2 flex h-2 items-center gap-1">
                            {t.usedIn?.map((p) => (
                              <span
                                key={p}
                                className="block size-2 rounded-full"
                                style={{ background: PROJECT_DOT[p] }}
                              />
                            ))}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </article>
              );
            })}
            <p className="xp-legend t-label flex flex-wrap items-center gap-x-4 gap-y-2 text-paper/45">
              <span>Used in</span>
              {Object.entries(PROJECT_DOT).map(([name, color]) => (
                <span key={name} className="flex items-center gap-1.5">
                  <span className="block size-2 rounded-full" style={{ background: color }} />
                  {name}
                </span>
              ))}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
