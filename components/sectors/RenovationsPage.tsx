import Image from "next/image"
import type { Locale } from "@/lib/content"
import { renovations, SECTOR_ROUTES } from "@/lib/sectors"
import SiteHeader from "@/components/SiteHeader"
import Footer from "@/components/Footer"
import FilmStrip from "@/components/FilmStrip"
import CtaLink from "@/components/home/CtaLink"
import SectorContact from "@/components/sectors/SectorContact"
import OtherSectors from "@/components/sectors/OtherSectors"
import SectorSchema from "@/components/sectors/SectorSchema"
import { RENOVATIONS_BAND } from "@/lib/photos"

const TILE_COUNT = 36

// Bathroom wall in three stages, drawn as tiles: bare and patchy, half done, finished
function tileColour(stage: number, i: number) {
  const row = Math.floor(i / 6)
  const col = i % 6
  if (stage === 0) {
    if (i % 7 === 0) return "bg-[var(--ink-line)]"
    if (i % 5 === 0) return "bg-[var(--muted)]"
    return "bg-[var(--cream-muted)]"
  }
  if (stage === 1) {
    if (row > 2) return "bg-[var(--cream-muted)]"
    return (row + col) % 2 === 0 ? "bg-[var(--mustard-soft)]" : "bg-[var(--cream)]"
  }
  if (row === 3) return "bg-[var(--orange)]"
  return (row + col) % 2 === 0 ? "bg-[var(--mustard)]" : "bg-[var(--cream)]"
}

const POLAROIDS = [
  { place: "left-0 top-10", tilt: "-rotate-[7deg]" },
  { place: "left-[31%] top-0", tilt: "rotate-[3deg]" },
  { place: "left-[61%] top-14", tilt: "-rotate-[2deg]" },
]

