import {
  IconBolt,
  IconBrandDocker,
  IconBrandGit,
  IconBrandMongodb,
  IconBrandNextjs,
  IconBrandNodejs,
  IconBrandReact,
  IconBrandTypescript,
  IconCode,
  IconDatabase,
  IconHexagonLetterN,
  IconServer2,
  type Icon,
} from "@tabler/icons-react";
import type { CSSProperties } from "react";

/* Syntax colours come from the site palette (see .ds-code in editorial.css). */
type Tok = [cls: "k" | "s" | "p" | "c" | "f" | "x", text: string];

const CODE: Tok[][] = [
  [["c", "// shariful.ts"]],
  [["k", "export const "], ["f", "shariful"], ["x", " = {"]],
  [["p", "  role"], ["x", ": "], ["s", '"Full-Stack Developer"'], ["x", ","]],
  [["p", "  based"], ["x", ": "], ["s", '"Dhaka, Bangladesh"'], ["x", ","]],
  [["p", "  frontend"], ["x", ": ["], ["s", '"React"'], ["x", ", "], ["s", '"Next.js"'], ["x", ", "], ["s", '"TS"'], ["x", "],"]],
  [["p", "  backend"], ["x", ": ["], ["s", '"Node.js"'], ["x", ", "], ["s", '"NestJS"'], ["x", ", "], ["s", '"Express"'], ["x", "],"]],
  [["p", "  data"], ["x", ": ["], ["s", '"PostgreSQL"'], ["x", ", "], ["s", '"MongoDB"'], ["x", ", "], ["s", '"Redis"'], ["x", "],"]],
  [["p", "  infra"], ["x", ": ["], ["s", '"Docker"'], ["x", ", "], ["s", '"Nginx"'], ["x", ", "], ["s", '"Linux"'], ["x", "],"]],
  [["f", "  build"], ["x", ": () "], ["k", "=>"], ["s", ' "what\'s next"'], ["x", ","]],
  [["x", "};"]],
];

const TERMINAL: { text: string; ok?: boolean }[] = [
  { text: "$ npm run build" },
  { text: "✓ Compiled successfully", ok: true },
  { text: "$ docker compose up -d" },
  { text: "✓ api · web · db · minio  running", ok: true },
];

const ORBIT: { Icon: Icon; label: string }[] = [
  { Icon: IconBrandReact, label: "React" },
  { Icon: IconBrandNextjs, label: "Next.js" },
  { Icon: IconBrandTypescript, label: "TypeScript" },
  { Icon: IconBrandNodejs, label: "Node.js" },
  { Icon: IconHexagonLetterN, label: "NestJS" },
  { Icon: IconDatabase, label: "PostgreSQL" },
  { Icon: IconBrandMongodb, label: "MongoDB" },
  { Icon: IconBolt, label: "Redis" },
  { Icon: IconBrandDocker, label: "Docker" },
  { Icon: IconServer2, label: "Nginx" },
  { Icon: IconBrandGit, label: "Git" },
];

function Orbit({ size, radius, items }: { size: number; radius: string; items: typeof ORBIT }) {
  return (
    <div className="ds-orbit" style={{ "--r": radius } as CSSProperties}>
      <span className="ds-orbit-ring" />
      <span className="ds-orbit-ring ds-orbit-ring-in" />
      <div className="ds-orbit-spin">
        {items.map(({ Icon, label }, i) => (
          <span
            key={label}
            className="ds-orbit-chip"
            style={{ "--a": `${(360 / items.length) * i}deg` } as CSSProperties}
            title={label}
          >
            <span>
              <Icon size={size} stroke={1.5} />
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

/**
 * The hero's visual: Shariful presented as a developer rather than a photo.
 * Desktop: a workspace (editor typing a profile object, a terminal, a live
 * API call) over an orbit of the stack. Below lg: a compact </> badge with
 * the same orbit. Decorative; the page states all of this in text.
 * Animated by HomeMotion (heroIntro + heroStage).
 */
export function DevStage() {
  return (
    <div className="ds" aria-hidden="true">
      <span className="ds-dots" />
      <span className="ds-glow" />

      {/* ---------- lg+: workspace ---------- */}
      <div className="ds-full">
        <Orbit size={20} radius="40cqw" items={ORBIT} />

        <div className="ds-api" data-depth="1.4" data-stage-pop>
          <span className="ds-api-method">POST</span>
          <span className="ds-api-path">/api/v1/orders</span>
          <span className="ds-api-status">
            <i />
            201
          </span>
        </div>

        <div className="ds-editor" data-depth="0.6" data-stage-pop>
          <div className="ds-bar">
            <span className="ds-lights">
              <i />
              <i />
              <i />
            </span>
            <span className="ds-tab ds-tab-on">shariful.ts</span>
            <span className="ds-tab">api.ts</span>
          </div>
          <div className="ds-code">
            {CODE.map((line, i) => (
              <div key={i} className="ds-line">
                <span className="ds-ln">{i + 1}</span>
                <span className="ds-src" data-type-line style={{ "--chars": line.reduce((n, [, t]) => n + t.length, 0) } as CSSProperties}>
                  {line.map(([cls, text], j) => (
                    <span key={j} className={`t-${cls}`}>
                      {text}
                    </span>
                  ))}
                  {i === CODE.length - 1 && <span className="ds-caret" />}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="ds-term" data-depth="1" data-stage-pop>
          <div className="ds-bar ds-bar-term">
            <span className="ds-lights">
              <i />
              <i />
              <i />
            </span>
            <span className="ds-term-title">zsh — deploy</span>
          </div>
          <div className="ds-term-body">
            {TERMINAL.map((l) => (
              <p key={l.text} data-term-line className={l.ok ? "ds-ok" : undefined}>
                {l.text}
              </p>
            ))}
          </div>
        </div>
      </div>

      {/* ---------- below lg: badge ---------- */}
      <div className="ds-mini">
        <Orbit size={14} radius="37cqw" items={[ORBIT[0], ORBIT[2], ORBIT[3], ORBIT[5], ORBIT[6], ORBIT[8]]} />
        <span className="ds-mini-core" data-stage-pop>
          <IconCode size={40} stroke={1.6} />
        </span>
        <span className="ds-mini-file">
          full-stack.ts<span className="ds-caret" />
        </span>
      </div>
    </div>
  );
}
