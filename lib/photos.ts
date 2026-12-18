import type { StaticImageData } from "next/image"
import type { Locale } from "@/lib/content"
import type { SectorKey } from "@/lib/sectors"
import clinics from "@/public/photos/clinics.jpg"
import renovations from "@/public/photos/renovations.jpg"
import renovationsBand from "@/public/photos/renovations-band.jpg"
import realEstate from "@/public/photos/real-estate.jpg"
import schools from "@/public/photos/schools.jpg"

// Stock photos from Unsplash (free licence). They illustrate each sector; none of these people are clients.
export type Photo = { src: StaticImageData; alt: Record<Locale, string>; position: string }

export const SECTOR_PHOTOS: Record<SectorKey, Photo> = {
  clinics: {
    src: clinics,
    alt: { es: "Recepcionista atendiendo el teléfono en su escritorio", en: "Receptionist answering the phone at her desk" },
    position: "50% 30%",
  },
  renovations: {
    src: renovations,
    alt: { es: "Operario cortando azulejos en una obra", en: "Tradesman cutting tiles on site" },
    position: "60% 30%",
  },
  realEstate: {
    src: realEstate,
    alt: { es: "Agente inmobiliaria mostrando las llaves de una casa", en: "Estate agent holding up a set of house keys" },
    position: "50% 55%",
  },
  schools: {
    src: schools,
    alt: { es: "Alumnos adultos atendiendo en clase", en: "Adult students listening in class" },
    position: "55% 40%",
  },
}

export const RENOVATIONS_BAND: Photo = {
  src: renovationsBand,
  alt: SECTOR_PHOTOS.renovations.alt,
  position: "50% 50%",
}
