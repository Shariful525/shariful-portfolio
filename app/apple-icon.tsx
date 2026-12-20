import { ImageResponse } from "next/og";
import { Monogram, ogFonts } from "@/lib/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// iOS rounds the corners itself, so the tile is drawn square here.
export default async function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: 180, height: 180, background: "#111111" }}>
        <div style={{ display: "flex", transform: "scale(1.2)", transformOrigin: "center" }}>
          <Monogram size={180} />
        </div>
      </div>
    ),
    { ...size, fonts: await ogFonts() },
  );
}
