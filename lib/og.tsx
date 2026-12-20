import { readFile } from "node:fs/promises";
import { join } from "node:path";

/**
 * Shared pieces for the generated icons and social share images
 * (app/icon, app/apple-icon, app/opengraph-image, the case-study images).
 * Satoshi is read from assets/og as TTF because the image renderer
 * cannot read WOFF2.
 */
const dir = join(process.cwd(), "assets/og");

export const INK = "#111111";
export const PAPER = "#f7f6f1";
export const LIME = "#bef264";

export async function ogFonts() {
  const [black, bold, medium] = await Promise.all(
    ["Black", "Bold", "Medium"].map((w) => readFile(join(dir, `Satoshi-${w}.ttf`))),
  );
  return [
    { name: "Satoshi", data: black, weight: 900 as const, style: "normal" as const },
    { name: "Satoshi", data: bold, weight: 700 as const, style: "normal" as const },
    { name: "Satoshi", data: medium, weight: 500 as const, style: "normal" as const },
  ];
}

export async function portraitDataUrl() {
  const jpg = await readFile(join(dir, "portrait.jpg"));
  return `data:image/jpeg;base64,${jpg.toString("base64")}`;
}

/** The "SI." monogram on a black tile, scaled to `size` px. */
export function Monogram({ size }: { size: number }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: INK,
        borderRadius: size * 0.24,
        fontFamily: "Satoshi",
        fontWeight: 900,
        fontSize: size * 0.56,
        letterSpacing: -size * 0.04,
        color: PAPER,
        lineHeight: 1,
        paddingBottom: size * 0.02,
      }}
    >
      SI
      <span style={{ color: LIME, marginLeft: size * 0.015 }}>.</span>
    </div>
  );
}
