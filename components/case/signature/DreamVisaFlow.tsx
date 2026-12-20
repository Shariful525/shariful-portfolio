import { clsx } from "clsx";
import { IconCheck, IconEye, IconEyeOff } from "@tabler/icons-react";
import { SectionTag } from "../../home/ui";

/* Sample data: one application on a "UG · Canada" workflow. */
const STEPS = [
  { name: "Profile & documents", days: 7, visible: true, status: "Completed" },
  { name: "Offer letter", days: 21, visible: true, status: "Completed" },
  { name: "Tuition deposit", days: 10, visible: true, status: "In progress" },
  { name: "Visa file submission", days: 14, visible: true, status: "Pending" },
  { name: "Biometrics", days: 7, visible: false, status: "Pending" },
  { name: "Decision", days: 30, visible: true, status: "Pending" },
] as const;

const PANELS = [
  {
    name: "Super admin",
    who: "The consultancy's own staff run everything from here.",
    routes: [
      "Applications",
      "Applicants",
      "Services",
      "Forms",
      "Document types",
      "Countries",
      "Universities",
      "Programs",
      "Invoices",
      "Payments",
      "Commissions",
      "B2B partners",
      "Roles",
      "Audit logs",
      "Tenants",
    ],
  },
  {
    name: "Partner agency",
    who: "Agencies that refer students see their own applicants and earnings.",
    routes: ["Applicants", "Applications", "Commissions", "Invoices", "Payments", "Team", "Universities", "Jobs", "Agency profile"],
  },
  {
    name: "Student",
    who: "The applicant follows their application and does their part.",
    routes: ["Onboarding", "Applications", "Timeline", "Documents", "Invoices", "Payments", "Notifications", "Profile"],
  },
];

function StatusChip({ status }: { status: string }) {
  return (
    <span
      className={clsx(
        "shrink-0 rounded-full px-2 py-0.5 text-[0.66rem] font-bold",
        status === "Completed" && "bg-[#e3ecdf] text-[#3d5a37]",
        status === "In progress" && "bg-[#f6e2d8] text-[#9a5638]",
        status === "Pending" && "bg-ink/[0.06] text-ink/50",
      )}
    >
      {status}
    </span>
  );
}

/**
 * "From template to timeline": scrolling copies each workflow step into the
 * application's own timeline, then into the student's view, where the
 * internal-only step never arrives. Animated by caseMotion → flowDiagram.
 */