export default function RenovationsPage({ locale }: { locale: Locale }) {
  const t = renovations[locale]
  const other = locale === "es" ? "en" : "es"

  return (
    <>
      <SectorSchema locale={locale} sector="renovations" />
      <section className="dr-blueprint relative overflow-hidden bg-[var(--rust)] text-[var(--cream)]">
        <SiteHeader
          locale={locale}
          base={`/${locale}`}
          otherLangHref={SECTOR_ROUTES.renovations[other]}
          tone="dark"
          ctaHref="#contacto"
        />
        <div className="dr-container relative grid items-center gap-14 pb-24 pt-6 md:grid-cols-[1.15fr_0.85fr] md:pb-28 md:pt-12">
          <div>
            <p className="mb-6 inline-block border-2 border-[var(--cream)] px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.12em] md:text-[13px]">
              {t.hero.tag}
            </p>
            <h1 className="dr-display m-0 text-[clamp(3rem,6.4vw,5.9rem)] leading-[var(--leading-tight)]">
              {t.hero.h1}
            </h1>
            <p className="mt-7 max-w-[560px] text-lg leading-[1.55] md:text-[20px]">{t.hero.sub}</p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <CtaLink
                href="#contacto"
                location="renovations_hero"
                className="dr-btn bg-[var(--mustard)] px-7 py-[18px] text-[17px] text-[var(--ink)]"
              >
                {t.hero.cta}
              </CtaLink>
              <span className="text-[15px] font-medium text-[var(--cream-muted)]">{t.hero.note}</span>
            </div>
          </div>

          <div className="w-full max-w-[440px] -rotate-2 justify-self-center [filter:drop-shadow(10px_10px_0_var(--ink))]">
            <figure className="dr-receipt m-0 bg-[var(--white)] px-6 pb-14 pt-7 text-[var(--ink)] md:px-8">
              <figcaption>
                <span className="dr-display block text-[26px] leading-none">{t.ticket.title}</span>
                <span className="mt-2 block text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
                  {t.ticket.caption}
                </span>
              </figcaption>
              <ul className="m-0 mt-5 list-none border-t-2 border-dashed border-[var(--ink)] p-0">
                {t.ticket.rows.map((row, i) => (
                  <li
                    key={row.job}
                    className="flex items-center justify-between gap-4 border-b border-dashed border-[var(--cream-muted)] py-3"
                  >
                    <span>
                      <span
                        className={`block text-[15px] font-semibold ${
                          row.ok ? "" : "text-[var(--muted)] line-through decoration-[var(--rust)] decoration-2"
                        }`}
                      >
                        {row.job}
                      </span>
                      <span className="text-[13px] text-[var(--muted)]">{row.where}</span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={`dr-pop flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-[var(--ink)] text-[15px] font-bold ${
                        row.ok ? "bg-[var(--teal)] text-[var(--cream)]" : "bg-[var(--cream)] text-[var(--rust)]"
                      }`}
                      style={{ animationDelay: `${0.5 + i * 0.25}s` }}
                    >
                      {row.ok ? "✓" : "✗"}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex justify-center">
                <span className="dr-stamp inline-block -rotate-[8deg] rounded-md border-[3px] border-[var(--orange)] px-4 py-2 text-sm font-bold uppercase tracking-[0.14em] text-[var(--orange)] outline outline-2 outline-offset-2 outline-[var(--orange)]">
                  {t.ticket.stamp}
                </span>
              </div>
            </figure>
          </div>
        </div>
      </section>
      <FilmStrip variant="reverse" />

      <main>
        <section className="dr-container py-20 md:py-28">
          <div className="grid items-end gap-6 md:grid-cols-2 md:gap-16">
            <h2 className="dr-h2">{t.filters.title}</h2>
            <p className="m-0 text-lg leading-[1.6] md:text-[19px]">{t.filters.intro}</p>
          </div>
          <Image
            src={RENOVATIONS_BAND.src}
            alt={RENOVATIONS_BAND.alt[locale]}
            placeholder="blur"
            sizes="(min-width: 1280px) 1200px, 94vw"
            className="mt-14 aspect-[4/3] w-full rounded-t-3xl border-2 border-b-0 border-[var(--ink)] object-cover sm:aspect-[21/9]"
            style={{ objectPosition: "62% 40%" }}
          />
          <div aria-hidden="true" className="dr-tape h-14 rounded-b-md border-2 border-[var(--ink)] md:h-[72px]" />
          <div className="dr-snap grid gap-x-8 lg:grid-cols-4">
            {t.filters.items.map((item) => (
              <div key={item.title} className="group flex flex-col">
                <span
                  aria-hidden="true"
                  className="ml-7 block h-10 w-0.5 bg-[var(--ink)] transition-[height] duration-300 group-hover:h-14"
                />
                <div className="flex-1 rounded-2xl bg-[var(--mustard-soft)] p-6 transition-colors duration-300 group-hover:bg-[var(--mustard)]">
                  <h3 className="dr-display m-0 text-[30px] leading-[1.05]">{item.title}</h3>
                  <p className="mb-0 mt-3 text-base leading-[1.6]">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="overflow-hidden bg-[var(--teal)] text-[var(--cream)]">
          <div className="dr-container grid items-center gap-14 py-20 md:grid-cols-[0.9fr_1.1fr] md:py-28">
            <div>
              <h2 className="dr-h2 text-[var(--mustard)]">{t.photos.title}</h2>
              <p className="mt-6 max-w-[520px] text-lg leading-[1.6] md:text-[19px]">{t.photos.body}</p>
            </div>
            <div aria-hidden="true" className="relative mx-auto h-[230px] w-full max-w-[640px] sm:h-[360px] md:h-[400px]">
              {POLAROIDS.map((p, stage) => (
                <figure
                  key={t.photos.captions[stage]}
                  className={`dr-polaroid absolute m-0 w-[39%] bg-[var(--white)] p-2.5 pb-11 shadow-[6px_6px_0_var(--ink)] md:p-3 md:pb-14 ${p.place} ${p.tilt}`}
                >
                  <div className="grid aspect-square grid-cols-6 gap-[2px] bg-[var(--ink)] p-[2px]">
                    {Array.from({ length: TILE_COUNT }, (_, i) => (
                      <span key={i} className={tileColour(stage, i)} />
                    ))}
                  </div>
                  <figcaption className="dr-display absolute inset-x-0 bottom-2.5 text-center text-lg text-[var(--ink)] md:bottom-3.5 md:text-[22px]">
                    {t.photos.captions[stage]}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <SectorContact locale={locale} title={t.contact.title} body={t.contact.body} tone="ink" />
        <OtherSectors locale={locale} current="renovations" />
      </main>

      <Footer locale={locale} />
    </>
  )
}
