import Image from "next/image"
import type { Locale } from "@/lib/content"
import { schools, SECTOR_ROUTES } from "@/lib/sectors"
import SiteHeader from "@/components/SiteHeader"
import Footer from "@/components/Footer"
import FilmStrip from "@/components/FilmStrip"
import CtaLink from "@/components/home/CtaLink"
import SectorContact from "@/components/sectors/SectorContact"
import OtherSectors from "@/components/sectors/OtherSectors"
import SectorSchema from "@/components/sectors/SectorSchema"
import { SECTOR_PHOTOS } from "@/lib/photos"

// Month index → sticker on the example calendar
const STICKERS: Record<number, { kind: "enrol" | "exams"; tilt: string }> = {
  0: { kind: "enrol", tilt: "-rotate-[6deg]" },
  4: { kind: "enrol", tilt: "rotate-[5deg]" },
  9: { kind: "exams", tilt: "-rotate-[4deg]" },
}

const PHASES = [
  { bar: "bg-[var(--mustard)]", shape: "rounded-full md:rounded-l-full md:rounded-r-none" },
  { bar: "bg-[var(--orange)]", shape: "rounded-full md:rounded-none md:border-x-0" },
  { bar: "bg-[var(--teal)]", shape: "rounded-full md:rounded-l-none md:rounded-r-full" },
]