export function DreamVisaFlow() {
  return (
    <section aria-labelledby="flow-title" className="relative bg-ink text-paper [overflow:clip]">
      <div data-flow-pin className="relative lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center">
        <div className="shell py-[clamp(5rem,9vw,7rem)] lg:py-14">
          <div className="grid-12 items-end gap-y-6">
            <div className="col-span-12 lg:col-span-7">
              <SectionTag className="text-paper/75">How it works</SectionTag>
              <h2 id="flow-title" data-split="lines" className="t-h2 mt-6">
                From template
                <br />
                to timeline<span className="text-sage">.</span>
              </h2>
            </div>
            <div className="col-span-12 lg:col-span-5">
              <p data-reveal className="t-body max-w-[46ch] text-paper/65">
                On submission, the service&rsquo;s workflow is copied into the application, step by step. Staff see
                every step; the student sees only the ones marked visible.
              </p>
              <div data-reveal className="mt-5 flex items-center gap-3">
                <span className="relative block h-[2px] w-full max-w-[220px] overflow-hidden bg-paper/15">
                  <span data-flow-progress className="absolute inset-0 block origin-left bg-sage" />
                </span>
                <span className="t-label text-paper/45">Sample data</span>
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-4 lg:mt-12 lg:grid-cols-[1fr_1.12fr_0.82fr] lg:gap-5">
            {/* Template */}
            <div data-reveal className="relative rounded-[22px] bg-charcoal p-5 ring-1 ring-white/10 lg:p-6">
              <div className="flex items-center justify-between gap-3">
                <p className="t-label text-paper/45">Workflow template</p>
                <span className="rounded-full bg-paper/10 px-2 py-0.5 text-[0.66rem] font-bold text-paper/80">v3</span>
              </div>
              <p className="mt-2 text-[1.15rem] font-bold tracking-[-0.02em]">UG · Canada</p>
              <ol className="mt-5 grid gap-1.5">
                {STEPS.map((s) => (
                  <li
                    key={s.name}
                    data-flow-src
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[0.88rem] ring-1 ring-inset ring-white/[0.07]"
                  >
                    <span className="min-w-0 flex-1 truncate font-medium">{s.name}</span>
                    <span className="shrink-0 text-[0.75rem] text-paper/45">~{s.days} days</span>
                    {s.visible ? (
                      <IconEye size={16} stroke={1.75} className="shrink-0 text-paper/55" aria-label="Visible to student" />
                    ) : (
                      <IconEyeOff size={16} stroke={1.75} className="shrink-0 text-clay" aria-label="Internal only" />
                    )}
                  </li>
                ))}
              </ol>
              {/* beam into the timeline */}
              <span
                data-flow-beam
                aria-hidden="true"
                className="absolute -right-5 top-1/2 hidden h-[2px] w-5 origin-left bg-sage lg:block"
              />
            </div>

            {/* Application timeline */}
            <div className="relative rounded-[22px] bg-paper p-5 text-ink lg:p-6">
              <div className="flex items-center justify-between gap-3">
                <p className="t-label text-ink/45">Application timeline</p>
                <span className="rounded-full bg-sage/40 px-2 py-0.5 text-[0.66rem] font-bold text-ink/75">Snapshot</span>
              </div>
              <p className="mt-2 text-[1.15rem] font-bold tracking-[-0.02em]">APP-2026-0142</p>
              <ol className="mt-5 grid gap-1.5">
                {STEPS.map((s) => (
                  <li
                    key={s.name}
                    data-flow-dst
                    className={clsx(
                      "flex items-center gap-3 rounded-xl px-3 py-2.5 text-[0.88rem]",
                      s.status === "In progress" ? "bg-[#f6ede6]" : "bg-ink/[0.035]",
                    )}
                  >
                    <span
                      className={clsx(
                        "grid size-5 shrink-0 place-items-center rounded-full",
                        s.status === "Completed" ? "bg-[#4f6f48] text-paper" : "ring-1 ring-inset ring-ink/20",
                      )}
                    >
                      {s.status === "Completed" && <IconCheck size={12} stroke={3} aria-hidden="true" />}
                      {s.status === "In progress" && <span className="block size-2 rounded-full bg-clay" />}
                    </span>
                    <span className="min-w-0 flex-1 truncate font-medium">{s.name}</span>
                    {!s.visible && (
                      <span className="shrink-0 rounded-full bg-clay/20 px-2 py-0.5 text-[0.66rem] font-bold text-[#9a5638]">
                        Internal
                      </span>
                    )}
                    <StatusChip status={s.status} />
                  </li>
                ))}
              </ol>
              <span
                data-flow-beam
                aria-hidden="true"
                className="absolute -right-5 top-1/2 hidden h-[2px] w-5 origin-left bg-sage lg:block"
              />
            </div>

            {/* Student view */}
            <div className="rounded-[28px] bg-white p-5 text-ink ring-[6px] ring-inset ring-[#1a1a1a] lg:p-6">
              <p className="t-label text-ink/45">Student panel</p>
              <p className="mt-2 text-[1.15rem] font-bold tracking-[-0.02em]">2 of 5 steps</p>
              <ol className="mt-5 grid gap-1.5">
                {STEPS.map((s) =>
                  s.visible ? (
                    <li key={s.name} data-flow-student className="flex items-center gap-3 px-1 py-2 text-[0.86rem]">
                      <span
                        className={clsx(
                          "grid size-5 shrink-0 place-items-center rounded-full",
                          s.status === "Completed" ? "bg-[#4f6f48] text-paper" : "ring-1 ring-inset ring-ink/20",
                        )}
                      >
                        {s.status === "Completed" && <IconCheck size={12} stroke={3} aria-hidden="true" />}
                        {s.status === "In progress" && <span className="block size-2 rounded-full bg-clay" />}
                      </span>
                      <span className="min-w-0 flex-1 truncate font-medium">{s.name}</span>
                    </li>
                  ) : (
                    <li
                      key={s.name}
                      data-flow-ghost
                      className="relative flex items-center gap-3 rounded-lg px-1 py-2 text-[0.8rem] text-clay"
                    >
                      <IconEyeOff size={16} stroke={1.75} className="shrink-0" aria-hidden="true" />
                      <span className="font-medium">Biometrics stays internal</span>
                    </li>
                  ),
                )}
              </ol>
            </div>
          </div>
        </div>
      </div>

      {/* Three panels, one API */}
      <div className="shell pb-[clamp(5rem,10vw,9rem)] pt-2">
        <div data-rule className="rule text-paper" />
        <div className="grid-12 gap-y-8 pt-10">
          <h3 data-split="lines" className="t-h3 col-span-12 lg:col-span-3">
            Three panels,
            <br />
            one API.
          </h3>
          {PANELS.map((p) => (
            <div key={p.name} className="col-span-12 md:col-span-4 lg:col-span-3">
              <p data-reveal className="text-[1.1rem] font-bold tracking-[-0.02em]">
                {p.name}
              </p>
              <p data-reveal className="mt-2 max-w-[34ch] text-[0.92rem] leading-relaxed text-paper/60">
                {p.who}
              </p>
              <ul data-stagger className="mt-5 flex flex-wrap gap-1.5">
                {p.routes.map((r) => (
                  <li key={r} className="rounded-full border border-paper/15 px-2.5 py-1 text-[0.74rem] font-medium text-paper/80">
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
