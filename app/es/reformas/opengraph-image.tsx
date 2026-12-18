import { OG_SIZE, sectorOgImage } from "@/lib/og"
import { renovations } from "@/lib/sectors"

export const alt = renovations.es.hero.h1
export const size = OG_SIZE
export const contentType = "image/png"

export default async function OpenGraphImage() {
  return sectorOgImage({ tag: renovations.es.hero.tag, headline: renovations.es.hero.h1, tone: "rust" })
}
