import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"
import { BRAND, STRIP_COLORS } from "@/lib/brand"

export const OG_SIZE = { width: 1200, height: 630 }

const TONES = {
  teal: { bg: BRAND.teal, text: BRAND.cream, tagBg: BRAND.mustard, tagText: BRAND.ink, circle: BRAND.mustard },
  rust: { bg: BRAND.rust, text: BRAND.cream, tagBg: BRAND.cream, tagText: BRAND.rust, circle: BRAND.mustard },
  ink: { bg: BRAND.ink, text: BRAND.cream, tagBg: BRAND.mustard, tagText: BRAND.ink, circle: BRAND.mustard },
  cream: { bg: BRAND.cream, text: BRAND.ink, tagBg: BRAND.teal, tagText: BRAND.cream, circle: BRAND.mustard },
}

type SectorOgInput = { tag: string; headline: string; tone: keyof typeof TONES }

// Share image for a sector page: its tag, its headline in Gloock and the colour strip.
// The OG renderer can't read woff2, so this one font also ships as woff.
export async function sectorOgImage({ tag, headline, tone }: SectorOgInput) {
  const c = TONES[tone]
  const gloock = await readFile(join(process.cwd(), "app/fonts/gloock-latin-400-normal.woff"))
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: c.bg,
          color: c.text,
          display: "flex",
          flexDirection: "column",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -140,
            bottom: -160,
            width: 440,
            height: 440,
            borderRadius: 9999,
            background: c.circle,
          }}
        />
        <div style={{ display: "flex", flexDirection: "column", padding: "72px 80px", flexGrow: 1 }}>
          <div style={{ display: "flex", fontSize: 34, fontFamily: "Gloock" }}>Duban Ronald</div>
          <div
            style={{
              display: "flex",
              alignSelf: "flex-start",
              background: c.tagBg,
              color: c.tagText,
              fontSize: 22,
              letterSpacing: 2,
              padding: "8px 16px",
              textTransform: "uppercase",
              marginTop: 48,
            }}
          >
            {tag}
          </div>
          <div style={{ display: "flex", fontSize: 80, fontFamily: "Gloock", lineHeight: 1.02, marginTop: 28, maxWidth: 940 }}>
            {headline}
          </div>
        </div>
        <div style={{ display: "flex", height: 24 }}>
          {STRIP_COLORS.map((color) => (
            <div key={color} style={{ flexGrow: 1, background: color }} />
          ))}
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: [{ name: "Gloock", data: gloock, weight: 400, style: "normal" }] },
  )
}
