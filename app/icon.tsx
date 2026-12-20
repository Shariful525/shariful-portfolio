import { ImageResponse } from "next/og";
import { Monogram, ogFonts } from "@/lib/og";

export const size = { width: 512, height: 512 };
export const contentType = "image/png";

export default async function Icon() {
  return new ImageResponse(<Monogram size={512} />, { ...size, fonts: await ogFonts() });
}
