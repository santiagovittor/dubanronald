import ClinicsPage from "@/components/sectors/ClinicsPage"
import { clinics, SECTOR_ROUTES } from "@/lib/sectors"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({ locale: "es", ...clinics.es.meta, paths: SECTOR_ROUTES.clinics })

export default function ClinicsEs() {
  return <ClinicsPage locale="es" />
}
