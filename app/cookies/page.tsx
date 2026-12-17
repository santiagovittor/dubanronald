import type { Metadata } from "next"
import Nav from "@/components/Nav"
import CookiePolicy from "@/components/CookiePolicy"
import Footer from "@/components/Footer"

export const metadata: Metadata = {
  title: "Cookie policy | Duban Ronald",
  robots: { index: false, follow: true },
  alternates: { canonical: "https://dubanronald.com/cookies" },
}

export default function CookiesPage() {
  return (
    <>
      <Nav locale="en" enHref="/cookies" esHref="/es/cookies" />
      <CookiePolicy locale="en" />
      <Footer locale="en" />
    </>
  )
}
