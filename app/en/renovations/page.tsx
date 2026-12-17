import RenovationsPage from "@/components/sectors/RenovationsPage"
import { renovations, SECTOR_ROUTES } from "@/lib/sectors"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({ locale: "en", ...renovations.en.meta, paths: SECTOR_ROUTES.renovations })

export default function RenovationsEn() {
  return (
    <div lang="en">
      <RenovationsPage locale="en" />
    </div>
  )
}
