import RealEstatePage from "@/components/sectors/RealEstatePage"
import { realEstate, SECTOR_ROUTES } from "@/lib/sectors"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({ locale: "es", ...realEstate.es.meta, paths: SECTOR_ROUTES.realEstate })

export default function RealEstateEs() {
  return <RealEstatePage locale="es" />
}
