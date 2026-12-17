import type { Metadata } from "next"
import SiteHeader from "@/components/SiteHeader"
import CookiePolicy from "@/components/CookiePolicy"
import Footer from "@/components/Footer"

export const metadata: Metadata = {
  title: "Política de cookies | Duban Ronald",
  robots: { index: false, follow: true },
  alternates: { canonical: "https://dubanronald.com/es/cookies" },
}

export default function CookiesPageEs() {
  return (
    <>
      <SiteHeader locale="es" base="/es" otherLangHref="/cookies" />
      <CookiePolicy locale="es" />
      <Footer locale="es" />
    </>
  )
}
