import { clsx } from "clsx";
import { IconCheck } from "@tabler/icons-react";
import { SectionTag } from "../../home/ui";
import { Frame } from "../Frame";

/* The order module's create path, in the order the code runs it. */
const STEPS = [
  {
    name: "Validate",
    part: "order.validator",
    body: "Checks the order type and the table first: a dine-in order needs a table that exists, a takeaway must not have one.",
    rule: "table_id is required for DINE_IN orders",
    tx: false,
  },
  {
    name: "Build the items",
    part: "order-item.builder",
    body: "Loads every product, variant and add-on in the request together, and turns them into order items.",
    rule: "Promise.all([products, variants, addOns])",
    tx: true,
  },
  {
    name: "Calculate & check",
    part: "order.calculator",
    body: "Subtotal, discount, tax and total, each rounded to two decimals. Then the payment rules: no overpaying, and money owed only with a customer attached.",
    rule: "total = subtotal − discount + tax",
    tx: true,
  },
  {
    name: "Place the order",
    part: "order.service",
    body: "The order is written with status PLACED and the first entry of its status history.",
    rule: "[{ status: PLACED, changed_at }]",
    tx: true,
  },
  {
    name: "Seat the table",
    part: "order-table.engine",
    body: "A dine-in order marks its table occupied.",
    rule: "VACANT → OCCUPIED",
    tx: true,
  },
  {
    name: "Take the payment",
    part: "payment.service",
    body: "What was paid becomes a payment and a credit in the cash ledger, with the running balance worked out in the same transaction.",
    rule: "reference_type: PAYMENT · CREDIT",
    tx: true,
  },
  {
    name: "Tell the team",
    part: "order.sideeffect",
    body: "Once the transaction has committed, administrators get a notification in real time.",
    rule: "New Order Created",
    tx: false,
  },
] as const;

/* Sample order, revealed line by line as the steps go by (step index → lines). */
const CONSOLE: { k: string; v: string; at: number; tone?: "muted" | "accent" }[] = [
  { k: "order_type", v: "DINE_IN", at: 0 },
  { k: "table_id", v: "t_07  ✓ exists", at: 0 },
  { k: "BEGIN", v: "", at: 1, tone: "muted" },
  { k: "items", v: "Cold brew (large) × 2 + extra shot", at: 1 },
  { k: "subtotal", v: "640.00", at: 2 },
  { k: "tax", v: "32.00", at: 2 },
  { k: "total", v: "672.00", at: 2 },
  { k: "paid · due", v: "672.00 · 0.00", at: 2 },
  { k: "status", v: "PLACED", at: 3, tone: "accent" },
  { k: "table", v: "OCCUPIED", at: 4, tone: "accent" },
  { k: "payment", v: "CASH 672.00", at: 5 },
  { k: "ledger", v: "PAYMENT · CREDIT 672.00", at: 5 },
  { k: "COMMIT", v: "", at: 5, tone: "muted" },
  { k: "notify", v: "“New Order Created”", at: 6, tone: "accent" },
];

const STATUSES = ["PLACED", "PREPARING", "READY", "SERVED", "COMPLETED", "CANCELLED"] as const;
const ALLOWED: Record<(typeof STATUSES)[number], readonly string[]> = {
  PLACED: ["PREPARING", "READY", "SERVED", "COMPLETED", "CANCELLED"],
  PREPARING: ["READY", "SERVED", "COMPLETED", "CANCELLED"],
  READY: ["SERVED", "COMPLETED", "CANCELLED"],
  SERVED: ["COMPLETED", "CANCELLED"],
  COMPLETED: ["CANCELLED"],
  CANCELLED: [],
};

const VOCAB = [
  { label: "Order sources", values: ["POS", "DINE_IN", "QR"] },
  { label: "Order types", values: ["DINE_IN", "TAKEAWAY"] },
  { label: "Tables", values: ["VACANT", "RESERVED", "OCCUPIED"] },
  { label: "Payment methods", values: ["CASH", "CARD", "BANK", "MFS"] },
  {
    label: "Ledger entries",
    values: ["SALE", "PAYMENT", "REFUND", "EXPENSE", "SALARY", "CUSTOMER_DUE_PAYMENT", "MANUAL", "OPENING_BALANCE"],
  },
  { label: "Staff roles", values: ["WAITER", "MANAGER", "CHEF", "CASHIER", "CLEANER", "KITCHEN_HELPER"] },
];

