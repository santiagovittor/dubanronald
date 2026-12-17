import type { Metadata } from "next"
import SiteHeader from "@/components/SiteHeader"
import CookiePolicy from "@/components/CookiePolicy"
import Footer from "@/components/Footer"

export const metadata: Metadata = {
  title: "Cookie policy | Duban Ronald",
  robots: { index: false, follow: true },
  alternates: { canonical: "https://dubanronald.com/cookies" },
}

export default function CookiesPage() {
  return (
    <div lang="en">
      <SiteHeader locale="en" base="/en" otherLangHref="/es/cookies" />
      <CookiePolicy locale="en" />
      <Footer locale="en" />
    </div>
  )
}
