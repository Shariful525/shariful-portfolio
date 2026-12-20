import { Fragment, type ComponentType } from "react";
import {
  IconApi,
  IconBriefcase2,
  IconBuildingStore,
  IconCalendarCode,
  IconCloudUpload,
  IconDatabase,
  IconLayoutDashboard,
  IconMapPin,
  IconServer2,
  IconShieldLock,
  IconStack2,
  IconDeviceDesktopCode,
  type IconProps,
} from "@tabler/icons-react";
import { clsx } from "clsx";
import { CAPABILITIES, type CapabilityIcon } from "./content";
import { SectionTag } from "./ui";

type Icon = ComponentType<IconProps>;

const CAP_ICONS: Record<CapabilityIcon, Icon> = {
  frontend: IconDeviceDesktopCode,
  backend: IconServer2,
  database: IconDatabase,
  api: IconApi,
  auth: IconShieldLock,
  commerce: IconBuildingStore,
  saas: IconLayoutDashboard,
  deploy: IconCloudUpload,
};

/**
 * Bento layout for the eight capability cards (4 columns on desktop):
 *   [ frontend ×2 ][ backend ][ database ]
 *   [ api ][ auth ][ commerce ×2         ]
 *   [ saas ×2     ][ deploy ×2           ]
 */
const CAP_LAYOUT: Record<CapabilityIcon, { span: string; tone: keyof typeof TONES }> = {
  frontend: { span: "sm:col-span-2", tone: "ink" },
  backend: { span: "", tone: "white" },
  database: { span: "", tone: "white" },
  api: { span: "", tone: "white" },
  auth: { span: "", tone: "white" },
  commerce: { span: "sm:col-span-2", tone: "sand" },
  saas: { span: "sm:col-span-2", tone: "sage" },
  deploy: { span: "sm:col-span-2", tone: "charcoal" },
};

const TONES = {
  ink: "bg-ink text-paper",
  charcoal: "bg-charcoal text-paper",
  white: "bg-white text-ink ring-1 ring-inset ring-ink/[0.07]",
  sand: "bg-sand text-ink",
  sage: "bg-sage text-ink",
} as const;

const FACTS: { icon: Icon; label: string; value: string }[] = [
  { icon: IconMapPin, label: "Based in", value: "Dhaka, Bangladesh" },
  { icon: IconBriefcase2, label: "Currently", value: "Full-Stack Developer at ExpertSquad" },
  { icon: IconCalendarCode, label: "Building since", value: "2023 · 3+ years" },
];

/* Positioning statement, authored as words so each one can fill on scroll. */
type Piece = { text: string; hl?: boolean } | { token: Icon; label: string };
const STATEMENT: Piece[] = [
  { text: "I BUILD DIGITAL PRODUCTS THAT" },
  { text: "MAKE A DIFFERENCE", hl: true },
  { text: "FROM THOUGHTFUL INTERFACES" },
  { token: IconDeviceDesktopCode, label: "UI" },
  { text: "TO POWERFUL BACKEND SYSTEMS" },
  { token: IconStack2, label: "API" },
];

function Statement() {
  return (
    <p
      data-fill
      className="max-w-[22ch] font-bold leading-[1.04] tracking-[-0.04em] [font-size:clamp(1.7rem,8.6vw,2.1rem)] sm:[font-size:clamp(2.1rem,min(5.1vw,8.4svh),5.9rem)]"
    >
      {STATEMENT.map((piece, i) => {
        if ("token" in piece) {
          const TokenIcon = piece.token;
          return (
            <Fragment key={i}>
              <span
                data-fill-token
                aria-hidden="true"
                className="relative mx-[0.08em] inline-flex h-[0.78em] translate-y-[0.06em] items-center gap-[0.12em] rounded-full bg-lime-300 px-[0.28em] align-baseline text-ink"
              >
                <TokenIcon className="size-[0.48em]" stroke={2} />
                <span className="text-[0.3em] font-bold uppercase tracking-[0.08em]">{piece.label}</span>
              </span>{" "}
            </Fragment>
          );
        }
        const list = piece.text.split(" ");
        const words = list.map((w, j) => (
          <Fragment key={j}>
            <span data-fill-word className={clsx("inline-block", piece.hl && "text-lime-300")}>
              {w}
            </span>
            {j < list.length - 1 ? " " : null}
          </Fragment>
        ));
        if (!piece.hl) return <Fragment key={i}>{words} </Fragment>;
        return (
          <Fragment key={i}>
            <span className="relative inline-block sm:whitespace-nowrap">
              {words}
              <span
                data-fill-line
                aria-hidden="true"
                className="absolute -bottom-[0.02em] left-0 block h-[0.07em] w-full origin-left bg-lime-300"
              />
            </span>{" "}
          </Fragment>
        );
      })}
    </p>
  );
}

