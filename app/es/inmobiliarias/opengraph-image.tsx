import { OG_SIZE, sectorOgImage } from "@/lib/og"
import { realEstate } from "@/lib/sectors"

export const alt = realEstate.es.hero.h1
export const size = OG_SIZE
export const contentType = "image/png"

export default async function OpenGraphImage() {
  return sectorOgImage({ tag: realEstate.es.hero.tag, headline: realEstate.es.hero.h1, tone: "ink" })
}
