import { OG_SIZE, sectorOgImage } from "@/lib/og"
import { clinics } from "@/lib/sectors"

export const alt = clinics.es.hero.h1
export const size = OG_SIZE
export const contentType = "image/png"

export default async function OpenGraphImage() {
  return sectorOgImage({ tag: clinics.es.hero.tag, headline: clinics.es.hero.h1, tone: "teal" })
}