export default function SchoolsPage({ locale }: { locale: Locale }) {
  const t = schools[locale]
  const other = locale === "es" ? "en" : "es"
  let stickerIndex = 0

  return (
    <>
      <SectorSchema locale={locale} sector="schools" />
      <section className="dr-notebook relative overflow-hidden bg-[var(--cream)]">
        <span aria-hidden="true" className="absolute inset-y-0 left-3 w-0.5 bg-[var(--rust)] opacity-60 md:left-[64px]" />
        <span aria-hidden="true" className="absolute left-[18px] top-0 hidden h-full flex-col justify-around md:flex">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-6 w-6 rounded-full bg-[var(--cream-muted)] shadow-[inset_2px_2px_0_var(--muted)]" />
          ))}
        </span>
        <span
          aria-hidden="true"
          className="dr-bubble-a absolute -right-[120px] top-[140px] h-[380px] w-[380px] rounded-full bg-[var(--mustard)] md:-right-[60px] md:top-[120px] md:h-[520px] md:w-[520px]"
        />
        <SiteHeader
          locale={locale}
          base={`/${locale}`}
          otherLangHref={SECTOR_ROUTES.schools[other]}
          ctaHref="#contacto"
        />
        <div className="dr-container relative grid items-center gap-14 pb-24 pt-6 md:grid-cols-[1.1fr_0.9fr] md:pb-28 md:pt-12">
          <div>
            <p className="mb-6 inline-block bg-[var(--teal)] px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--cream)] md:text-[13px]">
              {t.hero.tag}
            </p>
            <h1 className="dr-display m-0 text-[clamp(3rem,6.6vw,6rem)] leading-[var(--leading-tight)]">
              {t.hero.h1}
            </h1>
            <p className="mt-7 max-w-[560px] text-lg leading-[1.55] md:text-[20px]">{t.hero.sub}</p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <CtaLink
                href="#contacto"
                location="schools_hero"
                className="dr-btn bg-[var(--rust)] px-7 py-[18px] text-[17px] text-[var(--cream)]"
              >
                {t.hero.cta}
              </CtaLink>
              <span className="text-[15px] font-medium text-[var(--muted)]">{t.hero.note}</span>
            </div>
          </div>

          <figure
            aria-hidden="true"
            className="relative m-0 w-full max-w-[460px] -rotate-[1.5deg] justify-self-center rounded-3xl border-2 border-[var(--ink)] bg-[var(--white)] p-5 pt-8 shadow-[10px_10px_0_var(--teal)] md:p-7 md:pt-10"
          >
            <span className="absolute inset-x-8 -top-3 flex justify-between">
              {Array.from({ length: 9 }, (_, i) => (
                <span key={i} className="h-6 w-2.5 rounded-full border-2 border-[var(--ink)] bg-[var(--cream-muted)]" />
              ))}
            </span>
            <figcaption className="mb-4 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
              {t.calendar.label}
            </figcaption>
            <div className="grid grid-cols-4 gap-2 md:gap-2.5">
              {t.calendar.months.map((month, i) => {
                const sticker = STICKERS[i]
                const delay = sticker ? 0.4 + stickerIndex++ * 0.35 : 0
                return (
                  <div
                    key={month}
                    className="relative h-[68px] rounded-xl border-2 border-[var(--cream-muted)] p-2 md:h-20"
                  >
                    <span
                      className={`inline-block text-sm font-semibold ${
                        sticker?.kind === "enrol" ? "rounded-full border-2 border-[var(--rust)] px-1.5" : ""
                      }`}
                    >
                      {month}
                    </span>
                    {sticker ? (
                      <span
                        className={`dr-pop absolute inset-x-1 bottom-1.5 rounded-full border-2 border-[var(--ink)] py-1 text-center text-[8px] font-bold uppercase sm:text-[10px] md:text-[11px] md:tracking-[0.04em] ${
                          sticker.tilt
                        } ${
                          sticker.kind === "enrol"
                            ? "bg-[var(--mustard)] text-[var(--ink)]"
                            : "bg-[var(--orange)] text-[var(--cream)]"
                        }`}
                        style={{ animationDelay: `${delay}s` }}
                      >
                        {sticker.kind === "enrol" ? t.calendar.enrol : t.calendar.exams}
                      </span>
                    ) : null}
                  </div>
                )
              })}
            </div>
          </figure>
        </div>
      </section>
      <FilmStrip variant="reverse" />

      <main>
        <section className="bg-[var(--ink)] text-[var(--cream)]">
          <div className="dr-container grid items-center gap-12 py-20 md:grid-cols-[0.8fr_1.2fr] md:gap-16 md:py-28">
            <div>
              <h2 className="dr-h2 text-[var(--mustard)]">{t.register.title}</h2>
              <p className="mt-6 text-lg leading-[1.6] md:text-[19px]">{t.register.intro}</p>
              <p className="mt-6 text-lg leading-[1.6] text-[var(--cream-muted)] md:text-[19px]">{t.register.outro}</p>
            </div>
            <figure className="m-0 min-w-0">
              <div className="overflow-x-auto rounded-2xl border-2 border-[var(--cream)] bg-[var(--white)] text-[var(--ink)] shadow-[10px_10px_0_var(--orange)]">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="border-b-2 border-[var(--ink)] bg-[var(--mustard-soft)]">
                      {t.register.cols.map((col, i) => (
                        <th
                          key={col}
                          scope="col"
                          className={`px-2.5 py-4 text-[10px] font-semibold uppercase tracking-[0.08em] sm:px-4 sm:text-xs md:px-6 ${
                            i === 0 ? "" : "text-center"
                          }`}
                        >
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {t.register.rows.map((row) => (
                      <tr
                        key={row.name}
                        className="border-b border-[var(--cream-muted)] transition-colors duration-200 last:border-b-0 hover:bg-[var(--mustard-soft)]"
                      >
                        <th scope="row" className="whitespace-nowrap px-2.5 py-4 text-[15px] font-semibold sm:px-4 sm:text-[17px] md:px-6">
                          {row.name}
                        </th>
                        {row.marks.map((mark, i) => (
                          <td
                            key={i}
                            className={`dr-display px-2 py-4 text-center text-[26px] leading-none sm:px-4 sm:text-[30px] md:px-6 ${
                              mark ? "text-[var(--teal)]" : "text-[var(--cream-muted)]"
                            }`}
                          >
                            {mark ? "✓" : "—"}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <figcaption className="mt-5 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--cream-muted)]">
                {t.register.caption}
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="dr-container py-20 md:py-28">
          <div className="grid items-center gap-12 md:grid-cols-[1fr_auto] md:gap-16">
            <h2 className="dr-h2 max-w-[780px]">{t.plan.title}</h2>
            <figure className="m-0 mx-auto w-full max-w-[360px] -rotate-2 border-2 border-[var(--ink)] bg-[var(--white)] p-3 pb-10 shadow-[8px_8px_0_var(--ink)]">
              <Image
                src={SECTOR_PHOTOS.schools.src}
                alt={SECTOR_PHOTOS.schools.alt[locale]}
                placeholder="blur"
                sizes="(min-width: 768px) 340px, 80vw"
                className="aspect-[4/3] w-full object-cover"
                style={{ objectPosition: SECTOR_PHOTOS.schools.position }}
              />
            </figure>
          </div>
          <ol className="m-0 mt-14 grid list-none gap-10 p-0 md:grid-cols-[3fr_4fr_3fr] md:gap-0">
            {t.plan.phases.map((phase, i) => (
              <li key={phase.title} className="group">
                <span
                  aria-hidden="true"
                  className={`block h-6 border-2 border-[var(--ink)] transition-[height] duration-300 group-hover:h-9 ${PHASES[i].bar} ${PHASES[i].shape}`}
                />
                <div className="pr-8 pt-6">
                  <h3 className="dr-display m-0 text-[32px] leading-[1.05]">{phase.title}</h3>
                  <p className="mb-0 mt-3 max-w-[360px] text-[17px] leading-[1.6]">{phase.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <aside className="relative mt-16 max-w-[540px] rotate-[1.5deg] border-2 border-[var(--ink)] bg-[var(--mustard-soft)] p-7 shadow-[6px_6px_0_var(--ink)] md:ml-[30%]">
            <span
              aria-hidden="true"
              className="absolute -top-3.5 left-1/2 h-7 w-28 -translate-x-1/2 -rotate-[4deg] bg-[var(--cream-muted)] opacity-80"
            />
            <p className="m-0 text-[19px] font-semibold">{t.plan.note.title}</p>
            <p className="mb-0 mt-2 text-[17px] leading-[1.6]">{t.plan.note.body}</p>
          </aside>
        </section>

        <SectorContact locale={locale} title={t.contact.title} body={t.contact.body} tone="teal" />
        <OtherSectors locale={locale} current="schools" />
      </main>

      <Footer locale={locale} />
    </>
  )
}
