import type { Metadata } from "next"
import type { Locale } from "@/lib/content"
import { home } from "@/lib/content"

const BASE = "https://dubanronald.com"

export const languageAlternates = {
  es: `${BASE}/es`,
  en: `${BASE}/en`,
  "x-default": `${BASE}/en`,
}

export function homeMetadata(locale: Locale): Metadata {
  const { title, description } = home[locale].meta
  const url = `${BASE}/${locale}`
  return {
    title,
    description,
    alternates: { canonical: url, languages: languageAlternates },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      siteName: "Duban Ronald",
      locale: locale === "es" ? "es_ES" : "en_GB",
    },
    twitter: { card: "summary_large_image", title, description },
  }
}
