import { OG_SIZE, sectorOgImage } from "@/lib/og"
import { clinics } from "@/lib/sectors"

export const alt = clinics.en.hero.h1
export const size = OG_SIZE
export const contentType = "image/png"

export default async function OpenGraphImage() {
  return sectorOgImage({ tag: clinics.en.hero.tag, headline: clinics.en.hero.h1, tone: "teal" })
}
