import Image from "next/image"
import type { Locale } from "@/lib/content"
import { realEstate, SECTOR_ROUTES } from "@/lib/sectors"
import SiteHeader from "@/components/SiteHeader"
import Footer from "@/components/Footer"
import FilmStrip from "@/components/FilmStrip"
import CtaLink from "@/components/home/CtaLink"
import SectorContact from "@/components/sectors/SectorContact"
import OtherSectors from "@/components/sectors/OtherSectors"
import SectorSchema from "@/components/sectors/SectorSchema"
import { SECTOR_PHOTOS } from "@/lib/photos"

type Building = {
  height: string
  width: string
  colour: string
  cols: string
  windows: number
  lit: number[]
  wide?: boolean
  sign?: boolean
}

// A street at night. Lit windows switch on and off at different times (globals.css, dr-window).
const STREET: Building[] = [
  { height: "h-[60%]", width: "flex-[1.1]", colour: "bg-[var(--teal)]", cols: "grid-cols-3", windows: 12, lit: [4, 9] },
  { height: "h-[86%]", width: "flex-[1.2]", colour: "bg-[var(--rust)]", cols: "grid-cols-3", windows: 18, lit: [2, 10, 16], sign: true },
  { height: "h-[50%]", width: "flex-[0.8]", colour: "bg-[var(--muted)]", cols: "grid-cols-2", windows: 6, lit: [3], wide: true },
  { height: "h-full", width: "flex-[1.4]", colour: "bg-[var(--teal)]", cols: "grid-cols-4", windows: 28, lit: [6, 13, 19, 25], wide: true },
  { height: "h-[70%]", width: "flex-[1]", colour: "bg-[var(--orange)]", cols: "grid-cols-3", windows: 15, lit: [1, 7, 12] },
  { height: "h-[44%]", width: "flex-[0.9]", colour: "bg-[var(--rust)]", cols: "grid-cols-2", windows: 6, lit: [2], wide: true },
]

