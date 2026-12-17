import ClinicsPage from "@/components/sectors/ClinicsPage"
import { clinics, SECTOR_ROUTES } from "@/lib/sectors"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({ locale: "en", ...clinics.en.meta, paths: SECTOR_ROUTES.clinics })

export default function ClinicsEn() {
  return (
    <div lang="en">
      <ClinicsPage locale="en" />
    </div>
  )
}
