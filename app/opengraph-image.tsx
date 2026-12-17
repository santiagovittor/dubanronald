import { ImageResponse } from "next/og"
import { BRAND, STRIP_COLORS } from "@/lib/brand"

export const runtime = "edge"
export const alt = "Duban Ronald"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: BRAND.mustard,
          color: BRAND.ink,
          display: "flex",
          flexDirection: "column",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -120,
            top: -160,
            width: 460,
            height: 460,
            borderRadius: 9999,
            background: BRAND.orange,
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 200,
            bottom: -220,
            width: 360,
            height: 360,
            borderRadius: 9999,
            background: BRAND.teal,
          }}
        />
        <div style={{ display: "flex", flexDirection: "column", padding: "90px 80px", flexGrow: 1 }}>
          <div
            style={{
              display: "flex",
              alignSelf: "flex-start",
              background: BRAND.ink,
              color: BRAND.mustard,
              fontSize: 22,
              letterSpacing: 3,
              padding: "8px 16px",
              textTransform: "uppercase",
            }}
          >
            Meta Ads · Google Ads
          </div>
          <div style={{ fontSize: 120, fontWeight: 700, lineHeight: 1, marginTop: 36, letterSpacing: -3 }}>
            Duban Ronald
          </div>
          <div style={{ fontSize: 36, marginTop: 28, maxWidth: 760 }}>
            Ads that end in booked appointments · Anuncios que acaban en citas
          </div>
        </div>
        <div style={{ display: "flex", height: 24 }}>
          {STRIP_COLORS.map((color) => (
            <div key={color} style={{ flexGrow: 1, background: color }} />
          ))}
        </div>
      </div>
    ),
    size
  )
}
