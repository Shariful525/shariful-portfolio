import Link from "next/link";
import { clsx } from "clsx";
import {
  IconArrowLeft,
  IconArrowUpRight,
  IconBellRinging,
  IconBuildingStore,
  IconCalendarTime,
  IconCashRegister,
  IconChartBar,
  IconFiles,
  IconForms,
  IconListDetails,
  IconPackage,
  IconReceipt2,
  IconReportMoney,
  IconRoute,
  IconShieldLock,
  IconTable,
  IconToolsKitchen2,
  IconUsers,
  IconUsersGroup,
  type Icon,
} from "@tabler/icons-react";
import type { Project } from "./projects";
import type { BuiltIcon, CaseStudy } from "./studies";
import { THEMES, TONES } from "./theme";
import { ProjectVisual } from "./ProjectVisual";
import { ProjectVibe, VIBES } from "../home/ProjectVibe";
import { Roll, SectionTag } from "../home/ui";

const ICONS: Record<BuiltIcon, Icon> = {
  route: IconRoute,
  forms: IconForms,
  files: IconFiles,
  partners: IconUsersGroup,
  invoice: IconReceipt2,
  bell: IconBellRinging,
  chart: IconChartBar,
  orders: IconListDetails,
  product: IconPackage,
  pos: IconCashRegister,
  users: IconUsers,
  store: IconBuildingStore,
  table: IconTable,
  calendar: IconCalendarTime,
  menu: IconToolsKitchen2,
  ledger: IconReportMoney,
  shield: IconShieldLock,
};

