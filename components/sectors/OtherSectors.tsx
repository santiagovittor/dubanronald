import type { Locale } from "@/lib/content"
import { home } from "@/lib/content"
import type { SectorKey } from "@/lib/sectors"
import { SECTOR_ORDER, SECTOR_ROUTES, sectorCommon } from "@/lib/sectors"
import SectorIcon from "@/components/home/SectorIcon"

// Links to the three sector pages the visitor isn't on
export default function OtherSectors({ locale, current }: { locale: Locale; current: SectorKey }) {
  const titles = home[locale].sectors.items

  return (
    <nav aria-label={sectorCommon[locale].others} className="bg-[var(--cream)]">
      <div className="dr-container py-14 md:py-16">
        <p className="mb-6 mt-0 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
          {sectorCommon[locale].others}
        </p>
        <ul className="m-0 grid list-none gap-4 p-0 md:grid-cols-3">
          {SECTOR_ORDER.map((key, i) =>
            key === current ? null : (
              <li key={key}>
                <a
                  href={SECTOR_ROUTES[key][locale]}
                  className="dr-sector flex items-center gap-4 rounded-full border-2 border-[var(--ink)] bg-[var(--cream)] px-6 py-4 text-[var(--ink)] no-underline"
                >
                  <SectorIcon index={i} />
                  <span className="dr-display text-[26px] leading-none">{titles[i].title}</span>
                  <span aria-hidden="true" className="dr-arrow ml-auto text-xl">
                    →
                  </span>
                </a>
              </li>
            ),
          )}
        </ul>
      </div>
    </nav>
  )
}
