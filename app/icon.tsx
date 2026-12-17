import { ImageResponse } from "next/og"
import { BRAND } from "@/lib/brand"

export const runtime = "edge"
export const size = { width: 32, height: 32 }
export const contentType = "image/png"

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        background: BRAND.mustard,
        color: BRAND.ink,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 16,
        fontWeight: 800,
        letterSpacing: "-0.02em",
      }}
    >
      DR
    </div>,
    { ...size }
  )
}
