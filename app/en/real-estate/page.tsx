import RealEstatePage from "@/components/sectors/RealEstatePage"
import { realEstate, SECTOR_ROUTES } from "@/lib/sectors"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({ locale: "en", ...realEstate.en.meta, paths: SECTOR_ROUTES.realEstate })

export default function RealEstateEn() {
  return (
    <div lang="en">
      <RealEstatePage locale="en" />
    </div>
  )
}
