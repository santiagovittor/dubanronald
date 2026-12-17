import type { MetadataRoute } from "next"
import { languageAlternates, SITE_URL } from "@/lib/seo"
import { SECTOR_ORDER, SECTOR_ROUTES } from "@/lib/sectors"

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { es: languageAlternates.es, en: languageAlternates.en }
  const homes: MetadataRoute.Sitemap = [
    { url: languageAlternates.es, changeFrequency: "monthly", priority: 1, alternates: { languages } },
    { url: languageAlternates.en, changeFrequency: "monthly", priority: 1, alternates: { languages } },
  ]
  const sectors: MetadataRoute.Sitemap = SECTOR_ORDER.flatMap((key): MetadataRoute.Sitemap => {
    const { es, en } = SECTOR_ROUTES[key]
    const alternates = { languages: { es: `${SITE_URL}${es}`, en: `${SITE_URL}${en}` } }
    return [
      { url: `${SITE_URL}${es}`, changeFrequency: "monthly", priority: 0.8, alternates },
      { url: `${SITE_URL}${en}`, changeFrequency: "monthly", priority: 0.8, alternates },
    ]
  })
  return [...homes, ...sectors]
}