function Step({ step, index }: { step: (typeof STEPS)[number]; index: number }) {
  return (
    <li data-pipe-step={index} className="relative grid grid-cols-[2.25rem_minmax(0,1fr)] gap-4 py-6 lg:py-8">
      <span
        data-pipe-dot
        aria-hidden="true"
        className="relative z-10 mt-1 grid size-9 place-items-center rounded-full bg-[#2a2622] text-paper ring-4 ring-[#141210]"
      >
        <span className="block size-2 rounded-full bg-current" />
      </span>
      <div data-pipe-body>
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h3 className="text-[1.3rem] font-bold tracking-[-0.025em] lg:text-[1.5rem]">{step.name}</h3>
          <span className="font-mono text-[0.72rem] text-paper/40">{step.part}</span>
        </div>
        <p className="mt-2 max-w-[52ch] text-[0.95rem] leading-relaxed text-paper/65">{step.body}</p>
        <code className="mt-4 inline-block max-w-full overflow-x-auto rounded-lg bg-black/30 px-3 py-1.5 font-mono text-[0.74rem] text-[#e8dcc8] ring-1 ring-inset ring-white/[0.06]">
          {step.rule}
        </code>
      </div>
    </li>
  );
}

/**
 * Gulshan Cafe signature: the order pipeline, the status transition table and
 * the API's vocabulary. Animated by caseMotion → pipeline / matrix.
 */
