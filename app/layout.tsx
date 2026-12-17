import "./globals.css"
import type { Metadata, Viewport } from "next"
import Script from "next/script"
import { Gloock, Work_Sans } from "next/font/google"
import ConsentBanner from "@/components/ConsentBanner"
import { consentDefaultScript } from "@/lib/consent"

export const viewport: Viewport = {
  themeColor: "#E9B949",
}

export const metadata: Metadata = {
  metadataBase: new URL("https://dubanronald.com"),
  robots: { index: true, follow: true },
}

const gloock = Gloock({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-gloock",
})

const workSans = Work_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-work-sans",
})

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID?.trim()

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Duban Ronald",
    url: "https://dubanronald.com",
    email: "hello@dubanronald.com",
    areaServed: "Europe",
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "business inquiries",
        email: "hello@dubanronald.com",
      },
    ],
  }

  return (
    <html lang="es" className={`${gloock.variable} ${workSans.variable}`}>
      <body>
        {/* Org schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />

        {/* Consent Mode v2 defaults, then GTM. Every tag loads through GTM. */}
        <Script id="consent-default" strategy="beforeInteractive">
          {consentDefaultScript}
        </Script>
        {gtmId ? (
          <>
            <Script id="gtm" strategy="afterInteractive">
              {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer',${JSON.stringify(gtmId)});`}
            </Script>
            <noscript>
              <iframe
                src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
                height="0"
                width="0"
                style={{ display: "none", visibility: "hidden" }}
              />
            </noscript>
          </>
        ) : null}

        {children}
        <ConsentBanner />
      </body>
    </html>
  )
}
