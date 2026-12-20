import { ImageResponse } from "next/og";
import { PROJECTS, getProject } from "@/components/case/projects";
import { INK, Monogram, PAPER, ogFonts } from "@/lib/og";

export const alt = "Case study by Shariful Islam, Full-Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

/** Same palette as each project's glass card (components/home/ProjectVibe). */
const VIBE: Record<string, { tint: string; glow: string; ink: string }> = {
  "dream-visa-consultancy": { tint: "#0a2242", glow: "#38bdf8", ink: "#7dd3fc" },
  "bd-commerce": { tint: "#092618", glow: "#bef264", ink: "#bef264" },
  "gulshan-cafe-rms": { tint: "#32180a", glow: "#f59e0b", ink: "#fcd34d" },
};

export default async function CaseOpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  const v = VIBE[slug] ?? { tint: INK, glow: "#bef264", ink: "#bef264" };
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: "64px 72px",
          fontFamily: "Satoshi",
          color: PAPER,
          background: `radial-gradient(circle at 12% 0%, ${v.glow}66, transparent 55%), radial-gradient(circle at 100% 100%, ${v.glow}33, transparent 50%), ${v.tint}`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <Monogram size={52} />
            <span style={{ fontSize: 22, fontWeight: 700, letterSpacing: 3 }}>SHARIFUL ISLAM · CASE STUDY</span>
          </div>
          <span
            style={{ display: "flex", fontSize: 20, fontWeight: 700, letterSpacing: 2, color: INK, background: v.ink, borderRadius: 999, padding: "10px 22px" }}
          >
            {(project?.badge ?? "").toUpperCase()}
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 26, fontWeight: 700, letterSpacing: 3, color: v.ink }}>{(project?.kind ?? "").toUpperCase()}</span>
          <span style={{ fontSize: 112, fontWeight: 900, lineHeight: 0.9, letterSpacing: -5, marginTop: 18, maxWidth: 1000 }}>
            {(project?.name ?? "Case study").toUpperCase()}
          </span>
        </div>
        <div style={{ display: "flex", fontSize: 22, fontWeight: 500, color: "#d9d8d2", maxWidth: 980, lineHeight: 1.35 }}>
          {project?.summary ?? ""}
        </div>
      </div>
    ),
    { ...size, fonts: await ogFonts() },
  );
}
