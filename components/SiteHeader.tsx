import type { Locale } from "@/lib/content"
import { home } from "@/lib/content"
import CtaLink from "@/components/home/CtaLink"

type SiteHeaderProps = {
  locale: Locale
  // "" on the home page itself, "/es" or "/en" elsewhere so the anchors reach the home sections
  base?: string
  otherLangHref?: string
  // "dark" when the header sits on a dark hero (teal, rust, ink)
  tone?: "light" | "dark"
  // pages with their own form send the CTA there instead of the home form
  ctaHref?: string
}

export default function SiteHeader({ locale, base = "", otherLangHref, tone = "light", ctaHref }: SiteHeaderProps) {
  const t = home[locale].nav
  const text = tone === "dark" ? "text-[var(--cream)]" : "text-[var(--ink)]"
  const button =
    tone === "dark" ? "bg-[var(--mustard)] text-[var(--ink)]" : "bg-[var(--ink)] text-[var(--cream)]"

  return (
    <header className="dr-container relative z-10 flex items-center justify-between gap-4 py-5 md:py-7">
      <a href={`/${locale}`} className={`dr-display text-[26px] no-underline md:text-[28px] ${text}`}>
        Duban Ronald
      </a>
      <nav className="flex items-center gap-5 text-[15px] font-medium md:gap-6" aria-label="Main">
        <a className={`dr-link hidden md:inline ${text}`} href={`${base}#como`}>
          {t.how}
        </a>
        <a className={`dr-link hidden md:inline ${text}`} href={`${base}#para-quien`}>
          {t.who}
        </a>
        <a className={`dr-link hidden md:inline ${text}`} href={`${base}#faq`}>
          {t.faq}
        </a>
        <a
          className={`dr-link rounded-full border-2 px-3 py-1 text-sm font-semibold sm:border-0 sm:p-0 sm:text-[15px] sm:font-medium ${text} ${
            tone === "dark" ? "border-[var(--cream)]" : "border-[var(--ink)]"
          }`}
          href={otherLangHref ?? t.otherLangHref}
          hrefLang={locale === "es" ? "en" : "es"}
        >
          {t.otherLang}
        </a>
        {/* On phones the call to action lives in the hero and in the bar pinned to the bottom */}
        <span className="hidden sm:inline-flex">
          <CtaLink href={ctaHref ?? `${base}#contacto`} location="nav" className={`dr-btn px-5 py-3 ${button}`}>
            {t.cta}
          </CtaLink>
        </span>
      </nav>
    </header>
  )
}