function SignSide({
  side,
  tone,
}: {
  side: { label: string; heading: string; items: string[] }
  tone: "mustard" | "teal"
}) {
  const styles =
    tone === "mustard"
      ? { box: "bg-[var(--mustard)] text-[var(--ink)]", dot: "bg-[var(--ink)]" }
      : { box: "bg-[var(--teal)] text-[var(--cream)]", dot: "bg-[var(--mustard)]" }

  return (
    <div className={`p-8 md:p-12 ${styles.box}`}>
      <p className="m-0 text-xs font-semibold uppercase tracking-[0.14em]">{side.label}</p>
      <h3 className="dr-display mb-7 mt-3 text-[44px] leading-none md:text-[56px]">{side.heading}</h3>
      <ul className="m-0 grid list-none gap-4 p-0">
        {side.items.map((item) => (
          <li key={item} className="flex gap-3.5 text-[17px] leading-[1.5]">
            <span aria-hidden="true" className={`mt-2.5 h-2.5 w-2.5 shrink-0 rounded-full ${styles.dot}`} />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function RealEstatePage({ locale }: { locale: Locale }) {
  const t = realEstate[locale]
  const other = locale === "es" ? "en" : "es"
  let windowIndex = 0

  return (
    <>
      <SectorSchema locale={locale} sector="realEstate" />
      <section className="relative overflow-hidden bg-[var(--ink)] text-[var(--cream)]">
        <div
          aria-hidden="true"
          className="dr-bubble-b absolute bottom-[250px] right-[4%] h-[72px] w-[72px] rounded-full bg-[var(--mustard)] md:bottom-[420px] md:right-[7%] md:h-[150px] md:w-[150px]"
        />
        <SiteHeader
          locale={locale}
          base={`/${locale}`}
          otherLangHref={SECTOR_ROUTES.realEstate[other]}
          tone="dark"
          ctaHref="#contacto"
        />
        <div className="dr-container relative pt-6 md:pt-12">
          <p className="mb-6 inline-block bg-[var(--mustard)] px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--ink)] md:text-[13px]">
            {t.hero.tag}
          </p>
          <h1 className="dr-display m-0 max-w-[1000px] text-[clamp(2.8rem,6.2vw,5.6rem)] leading-[var(--leading-tight)]">
            {t.hero.h1}
          </h1>
          <p className="mt-7 max-w-[640px] text-lg leading-[1.55] md:text-[20px]">{t.hero.sub}</p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <CtaLink
              href="#contacto"
              location="real_estate_hero"
              className="dr-btn bg-[var(--mustard)] px-7 py-[18px] text-[17px] text-[var(--ink)]"
            >
              {t.hero.cta}
            </CtaLink>
            <span className="text-[15px] font-medium text-[var(--cream-muted)]">{t.hero.note}</span>
          </div>

          <p className="dr-display mb-4 mt-14 max-w-[72%] text-lg text-[var(--mustard-soft)] md:mt-12 md:max-w-none md:text-[22px]">
            {t.hero.caption}
          </p>
          <div aria-hidden="true" className="flex h-[240px] items-end gap-2 md:h-[340px] md:gap-3">
            {STREET.map((b, i) => (
              <div
                key={i}
                className={`relative ${b.height} ${b.width} ${b.wide ? "hidden sm:block" : ""} rounded-t-lg ${b.colour}`}
              >
                <span className={`absolute -top-3 left-4 h-3 w-5 rounded-t-sm ${b.colour}`} />
                <div className={`grid h-full content-start gap-2 overflow-hidden p-3 md:gap-3 md:p-4 ${b.cols}`}>
                  {Array.from({ length: b.windows }, (_, w) => {
                    const lit = b.lit.includes(w)
                    const n = windowIndex++
                    return (
                      <span
                        key={w}
                        className={`h-4 rounded-[3px] bg-[var(--ink-line)] md:h-6 ${lit ? "dr-window" : ""}`}
                        style={lit ? { animationDelay: `${(n * 1.3) % 7}s`, animationDuration: `${6 + (n % 4)}s` } : undefined}
                      />
                    )
                  })}
                </div>
                {b.sign ? (
                  <span className="dr-swing absolute -right-2 top-[42%] flex flex-col items-center md:-right-4">
                    <span className="h-4 w-0.5 bg-[var(--cream-muted)]" />
                    <span className="rounded-sm border-2 border-[var(--ink)] bg-[var(--mustard)] px-2 py-1 text-[10px] font-bold tracking-[0.1em] text-[var(--ink)] md:text-xs">
                      {t.hero.sign}
                    </span>
                  </span>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </section>
      <FilmStrip />

      <main>
        <section className="dr-container py-20 md:py-28">
          <div className="mx-auto grid max-w-[1040px] items-center gap-12 md:grid-cols-[1fr_auto] md:gap-16">
            <div>
              <h2 className="dr-h2">{t.split.title}</h2>
              <p className="mt-6 text-lg leading-[1.6] md:text-[19px]">{t.split.intro}</p>
            </div>
            <Image
              src={SECTOR_PHOTOS.realEstate.src}
              alt={SECTOR_PHOTOS.realEstate.alt[locale]}
              placeholder="blur"
              sizes="(min-width: 768px) 340px, 80vw"
              className="mx-auto aspect-[4/5] w-full max-w-[340px] rounded-t-full border-[3px] border-[var(--ink)] object-cover"
              style={{ objectPosition: SECTOR_PHOTOS.realEstate.position }}
            />
          </div>
          <div className="relative mx-auto mt-24 max-w-[1040px]">
            <span aria-hidden="true" className="absolute -top-14 inset-x-[8%] h-2 rounded-full bg-[var(--ink)]" />
            <span aria-hidden="true" className="absolute -top-12 left-[20%] h-12 w-0.5 bg-[var(--ink)]" />
            <span aria-hidden="true" className="absolute -top-12 right-[20%] h-12 w-0.5 bg-[var(--ink)]" />
            <div className="dr-sign grid overflow-hidden rounded-3xl border-[3px] border-[var(--ink)] shadow-[10px_10px_0_var(--ink)] md:grid-cols-2">
              <SignSide side={t.split.sell} tone="mustard" />
              <SignSide side={t.split.buy} tone="teal" />
            </div>
          </div>
        </section>

        <section className="bg-[var(--mustard)]">
          <div className="dr-container grid items-center gap-12 py-20 md:grid-cols-[auto_1fr] md:gap-20 md:py-24">
            <svg
              viewBox="0 0 200 300"
              aria-hidden="true"
              className="dr-swing mx-auto block w-[150px] overflow-visible md:w-[210px]"
            >
              <circle cx="100" cy="38" r="30" fill="none" stroke="var(--ink)" strokeWidth="6" />
              <path
                d="M58 96 L100 66 L142 96 L142 268 Q142 290 120 290 L80 290 Q58 290 58 268 Z"
                fill="var(--cream)"
                stroke="var(--ink)"
                strokeWidth="4"
              />
              <circle cx="100" cy="96" r="9" fill="var(--mustard)" stroke="var(--ink)" strokeWidth="3" />
              <text
                x="100"
                y="196"
                transform="rotate(90 100 196)"
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="19"
                fill="var(--ink)"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {t.metaRules.tag}
              </text>
            </svg>
            <div>
              <h2 className="dr-h2 max-w-[760px]">{t.metaRules.title}</h2>
              <p className="mt-6 max-w-[680px] text-lg leading-[1.65] md:text-[19px]">{t.metaRules.body}</p>
            </div>
          </div>
        </section>

        <SectorContact locale={locale} title={t.contact.title} body={t.contact.body} tone="teal" />
        <OtherSectors locale={locale} current="realEstate" />
      </main>

      <Footer locale={locale} />
    </>
  )
}
