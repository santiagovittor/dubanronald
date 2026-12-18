import { OG_SIZE, sectorOgImage } from "@/lib/og"
import { renovations } from "@/lib/sectors"

export const alt = renovations.en.hero.h1
export const size = OG_SIZE
export const contentType = "image/png"

export default async function OpenGraphImage() {
  return sectorOgImage({ tag: renovations.en.hero.tag, headline: renovations.en.hero.h1, tone: "rust" })
}
