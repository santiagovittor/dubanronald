import { OG_SIZE, sectorOgImage } from "@/lib/og"
import { schools } from "@/lib/sectors"

export const alt = schools.es.hero.h1
export const size = OG_SIZE
export const contentType = "image/png"

export default async function OpenGraphImage() {
  return sectorOgImage({ tag: schools.es.hero.tag, headline: schools.es.hero.h1, tone: "cream" })
}
