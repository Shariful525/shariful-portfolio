import type { CSSProperties } from "react";
import Link from "next/link";
import { clsx } from "clsx";
import { IconArrowUpRight, IconBriefcase } from "@tabler/icons-react";
import { CAREER, type StepLayer } from "./content";
import { SectionTag } from "./ui";

const ALL_LAYERS: StepLayer[] = ["UI", "APP", "API", "DATA", "OPS"];

/* Same colours as the layers in Technical expertise. */
const LAYER_COLOR: Record<StepLayer, string> = {
  UI: "#f7f6f1",
  APP: "#e8dccb",
  API: "#c78f76",
  DATA: "#a9b9a5",
  OPS: "#b6b6b0",
};

const SURFACE = {
  white: "bg-white text-ink ring-1 ring-inset ring-ink/10",
  sand: "bg-sand text-ink",
  ink: "bg-ink text-paper",
} as const;

/**
 * Experience — three roles at ExpertSquad as a staircase. On desktop each
 * role sits one step higher than the last; a marker climbs the stair line as
 * you scroll (HomeMotion → careerStairs). Below 1024px the roles stack.
 */
export function Experience() {
  const n = CAREER.length;
  return (
    <section id="experience" aria-labelledby="experience-title" className="relative z-10 bg-paper text-ink">
      <div className="shell py-[clamp(5rem,10vw,9rem)]">
        <div className="grid-12 items-end gap-y-8">
          <div className="col-span-12 lg:col-span-8">
            <SectionTag>Experience</SectionTag>
            <h2 id="experience-title" data-split="lines" className="t-display mt-6">
              From the
              <br />
              front to the
              <br />
              back end<span className="text-black">.</span>
            </h2>
          </div>
          <p data-reveal className="t-body col-span-12 max-w-[40ch] text-ink/70 lg:col-span-3 lg:col-start-10">
            Three roles at ExpertSquad: I started in interfaces, moved up to lead frontend, and now build whole
            products end to end.
          </p>
        </div>

        <div data-stairs className="stairs relative mt-[clamp(3rem,6vw,5rem)]">
          {/* Climbing marker (desktop, animated) */}
          <span data-stair-ball aria-hidden="true" className="stair-ball" />

          <ol className="grid-12 gap-y-5">
            {CAREER.map((step, i) => {
              const dark = step.tone === "ink";
              const edges = clsx(i > 0 && "has-prev", i < n - 1 && "has-next");
              return (
                <li
                  key={step.role}
                  data-step
                  className="stair-step relative col-span-12 lg:col-span-4"
                  style={{ "--rise": n - 1 - i } as CSSProperties}
                >
                  {/* Stair line: faint track + drawn fill */}
                  <span aria-hidden="true" className={clsx("stair-tread stair-base", edges)} />
                  <span data-tread aria-hidden="true" className={clsx("stair-tread stair-fill", edges)} />
                  {i > 0 && (
                    <>
                      <span aria-hidden="true" className="stair-riser stair-base" />
                      <span data-riser aria-hidden="true" className="stair-riser stair-fill" />
                    </>
                  )}

                  <p data-step-chip aria-hidden="true" className="stair-chip t-label">
                    {step.from}
                    {step.current && <span className="stair-now" />}
                  </p>

                  <article
                    data-step-surface
                    className={clsx(
                      "stair-card relative flex h-full flex-col overflow-hidden rounded-[28px] p-6 md:p-8",
                      SURFACE[step.tone],
                    )}
                  >
                    {/* Oversized year in the corner */}
                    <span
                      aria-hidden="true"
                      className={clsx(
                        "pointer-events-none absolute -right-2 -top-5 select-none font-black leading-none tracking-[-0.07em] [font-size:clamp(5rem,9vw,8.5rem)]",
                        dark ? "text-paper/[0.07]" : "text-ink/[0.06]",
                      )}
                    >
                      {`'${step.from.slice(2)}`}
                    </span>

                    <div data-step-part className="relative flex flex-wrap items-center gap-x-3 gap-y-2">
                      <span
                        className={clsx(
                          "t-label rounded-full px-3 py-1.5",
                          dark ? "bg-lime-300 text-ink" : "bg-ink text-paper",
                        )}
                      >
                        {step.from} — {step.to}
                      </span>
                      <span className={clsx("t-label", dark ? "text-paper/55" : "text-ink/55")}>{step.span}</span>
                    </div>

                    <h3
                      data-step-part
                      className="relative mt-7 font-black uppercase leading-[0.92] tracking-[-0.045em] [font-size:clamp(1.9rem,2.6vw,2.6rem)]"
                    >
                      {step.role}
                    </h3>
                    <p
                      data-step-part
                      className={clsx(
                        "relative mt-3 flex items-center gap-2 text-[0.92rem] font-bold",
                        dark ? "text-paper/70" : "text-ink/65",
                      )}
                    >
                      <IconBriefcase size={16} stroke={2} aria-hidden="true" />
                      {step.company}
                      <span aria-hidden="true" className="opacity-40">
                        ·
                      </span>
                      {step.track}
                    </p>

                    <p
                      data-step-part
                      className={clsx("t-body relative mt-6", dark ? "text-paper/75" : "text-ink/75")}
                    >
                      {step.summary}
                    </p>
                    <ul data-step-part className="relative mt-5 grid gap-2.5 text-[0.92rem] leading-snug">
                      {step.points.map((p) => (
                        <li key={p} className="flex gap-3">
                          <span
                            aria-hidden="true"
                            className={clsx(
                              "mt-[0.5em] block size-1.5 shrink-0 rounded-full",
                              dark ? "bg-lime-300" : "bg-clay",
                            )}
                          />
                          <span className={dark ? "text-paper/80" : "text-ink/80"}>{p}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="relative mt-auto pt-8">
                      <p className="sr-only">Layers of the stack: {step.layers.join(", ")}.</p>
                      <div aria-hidden="true" className="flex flex-wrap gap-1.5">
                        {ALL_LAYERS.map((l) => {
                          const on = step.layers.includes(l);
                          return (
                            <span
                              key={l}
                              data-step-layer
                              className={clsx(
                                "rounded-md px-2 py-1 text-[0.62rem] font-black tracking-[0.08em]",
                                on
                                  ? "text-ink ring-1 ring-inset ring-ink/15"
                                  : dark
                                    ? "text-paper/30 ring-1 ring-inset ring-paper/15"
                                    : "text-ink/30 ring-1 ring-inset ring-ink/12",
                              )}
                              style={on ? { background: LAYER_COLOR[l] } : undefined}
                            >
                              {l}
                            </span>
                          );
                        })}
                      </div>

                      {step.projects && (
                        <div data-step-part className="mt-5 flex flex-wrap gap-2">
                          {step.projects.map((proj) => (
                            <Link
                              key={proj.href}
                              href={proj.href}
                              className={clsx(
                                "group/link inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[0.8rem] font-bold transition-colors duration-300",
                                dark
                                  ? "bg-paper/10 text-paper hover:bg-lime-300 hover:text-ink"
                                  : "bg-ink/[0.07] text-ink hover:bg-ink hover:text-lime-300",
                              )}
                            >
                              {proj.name}
                              <IconArrowUpRight
                                size={14}
                                stroke={2.25}
                                aria-hidden="true"
                                className="transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                              />
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