/* ------------------------------------------------------------------ */
/* Hero: dark, masked title, then the project's own card as a stage   */
/* ------------------------------------------------------------------ */
export function CaseHero({ project, study }: { project: Project; study: CaseStudy }) {
  const t = THEMES[project.theme];
  const last = study.title.length - 1;
  return (
    <section id="top" data-hero aria-labelledby="case-title" className="relative bg-[#0c0c0c] text-paper [overflow:clip]">
      <div className="hero-noise" aria-hidden="true" />

      <div className="shell relative pt-28 md:pt-36">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <Link
            href="/#work"
            data-hero-fade
            className="t-label group inline-flex items-center gap-2 text-paper/60 transition-colors hover:text-paper"
          >
            <IconArrowLeft
              size={15}
              stroke={2}
              aria-hidden="true"
              className="transition-transform duration-500 ease-[var(--ease-expo)] group-hover:-translate-x-1"
            />
            <Roll>All work</Roll>
          </Link>
          <span aria-hidden="true" data-hero-fade className="h-3 w-px bg-paper/25" />
          <span data-hero-fade className={clsx("t-label inline-flex items-center gap-2 rounded-full py-1.5 pl-2.5 pr-3.5 font-bold", t.heroBadge)}>
            <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
            {project.badge}
          </span>
          <span data-hero-fade className="t-label text-paper/50">
            {project.kind}
          </span>
        </div>

        <h1
          id="case-title"
          className="mt-10 whitespace-nowrap font-black uppercase leading-[0.86] tracking-[-0.055em] [font-size:clamp(1.8rem,9.4vw,2.4rem)] sm:[font-size:clamp(2.4rem,10.6vw,12rem)] md:mt-14"
        >
          {study.title.map((line, i) => (
            <span key={line} data-hero-line="case" className={clsx("mask-line", i > 0 && "pl-[0.5em] lg:pl-[1.2em]")}>
              <span>
                {line}
                {i === last && <span className={t.dot}>.</span>}
              </span>
            </span>
          ))}
        </h1>

        <div className="grid-12 mt-12 gap-y-10 md:mt-16">
          <p data-hero-desc className="t-lead col-span-12 max-w-[42ch] text-paper/75 lg:col-span-5">
            {project.summary}
          </p>
          <div data-facts className="col-span-12 lg:col-span-6 lg:col-start-7">
            <div data-facts-rule className="rule text-paper" />
            <dl className="grid grid-cols-2 gap-x-6 gap-y-7 pt-6">
              {project.facts.map((f) => (
                <div key={f.label} data-fact>
                  <dt className="t-label text-paper/45">{f.label}</dt>
                  <dd className="mt-2 text-[1.02rem] font-bold leading-snug tracking-[-0.01em]">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      <div className="shell relative pb-[clamp(3rem,6vw,5rem)] pt-[clamp(3rem,6vw,5rem)]">
        <div data-case-stage className={clsx("relative overflow-hidden rounded-[22px] sm:rounded-[28px]", t.surface)}>
          <div
            data-case-stage-inner
            className="relative mx-auto aspect-[4/3] w-full max-w-[1240px] p-4 sm:aspect-[16/10] sm:p-10 lg:p-14"
          >
            <ProjectVisual slug={project.slug} size="hero" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Overview + what I built                                            */
/* ------------------------------------------------------------------ */
export function CaseOverview({ study }: { study: CaseStudy }) {
  const { overview } = study;
  return (
    <section id="overview" aria-labelledby="overview-title" className="relative bg-paper text-ink">
      <div className="shell pb-[clamp(4rem,8vw,7rem)] pt-[clamp(5rem,10vw,9rem)]">
        <SectionTag>Overview</SectionTag>
        <h2
          id="overview-title"
          data-split="words"
          className="mt-8 max-w-[17ch] font-black uppercase leading-[0.92] tracking-[-0.045em] [font-size:clamp(2.3rem,5.8vw,6.6rem)]"
        >
          {overview.statement}
        </h2>

        <div className="grid-12 mt-[clamp(3rem,6vw,5rem)] gap-y-10">
          <div data-reveal className="col-span-12 md:col-span-7 lg:col-span-5 lg:col-start-5">
            <p className="t-label flex items-center gap-2 text-ink/50">
              <span aria-hidden="true" className="block size-1.5 rounded-full bg-clay" />
              The problem
            </p>
            <p className="t-lead mt-4">{overview.problem}</p>
          </div>
          <div data-reveal className="col-span-12 md:col-span-5 lg:col-span-3">
            <p className="t-label flex items-center gap-2 text-ink/50">
              <span aria-hidden="true" className="block size-1.5 rounded-full bg-ink" />
              My part
            </p>
            <p className="t-body mt-4 text-ink/70">{overview.part}</p>
          </div>
        </div>
      </div>

      <CaseBuilt study={study} />
    </section>
  );
}

function CaseBuilt({ study }: { study: CaseStudy }) {
  return (
    <div className="shell pb-[clamp(5rem,10vw,9rem)]">
      <div className="grid-12 items-end gap-y-6">
        <div className="col-span-12 lg:col-span-7">
          <SectionTag>What I built</SectionTag>
          <h3 data-split="lines" className="t-h2 mt-6 max-w-[16ch]">
            {study.builtTitle}
          </h3>
        </div>
      </div>

      <ul
        data-cap-grid
        className="mt-[clamp(2.5rem,5vw,4rem)] grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4"
      >
        {study.built.map((c) => {
          const CardIcon = ICONS[c.icon];
          const { card, dark } = TONES[c.tone];
          return (
            <li
              key={c.title}
              data-cap-card
              className={clsx("cap-card group relative isolate overflow-hidden rounded-[22px]", c.wide && "sm:col-span-2", card)}
            >
              {c.wide && (
                <span
                  aria-hidden="true"
                  data-cap-watermark
                  className={clsx(
                    "pointer-events-none absolute -bottom-10 -right-8 -z-10 block",
                    dark ? "text-paper/[0.07]" : "text-ink/[0.07]",
                  )}
                >
                  <CardIcon stroke={1} className="size-56 lg:size-64" />
                </span>
              )}
              <div data-cap-inner className="flex h-full min-h-[250px] flex-col justify-between gap-10 p-6 lg:min-h-[290px] lg:p-7">
                <span
                  data-cap-icon
                  className={clsx("grid size-12 place-items-center rounded-2xl", dark ? "bg-lime-300 text-ink" : "bg-ink text-paper")}
                >
                  <CardIcon size={24} stroke={1.6} />
                </span>
                <div>
                  <h4 className="max-w-[16ch] font-bold leading-[1.02] tracking-[-0.03em] [font-size:clamp(1.35rem,1.8vw,1.85rem)]">
                    {c.title}
                  </h4>
                  <p className={clsx("mt-3 max-w-[44ch] text-[0.95rem] leading-relaxed", dark ? "text-paper/65" : "text-ink/65")}>
                    {c.blurb}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {c.tags.map((tag) => (
                      <li
                        key={tag}
                        className={clsx(
                          "rounded-full border px-2.5 py-1 text-[0.72rem] font-medium",
                          dark ? "border-paper/15 text-paper/80" : "border-ink/15 text-ink/75",
                        )}
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Engineering notes + stack                                          */
/* ------------------------------------------------------------------ */
export function CaseNotes({ study }: { study: CaseStudy }) {
  return (
    <section aria-labelledby="notes-title" className="relative bg-sand text-ink">
      <div className="shell py-[clamp(5rem,10vw,9rem)]">
        <div className="grid-12 gap-y-10">
          <div className="col-span-12 lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionTag>Engineering notes</SectionTag>
              <h2 id="notes-title" data-split="lines" className="t-h2 mt-6">
                Decisions
                <br />
                worth a note<span className="text-clay">.</span>
              </h2>
              <p data-reveal className="t-body mt-6 max-w-[34ch] text-ink/65">
                Choices the code makes on purpose, with the line from the source that shows it where there is one.
              </p>
            </div>
          </div>

          <ul className="col-span-12 lg:col-span-8">
            {study.decisions.map((d) => (
              <li key={d.title} className="relative grid gap-4 py-8 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:gap-8 lg:py-10">
                <span data-rule aria-hidden="true" className="rule absolute inset-x-0 top-0 text-ink" />
                <h3 data-reveal className="font-bold leading-[1.05] tracking-[-0.03em] [font-size:clamp(1.35rem,2vw,2.1rem)]">
                  {d.title}
                </h3>
                <div data-reveal>
                  <p className="t-body text-ink/70">{d.body}</p>
                  {d.code && (
                    <code className="mt-5 block overflow-x-auto whitespace-pre-wrap break-words rounded-xl bg-ink px-4 py-3 font-mono text-[0.78rem] leading-relaxed text-lime-300">
                      {d.code}
                    </code>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-[clamp(4rem,8vw,7rem)]">
          <div data-rule className="rule text-ink" />
          <div className="grid-12 gap-y-8 pt-8">
            <p className="t-label col-span-12 text-ink/50 lg:col-span-4">Stack</p>
            <dl className="col-span-12 grid gap-8 lg:col-span-8">
              {study.stack.map((g) => (
                <div key={g.label} className="grid gap-3 md:grid-cols-[10rem_minmax(0,1fr)] md:gap-8">
                  <dt data-reveal className="t-label pt-2 text-ink/50">
                    {g.label}
                  </dt>
                  <dd>
                    <ul data-stagger className="flex flex-wrap items-baseline gap-x-1 gap-y-1">
                      {g.items.map((item, i) => (
                        <li key={item} className="font-bold leading-[1.1] tracking-[-0.035em] [font-size:clamp(1.5rem,2.6vw,2.6rem)]">
                          {item}
                          {i < g.items.length - 1 && <span aria-hidden="true" className="tech-sep" />}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Next project                                                       */
/* ------------------------------------------------------------------ */
export function NextProject({ project }: { project: Project }) {
  const v = VIBES[project.slug];
  return (
    <section aria-label="Next project" data-vibe={v.name} className="vibe-surface relative text-paper [overflow:clip]">
      <ProjectVibe slug={project.slug} />
      <Link
        href={`/work/${project.slug}`}
        data-cursor-target="Next project"
        className="group shell relative grid-12 items-center gap-y-10 py-[clamp(4rem,8vw,7rem)]"
      >
        <div className="col-span-12 lg:col-span-6">
          <p data-reveal className="t-label text-paper/60">
            Next project
          </p>
          <p
            data-split="lines"
            className="mt-6 font-black uppercase leading-[0.88] tracking-[-0.05em] [font-size:clamp(2.6rem,6.2vw,7rem)]"
          >
            {project.name}
          </p>
          <div data-reveal className="mt-8 flex items-center gap-5">
            <span
              className={clsx(
                "grid size-14 shrink-0 place-items-center rounded-full transition-[transform,background-color,color] duration-700 ease-[var(--ease-expo)] group-hover:rotate-45 group-hover:scale-110 group-hover:bg-lime-300 group-hover:text-ink lg:size-16",
                v.badge,
              )}
            >
              <IconArrowUpRight size={24} stroke={1.75} aria-hidden="true" />
            </span>
            <span className="max-w-[30ch] text-[0.95rem] font-medium leading-snug text-paper/70">
              {project.kind} · {project.badge}
            </span>
          </div>
        </div>
        <div className="relative col-span-12 aspect-[4/3] transition-transform duration-1000 ease-[var(--ease-expo)] group-hover:-translate-y-2 lg:col-span-6">
          <ProjectVisual slug={project.slug} />
        </div>
      </Link>
    </section>
  );
}
