import type { MetadataRoute } from "next"
import { languageAlternates } from "@/lib/seo"

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { es: languageAlternates.es, en: languageAlternates.en }
  return [
    { url: languageAlternates.es, changeFrequency: "monthly", priority: 1, alternates: { languages } },
    { url: languageAlternates.en, changeFrequency: "monthly", priority: 1, alternates: { languages } },
  ]
}
