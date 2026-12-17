import type { Locale } from "@/lib/content"
import { home } from "@/lib/content"
import CtaLink from "@/components/home/CtaLink"

type SiteHeaderProps = {
  locale: Locale
  // "" on the home page itself, "/es" or "/en" elsewhere so the anchors reach the home sections
  base?: string
  otherLangHref?: string
}

export default function SiteHeader({ locale, base = "", otherLangHref }: SiteHeaderProps) {
  const t = home[locale].nav

  return (
    <header className="dr-container relative z-10 flex flex-wrap items-center justify-between gap-4 py-6 md:py-7">
      <a href={`/${locale}`} className="dr-display text-[26px] text-[var(--ink)] no-underline md:text-[28px]">
        Duban Ronald
      </a>
      <nav className="flex flex-wrap items-center gap-5 text-[15px] font-medium md:gap-6" aria-label="Main">
        <a className="dr-link hidden text-[var(--ink)] md:inline" href={`${base}#como`}>
          {t.how}
        </a>
        <a className="dr-link hidden text-[var(--ink)] md:inline" href={`${base}#para-quien`}>
          {t.who}
        </a>
        <a className="dr-link hidden text-[var(--ink)] md:inline" href={`${base}#faq`}>
          {t.faq}
        </a>
        <a
          className="dr-link text-[var(--ink)]"
          href={otherLangHref ?? t.otherLangHref}
          hrefLang={locale === "es" ? "en" : "es"}
        >
          {t.otherLang}
        </a>
        <CtaLink
          href={`${base}#contacto`}
          location="nav"
          className="dr-btn bg-[var(--ink)] px-5 py-3 text-[var(--cream)]"
        >
          {t.cta}
        </CtaLink>
      </nav>
    </header>
  )
}