export function Intro() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative z-10 bg-paper text-ink">
      {/* ---------- Introduction ---------- */}
      <div className="shell pb-[clamp(4rem,8vw,7rem)] pt-[clamp(5rem,10vw,9rem)]">
        <SectionTag>About me</SectionTag>

        <h2
          id="about-title"
          data-split="words"
          className="mt-8 max-w-[17ch] font-black uppercase leading-[0.92] tracking-[-0.045em] [font-size:clamp(1.8rem,9.2vw,2.4rem)] sm:[font-size:clamp(2.4rem,6.3vw,7.4rem)]"
        >
          Good software starts with understanding the problem.
        </h2>

        <div className="grid-12 mt-[clamp(2.5rem,5vw,4.5rem)] gap-y-8">
          <p data-reveal className="t-lead col-span-12 md:col-span-7 lg:col-span-5 lg:col-start-5">
            I&rsquo;m a developer who enjoys turning complex ideas into practical digital products. My
            work spans frontend experiences, backend systems, database design, and deployment.
          </p>
          <p data-reveal className="t-body col-span-12 text-ink/65 md:col-span-5 lg:col-span-3 lg:col-start-10">
            I care about clean architecture, maintainable code, thoughtful interactions, and building
            software that solves real problems.
          </p>
        </div>

        {/* Facts strip */}
        <div data-facts className="relative mt-[clamp(3rem,6vw,5rem)] ">
          <div aria-hidden="true" data-facts-rule className="absolute inset-x-0 top-0 h-px origin-left bg-ink/15" />
          <ul className="grid grid-cols-1 md:grid-cols-3 justify-items-center ">
          {FACTS.map(({ icon: FactIcon, label, value }) => (
            <li
              key={label}
              data-fact
              className="flex items-center gap-4 border-b border-ink/12 py-5 md:border-b-0 md:py-7 md:pr-6 md:[&:not(:first-child)]:border-l md:[&:not(:first-child)]:pl-6"
            >
              <span
                data-fact-icon
                className="grid size-12 shrink-0 place-items-center rounded-full bg-ink text-mint"
              >
                <FactIcon size={22} stroke={1.6} />
              </span>
              <span className="min-w-0">
                <span className="t-label block text-ink/45">{label}</span>
                <span className="mt-1.5 block text-[1.02rem] font-bold leading-snug tracking-[-0.015em]">
                  {value}
                </span>
              </span>
            </li>
          ))}
          </ul>
        </div>
      </div>

      {/* ---------- Positioning: an ink panel opens out, pins, and the statement fills ---------- */}
      <div data-fill-pin className="relative lg:h-[100svh]">
        <div data-fill-panel aria-hidden="true" className="absolute inset-0 bg-ink" />
        <div className="shell relative flex h-full flex-col justify-between gap-12 py-[clamp(4rem,9vw,6rem)] text-paper lg:py-[clamp(3rem,6vw,5rem)]">
          <div className="flex items-center justify-between gap-6">
            <SectionTag className="text-white font-bold">Positioning</SectionTag>
            <div className="hidden items-center gap-4 lg:flex" aria-hidden="true">
              <span className="t-label text-paper/45">Interfaces</span>
              <span className="relative block h-px w-40 bg-paper/15">
                <span data-fill-progress className="absolute inset-0 block origin-left bg-lime-300" />
              </span>
              <span className="t-label text-paper/45">Systems</span>
            </div>
          </div>

          <div>
            <Statement />
          </div>

          <p className="t-label flex flex-wrap gap-x-6 gap-y-2 text-paper/45">
            <span>Frontend</span>
            <span>Backend</span>
            <span>Database</span>
            <span>Deployment</span>
          </p>
        </div>
      </div>

      {/* ---------- Capabilities ---------- */}
      <div className="shell pb-[clamp(5rem,10vw,9rem)] pt-[clamp(5rem,10vw,9rem)]">
        <div className="grid-12 items-end gap-y-6">
          <div className="col-span-12 lg:col-span-8">
            <SectionTag>Capabilities</SectionTag>
            <h3 data-split="words" className="t-h2 mt-6 text-[clamp(2.3rem,5.4vw,6rem)]">
              What I work across
            </h3>
          </div>
          <p data-reveal className="t-body col-span-12 max-w-[36ch] text-ink/65 lg:col-span-4">
            From the first screen a user sees to the server it runs on: the parts of a product I take
            on, end to end.
          </p>
        </div>

        <ul
          data-cap-grid
          className="mt-[clamp(2.5rem,5vw,4rem)] grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4"
        >
          {CAPABILITIES.map((c) => {
            const CapIcon = CAP_ICONS[c.icon];
            const { span, tone } = CAP_LAYOUT[c.icon];
            const dark = tone === "ink" || tone === "charcoal";
            const wide = span !== "";
            return (
              <li
                key={c.title}
                data-cap-card
                className={clsx("cap-card group relative isolate overflow-hidden rounded-[22px]", span, TONES[tone])}
              >
                {wide && (
                  <span
                    aria-hidden="true"
                    data-cap-watermark
                    className={clsx(
                      "pointer-events-none absolute -bottom-10 -right-8 -z-10 block",
                      dark ? "text-paper/[0.07]" : "text-ink/[0.07]",
                    )}
                  >
                    <CapIcon stroke={1} className="size-56 lg:size-64" />
                  </span>
                )}
                <div
                  data-cap-inner
                  className="flex h-full min-h-[250px] flex-col justify-between gap-10 p-6 lg:min-h-[290px] lg:p-7"
                >
                  <span
                    data-cap-icon
                    className={clsx(
                      "grid size-12 place-items-center rounded-2xl",
                      dark ? "bg-lime-300 text-ink" : "bg-ink text-paper",
                    )}
                  >
                    <CapIcon size={24} stroke={1.6} />
                  </span>
                  <div>
                    <h4 className="max-w-[16ch] font-bold leading-[1.02] tracking-[-0.03em] [font-size:clamp(1.35rem,1.8vw,1.85rem)]">
                      {c.title}
                    </h4>
                    <p
                      className={clsx(
                        "mt-3 max-w-[40ch] text-[0.95rem] leading-relaxed",
                        dark ? "text-paper/65" : "text-ink/65",
                      )}
                    >
                      {c.blurb}
                    </p>
                    <ul className="mt-5 flex flex-wrap gap-1.5">
                      {c.tags.map((t) => (
                        <li
                          key={t}
                          className={clsx(
                            "rounded-full border px-2.5 py-1 text-[0.72rem] font-medium",
                            dark ? "border-paper/15 text-paper/80" : "border-ink/15 text-ink/75",
                          )}
                        >
                          {t}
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
    </section>
  );
}
