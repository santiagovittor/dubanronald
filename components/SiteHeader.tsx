import type { Locale } from "@/lib/content"
import { home } from "@/lib/content"
import CtaLink from "@/components/home/CtaLink"
import Monogram from "@/components/Monogram"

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

const TONE = {
  light: {
    text: "text-[var(--ink)]",
    line: "border-[var(--ink)]",
    hover: "hover:bg-[var(--ink)] hover:text-[var(--cream)]",
    button: "bg-[var(--ink)] text-[var(--cream)]",
    fill: "bg-[var(--cream)]",
    seal: "ink",
  },
  dark: {
    text: "text-[var(--cream)]",
    line: "border-[var(--cream)]",
    hover: "hover:bg-[var(--mustard)] hover:text-[var(--ink)]",
    button: "bg-[var(--mustard)] text-[var(--ink)]",
    fill: "",
    seal: "mustard",
  },
} as const

export default function SiteHeader({ locale, base = "", otherLangHref, tone = "light", ctaHref }: SiteHeaderProps) {
  const t = home[locale].nav
  const c = TONE[tone]
  const links = [
    { href: `${base}#como`, label: t.how },
    { href: `${base}#para-quien`, label: t.who },
    { href: `${base}#faq`, label: t.faq },
  ]

  return (
    <header className={`dr-container relative z-10 flex items-center justify-between gap-4 py-5 md:py-7 ${c.text}`}>
      <a href={`/${locale}`} className={`flex items-center gap-3 no-underline ${c.text}`}>
        <Monogram tone={c.seal} />
        <span className="flex flex-col">
          <span className="dr-display text-[24px] leading-none md:text-[27px]">Duban Ronald</span>
          <span className="mt-1.5 hidden text-[10px] font-semibold uppercase leading-none tracking-[0.28em] opacity-80 sm:block">
            {t.tagline}
          </span>
        </span>
      </a>
      <nav className="flex items-center gap-3 text-[15px] font-medium" aria-label="Main">
        <span className={`hidden items-center rounded-full border-2 p-1 lg:flex ${c.line} ${c.fill}`}>
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`rounded-full px-4 py-2 no-underline transition-colors duration-200 ${c.text} ${c.hover}`}
            >
              {link.label}
            </a>
          ))}
        </span>
        <a
          className={`flex h-11 w-11 items-center justify-center rounded-full border-2 text-[13px] font-semibold tracking-[0.08em] no-underline transition-colors duration-200 ${c.line} ${c.fill} ${c.text} ${c.hover}`}
          href={otherLangHref ?? t.otherLangHref}
          hrefLang={locale === "es" ? "en" : "es"}
        >
          {t.otherLang}
        </a>
        {/* On phones the call to action lives in the hero and in the bar pinned to the bottom */}
        <span className="hidden sm:inline-flex">
          <CtaLink href={ctaHref ?? `${base}#contacto`} location="nav" className={`dr-btn gap-2 px-5 py-3 ${c.button}`}>
            {t.cta} <span className="dr-arrow">→</span>
          </CtaLink>
        </span>
      </nav>
    </header>
  )
}
