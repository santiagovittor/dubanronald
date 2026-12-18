import type { Locale } from "@/lib/content"
import { home } from "@/lib/content"
import FilmStrip from "@/components/FilmStrip"
import EmailLink from "@/components/EmailLink"
import CookieSettingsButton from "@/components/CookieSettingsButton"
import Monogram from "@/components/Monogram"
import SectorIcon from "@/components/home/SectorIcon"
import CtaLink from "@/components/home/CtaLink"
import { SECTOR_ORDER, SECTOR_ROUTES, sectorCommon } from "@/lib/sectors"

type FooterProps = {
  locale: Locale
  // pages with a form of their own keep the visitor there
  ctaHref?: string
}

const LABEL = "mb-5 mt-0 text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--mustard)]"
const SMALL_LINK = "dr-link text-[15px] text-[var(--cream-muted)] hover:text-[var(--cream)]"

export default function Footer({ locale, ctaHref }: FooterProps) {
  const t = home[locale].footer
  const nav = home[locale].nav
  const sectors = home[locale].sectors.items
  const year = new Date().getFullYear()

  return (
    <footer className="overflow-hidden bg-[var(--ink)] text-[var(--cream)]">
      <FilmStrip variant="thin" />
      <div className="dr-container grid gap-14 pb-12 pt-16 md:grid-cols-[1.4fr_1fr_1fr] md:gap-10 md:pt-24">
        <div>
          <Monogram tone="mustard" size="md" />
          <p className="dr-display mb-0 mt-7 max-w-[440px] text-[clamp(2.4rem,4.4vw,3.6rem)] leading-[1.02]">
            {t.signoff}
          </p>
          <CtaLink
            href={ctaHref ?? `/${locale}#contacto`}
            location="footer"
            className="dr-btn mt-8 gap-2 bg-[var(--mustard)] px-6 py-3.5 text-[var(--ink)]"
          >
            {nav.cta} <span className="dr-arrow">→</span>
          </CtaLink>
        </div>

        <nav aria-label={sectorCommon[locale].sectors}>
          <p className={LABEL}>{sectorCommon[locale].sectors}</p>
          <ul className="m-0 flex list-none flex-col gap-3 p-0">
            {SECTOR_ORDER.map((key, i) => (
              <li key={key}>
                <a href={SECTOR_ROUTES[key][locale]} className="group flex items-center gap-3.5 text-[var(--cream)] no-underline">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--cream)] transition-colors duration-200 group-hover:bg-[var(--mustard)] [&>svg]:h-5 [&>svg]:w-5">
                    <SectorIcon index={i} />
                  </span>
                  <span className="dr-display text-[22px] leading-tight">{sectors[i].title}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-10">
          <div>
            <p className={LABEL}>{t.contact}</p>
            <EmailLink className="dr-link text-[17px] font-semibold text-[var(--cream)]" />
          </div>
          <div>
            <p className={LABEL}>{t.legal}</p>
            <div className="flex flex-col items-start gap-2.5">
              <a className={SMALL_LINK} href={t.cookiesHref}>
                {t.cookies}
              </a>
              <CookieSettingsButton label={t.cookieSettings} className={`${SMALL_LINK} text-left`} />
            </div>
          </div>
        </div>
      </div>

      <p
        aria-hidden="true"
        className="dr-display m-0 select-none whitespace-nowrap text-center text-[15vw] leading-[0.78] text-[var(--ink-line)]"
      >
        Duban Ronald
      </p>

      <div className="border-t border-[var(--ink-line)]">
        <div className="dr-container flex flex-wrap items-center justify-between gap-3 py-5 text-[12px] uppercase tracking-[0.18em] text-[var(--cream-muted)]">
          <span>© {year} Duban Ronald</span>
          <span>{nav.tagline}</span>
        </div>
      </div>
    </footer>
  )
}