export function RmsPipeline() {
  const before = STEPS.slice(0, 1);
  const inTx = STEPS.slice(1, 6);
  const after = STEPS.slice(6);

  return (
    <section aria-labelledby="pipe-title" className="relative bg-[#141210] text-paper [overflow:clip]">
      <div className="shell py-[clamp(5rem,10vw,9rem)]">
        <div className="grid-12 items-end gap-y-6">
          <div className="col-span-12 lg:col-span-7">
            <SectionTag className="text-paper/75">How an order flows</SectionTag>
            <h2 id="pipe-title" data-split="lines" className="t-h2 mt-6">
              One order,
              <br />
              one transaction<span className="text-clay">.</span>
            </h2>
          </div>
          <p data-reveal className="t-body col-span-12 max-w-[46ch] text-paper/65 lg:col-span-5">
            Creating an order, in the order the code runs it. Steps two to six share one database transaction: if any
            of them fails, nothing is written.
          </p>
        </div>

        <div className="grid-12 mt-[clamp(3rem,6vw,5rem)] gap-y-10">
          {/* Steps */}
          <div data-pipe className="relative col-span-12 lg:col-span-7">
            <span aria-hidden="true" className="absolute bottom-10 left-[1.125rem] top-10 w-px bg-paper/12" />
            <span
              data-pipe-line
              aria-hidden="true"
              className="absolute bottom-10 left-[1.125rem] top-10 w-px origin-top bg-clay"
            />
            <ol>
              {before.map((s, i) => (
                <Step key={s.name} step={s} index={i} />
              ))}
              <li className="relative -mx-3 rounded-[22px] border border-dashed border-clay/45 px-3 sm:-mx-4 sm:px-4">
                <span className="t-label absolute -top-2.5 right-5 bg-[#141210] px-2 text-clay">One transaction</span>
                <ol>
                  {inTx.map((s, i) => (
                    <Step key={s.name} step={s} index={i + 1} />
                  ))}
                </ol>
              </li>
              {after.map((s, i) => (
                <Step key={s.name} step={s} index={i + 6} />
              ))}
            </ol>
          </div>

          {/* Live order console */}
          <div className="col-span-12 hidden lg:col-span-5 lg:block">
            <div className="sticky top-28 rounded-[22px] bg-black/35 p-6 font-mono text-[0.8rem] ring-1 ring-inset ring-white/[0.07]">
              <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                <span className="text-paper/80">POST /api/v1/orders</span>
                <span className="t-label font-sans text-paper/40">Sample order</span>
              </div>
              <ul className="mt-4 grid gap-1">
                {CONSOLE.map((line) => (
                  <li
                    key={line.k + line.v}
                    data-pipe-at={line.at}
                    className={clsx(
                      "grid grid-cols-[7.5rem_minmax(0,1fr)] gap-3 rounded-md px-2 py-1",
                      line.tone === "muted" && "text-paper/40",
                    )}
                  >
                    <span className={line.tone === "muted" ? "" : "text-paper/45"}>{line.k}</span>
                    <span className={clsx("truncate", line.tone === "accent" ? "text-clay" : "text-paper/90")}>{line.v}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Status transitions */}
        <div className="mt-[clamp(5rem,10vw,8rem)]">
          <div data-rule className="rule text-paper" />
          <div className="grid-12 gap-y-10 pt-10">
            <div className="col-span-12 lg:col-span-4">
              <h3 data-split="lines" className="t-h3">
                Statuses only
                <br />
                move forward.
              </h3>
              <p data-reveal className="mt-5 max-w-[38ch] text-[0.95rem] leading-relaxed text-paper/60">
                The allowed transitions, straight from the transition table. Steps can be skipped, never reversed;
                every order can still be cancelled, and a cancelled order stays that way.
              </p>
            </div>

            <div className="col-span-12 lg:col-span-8">
              {/* Matrix (md and up) */}
              <div
                data-matrix
                role="table"
                aria-label="Allowed order status transitions: rows are the current status, columns the next status"
                className="hidden md:block"
              >
                <div role="row" className="grid grid-cols-[8.5rem_repeat(6,minmax(0,1fr))] gap-1.5">
                  <span role="columnheader" className="t-label self-end pb-2 text-paper/35">
                    From ↓ To →
                  </span>
                  {STATUSES.map((s) => (
                    <span key={s} role="columnheader" className="pb-2 text-center font-mono text-[0.66rem] text-paper/50">
                      {s}
                    </span>
                  ))}
                </div>
                {STATUSES.map((from) => (
                  <div key={from} role="row" className="mt-1.5 grid grid-cols-[8.5rem_repeat(6,minmax(0,1fr))] gap-1.5">
                    <span role="rowheader" className="self-center font-mono text-[0.74rem] text-paper/75">
                      {from}
                    </span>
                    {STATUSES.map((to) => {
                      const ok = ALLOWED[from].includes(to);
                      return (
                        <span
                          key={to}
                          role="cell"
                          aria-label={ok ? `${from} to ${to}: allowed` : `${from} to ${to}: not allowed`}
                          data-matrix-cell={ok ? "ok" : "no"}
                          className={clsx(
                            "grid h-11 place-items-center rounded-lg",
                            ok ? (to === "CANCELLED" ? "bg-clay/80 text-ink" : "bg-[#e8dcc8] text-ink") : "bg-white/[0.035]",
                          )}
                        >
                          {ok && <IconCheck size={16} stroke={2.5} aria-hidden="true" />}
                        </span>
                      );
                    })}
                  </div>
                ))}
              </div>

              {/* List (mobile) */}
              <ul data-stagger className="grid gap-3 md:hidden">
                {STATUSES.map((from) => (
                  <li key={from} className="rounded-xl bg-white/[0.04] px-4 py-3 font-mono text-[0.76rem]">
                    <span className="text-paper">{from}</span>
                    <span className="text-paper/40"> → </span>
                    <span className="text-[#e8dcc8]">{ALLOWED[from].length ? ALLOWED[from].join(", ") : "nothing (final)"}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Vocabulary + early ERD */}
        <div className="mt-[clamp(5rem,10vw,8rem)]">
          <div data-rule className="rule text-paper" />
          <div className="grid-12 gap-y-8 pt-10">
            <h3 data-split="lines" className="t-h3 col-span-12 lg:col-span-4">
              The words
              <br />
              the API speaks.
            </h3>
            <dl className="col-span-12 grid gap-x-10 gap-y-5 md:grid-cols-2 lg:col-span-8">
              {VOCAB.map((v) => (
                <div key={v.label} className="border-t border-white/10 pt-4">
                  <dt data-reveal className="t-label text-paper/45">
                    {v.label}
                  </dt>
                  <dd className="mt-3">
                    <ul data-stagger className="flex flex-wrap gap-1.5">
                      {v.values.map((value) => (
                        <li key={value} className="rounded-md bg-white/[0.06] px-2 py-1 font-mono text-[0.74rem] text-paper/85">
                          {value}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <figure className="mt-[clamp(3rem,6vw,5rem)]">
            <Frame
              src="/work/gulshan-cafe/erd.webp"
              alt="An early entity-relationship diagram of the restaurant system's data model."
              url="early entity diagram"
              tone="dark"
              sizes="(min-width: 1024px) 92vw, 100vw"
              reveal="center"
              parallax={9}
              objectPosition="50% 35%"
              className="aspect-[4/3] w-full md:aspect-[16/9] lg:aspect-[21/9]"
            />
            <figcaption className="mt-4 max-w-[60ch] text-[0.85rem] leading-relaxed text-paper/50">
              An early entity diagram, drawn before the build. Some names changed on the way: the code now uses the
              statuses and sources shown above. The finished schema has 29 models.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
