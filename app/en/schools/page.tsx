import SchoolsPage from "@/components/sectors/SchoolsPage"
import { schools, SECTOR_ROUTES } from "@/lib/sectors"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({ locale: "en", ...schools.en.meta, paths: SECTOR_ROUTES.schools })

export default function SchoolsEn() {
  return (
    <div lang="en">
      <SchoolsPage locale="en" />
    </div>
  )
}
