import { ImageResponse } from "next/og";
import { INK, LIME, Monogram, PAPER, ogFonts, portraitDataUrl } from "@/lib/og";

export const alt = "Shariful Islam, Full-Stack Developer in Dhaka, Bangladesh: I don't just write code. I build what's next.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const photo = await portraitDataUrl();
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: INK, fontFamily: "Satoshi", color: PAPER }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1, padding: "64px 0 56px 72px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <Monogram size={56} />
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 30, fontWeight: 900, letterSpacing: -1, color: LIME }}>SHARIFUL ISLAM</span>
              <span style={{ fontSize: 18, fontWeight: 700, letterSpacing: 3, color: "#b6b6b0" }}>FULL-STACK DEVELOPER</span>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 70, fontWeight: 900, lineHeight: 0.94, letterSpacing: -3 }}>
            <span>I DON&rsquo;T JUST</span>
            <span>WRITE CODE.</span>
            <span style={{ display: "flex" }}>
              I BUILD WHAT&rsquo;S NEXT<span style={{ color: "#c78f76" }}>.</span>
            </span>
          </div>
          <div style={{ display: "flex", fontSize: 20, fontWeight: 500, color: "#b6b6b0", letterSpacing: 0.5 }}>
            React · Next.js · TypeScript · Node.js · NestJS · PostgreSQL · Dhaka
          </div>
        </div>
        <div style={{ display: "flex", width: 380, padding: "40px 40px 40px 0" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photo} alt="" width={340} height={550} style={{ objectFit: "cover", borderRadius: 28 }} />
        </div>
      </div>
    ),
    { ...size, fonts: await ogFonts() },
  );
}
