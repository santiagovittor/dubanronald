import HomePage from "@/components/home/HomePage"
import { homeMetadata } from "@/lib/seo"

export const metadata = homeMetadata("en")

export default function HomeEn() {
  return (
    <div lang="en">
      <HomePage locale="en" />
    </div>
  )
}
