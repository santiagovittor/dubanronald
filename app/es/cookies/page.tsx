import type { Metadata } from "next"
import Nav from "@/components/Nav"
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
      <Nav locale="es" enHref="/cookies" esHref="/es/cookies" contactHref="/es#contact" />
      <CookiePolicy locale="es" />
      <Footer locale="es" />
    </>
  )
}
