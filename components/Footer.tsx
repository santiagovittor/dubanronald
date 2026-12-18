import type { Locale } from "@/lib/content"
import { home } from "@/lib/content"
import FilmStrip from "@/components/FilmStrip"
import EmailLink from "@/components/EmailLink"
import CookieSettingsButton from "@/components/CookieSettingsButton"
import { SECTOR_ORDER, SECTOR_ROUTES, sectorCommon } from "@/lib/sectors"

export default function Footer({ locale }: { locale: Locale }) {
  const t = home[locale].footer
  const sectors = home[locale].sectors.items
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[var(--cream)]">
      <FilmStrip variant="thin" />
      <nav
        aria-label={sectorCommon[locale].sectors}
        className="dr-container flex flex-wrap gap-x-6 gap-y-2 border-b border-[var(--cream-muted)] pb-5 pt-8 text-sm font-medium"
      >
        {SECTOR_ORDER.map((key, i) => (
          <a key={key} className="dr-link text-[var(--ink)]" href={SECTOR_ROUTES[key][locale]}>
            {sectors[i].title}
          </a>
        ))}
      </nav>
      <div className="dr-container flex flex-wrap items-center justify-between gap-4 py-8 text-sm text-[var(--muted)]">
        <span className="dr-display text-xl text-[var(--ink)]">Duban Ronald</span>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <EmailLink className="dr-link text-[var(--muted)]" />
          <a className="dr-link text-[var(--muted)]" href={t.cookiesHref}>
            {t.cookies}
          </a>
          <CookieSettingsButton label={t.cookieSettings} />
          <span>© {year} Duban Ronald</span>
        </div>
      </div>
    </footer>
  )
}
