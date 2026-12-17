import SchoolsPage from "@/components/sectors/SchoolsPage"
import { schools, SECTOR_ROUTES } from "@/lib/sectors"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({ locale: "es", ...schools.es.meta, paths: SECTOR_ROUTES.schools })

export default function SchoolsEs() {
  return <SchoolsPage locale="es" />
}
