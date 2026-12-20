import Link from "next/link";
import { clsx } from "clsx";
import { PROJECTS, type Project } from "../case/projects";
import { ProjectVibe, VIBES } from "./ProjectVibe";
import { ProjectVisual } from "../case/ProjectVisual";
import { ArrowButton, SectionTag } from "./ui";

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const v = VIBES[project.slug];
  const titleId = `project-${project.slug}-title`;
  return (
    <article
      id={`project-${project.slug}`}
      data-stack-card
      aria-labelledby={titleId}
      className="relative lg:sticky lg:top-[var(--stick-top)]"
      style={{ "--stick-top": `calc(5.75rem + ${index} * 1.1rem)` } as React.CSSProperties}
    >
      <div
        data-stack-inner
        data-vibe={v.name}
        className="glass-card relative origin-top overflow-hidden rounded-[22px] text-paper sm:rounded-[28px] lg:h-[calc(100svh-8.25rem)]"
      >
        <ProjectVibe slug={project.slug} />
        <div className="relative grid h-full gap-8 p-5 sm:p-8 lg:grid-cols-12 lg:gap-[var(--gap)] lg:p-10">
          {/* Story */}
          <div className="flex flex-col lg:col-span-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className={clsx("t-label inline-flex items-center gap-2 rounded-full py-1.5 pl-2.5 pr-3.5 font-bold", v.badge)}>
                <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
                {project.badge}
              </span>
              <span className="t-label text-paper/60">{project.kind}</span>
            </div>

            <h3
              id={titleId}
              data-split="lines"
              className="my-8 font-black uppercase leading-[0.9] tracking-[-0.045em] [font-size:clamp(1.65rem,8.4vw,2.3rem)] sm:[font-size:clamp(2.3rem,4.3vw,5.2rem)] lg:mt-auto"
            >
              {project.name}
            </h3>
            <p data-reveal className="t-body mt-5 max-w-[46ch] text-paper/70">
              {project.summary}
            </p>

            <ul data-stagger className="mt-6 grid gap-2.5">
              {project.highlights.map((h) => (
                <li key={h} className="flex items-baseline gap-3 text-[0.95rem] font-medium leading-snug">
                  <span className={clsx("block h-px w-4 shrink-0 translate-y-[-0.3em]", v.mark)} aria-hidden="true" />
                  {h}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4" data-reveal>
              <ArrowButton href={`/work/${project.slug}`}>
                View case study
              </ArrowButton>
              <ul className="flex flex-wrap gap-1.5" aria-label="Stack">
                {project.stack.slice(0, 4).map((s) => (
                  <li key={s} className="rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-1 text-[0.72rem] font-medium text-paper/80 backdrop-blur-sm">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Snapshot */}
          <Link
            href={`/work/${project.slug}`}
            data-cursor-target="Case study"
            aria-label={`${project.name} case study`}
            className="relative order-first block aspect-[4/3] lg:order-none lg:col-span-7 lg:aspect-auto lg:h-full"
          >
            <ProjectVisual slug={project.slug} />
          </Link>
        </div>

        {/* Dims the card as the next one slides over it (HomeMotion → stackCards) */}
        <div data-stack-shade className="pointer-events-none absolute inset-0 bg-[#060607] opacity-0" aria-hidden="true" />
      </div>
    </article>
  );
}

/**
 * Selected work — the three featured projects as a deck of cards over a
 * starfield. On desktop each card sticks under the nav and the next one slides
 * over it, pushing the previous card back into the dark; after the last card
 * the section scrolls on normally. Mobile keeps a plain vertical stack.
 */
export function SelectedWork() {
  return (
    <section id="work" aria-labelledby="work-title" className="relative z-10 bg-[#09090a] text-paper [overflow:clip]">
      <div className="stars" data-stars="near" aria-hidden="true" />
      <div className="stars stars-far" data-stars="far" aria-hidden="true" />

      <div className="shell relative pb-[clamp(3rem,6vw,5rem)] pt-[clamp(5rem,10vw,9rem)]">
        <div className="grid-12 items-end gap-y-8">
          <div className="col-span-12 lg:col-span-8">
            <SectionTag className="text-paper/75">Selected work</SectionTag>
            <h2 id="work-title" data-split="lines" className="t-display mt-6">
              Built for
              <br />
              real use<span className="text-lime-300">.</span>
            </h2>
          </div>
          <p data-reveal className="t-body col-span-12 max-w-[40ch] text-paper/60 lg:col-span-4">
            Three products from my work at ExpertSquad, each one built from a different side of the
            stack: full-stack, frontend and backend.
          </p>
        </div>
      </div>

      <div data-stack className="shell relative flex flex-col gap-4 pb-[clamp(5rem,10vw,9rem)] lg:gap-[14vh]">
        {PROJECTS.map((p, i) => (
          <ProjectCard key={p.slug} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}
