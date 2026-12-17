import RenovationsPage from "@/components/sectors/RenovationsPage"
import { renovations, SECTOR_ROUTES } from "@/lib/sectors"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({ locale: "es", ...renovations.es.meta, paths: SECTOR_ROUTES.renovations })

export default function RenovationsEs() {
  return <RenovationsPage locale="es" />
}
