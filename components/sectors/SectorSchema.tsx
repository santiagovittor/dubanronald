import type { Locale } from "@/lib/content"
import { home } from "@/lib/content"
import type { SectorKey } from "@/lib/sectors"
import { clinics, realEstate, renovations, schools, SECTOR_ORDER, SECTOR_ROUTES } from "@/lib/sectors"
import { SITE_URL } from "@/lib/seo"

const META = { clinics, renovations, realEstate, schools }

// Service + breadcrumb structured data for a sector page
export default function SectorSchema({ locale, sector }: { locale: Locale; sector: SectorKey }) {
  const { title, description } = META[sector][locale].meta
  const url = `${SITE_URL}${SECTOR_ROUTES[sector][locale]}`
  const label = home[locale].sectors.items[SECTOR_ORDER.indexOf(sector)].title

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: title.replace(/\s*\|\s*Duban Ronald$/, ""),
      description,
      url,
      inLanguage: locale,
      serviceType: locale === "es" ? "Publicidad en Meta Ads y Google Ads" : "Meta Ads and Google Ads management",
      audience: { "@type": "BusinessAudience", name: label },
      areaServed: { "@type": "Place", name: "Europe" },
      provider: { "@type": "Organization", name: "Duban Ronald", url: SITE_URL },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Duban Ronald", item: `${SITE_URL}/${locale}` },
        { "@type": "ListItem", position: 2, name: label, item: url },
      ],
    },
  ]

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
}
