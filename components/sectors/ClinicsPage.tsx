import Image from "next/image"
import type { Locale } from "@/lib/content"
import { clinics, SECTOR_ROUTES } from "@/lib/sectors"
import SiteHeader from "@/components/SiteHeader"
import Footer from "@/components/Footer"
import FilmStrip from "@/components/FilmStrip"
import CtaLink from "@/components/home/CtaLink"
import SectorContact from "@/components/sectors/SectorContact"
import OtherSectors from "@/components/sectors/OtherSectors"
import SectorSchema from "@/components/sectors/SectorSchema"
import { SECTOR_PHOTOS } from "@/lib/photos"

// b = booked check-up, n = new patient dropping in, e = empty slot
const DIARY = ["bnebn", "nbbeb", "ebnbe", "bebnb", "nbebn"].map((row) => row.split(""))

export default function ClinicsPage({ locale }: { locale: Locale }) {
  const t = clinics[locale]
  const other = locale === "es" ? "en" : "es"
  let newIndex = 0

  return (
    <>
      <SectorSchema locale={locale} sector="clinics" />
      <section className="relative overflow-hidden bg-[var(--teal)] text-[var(--cream)]">
        <div
          aria-hidden="true"
          className="dr-bubble-a absolute -bottom-[180px] -right-[120px] h-[420px] w-[420px] rounded-full bg-[var(--mustard)] md:h-[560px] md:w-[560px]"
        />
        <div
          aria-hidden="true"
          className="dr-bubble-b absolute -left-[60px] top-[38%] hidden h-[160px] w-[160px] rounded-full bg-[var(--orange)] md:block"
        />
        <SiteHeader
          locale={locale}
          base={`/${locale}`}
          otherLangHref={SECTOR_ROUTES.clinics[other]}
          tone="dark"
          ctaHref="#contacto"
        />
        <div className="dr-container relative grid items-center gap-14 pb-24 pt-6 md:grid-cols-[1.1fr_0.9fr] md:pb-28 md:pt-12">
          <div>
            <p className="mb-6 inline-block bg-[var(--mustard)] px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--ink)] md:text-[13px]">
              {t.hero.tag}
            </p>
            <h1 className="dr-display m-0 text-[clamp(3rem,6.6vw,6rem)] leading-[var(--leading-tight)]">
              {t.hero.h1}
            </h1>
            <p className="mt-7 max-w-[560px] text-lg leading-[1.55] md:text-[20px]">{t.hero.sub}</p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <CtaLink
                href="#contacto"
                location="clinics_hero"
                className="dr-btn bg-[var(--mustard)] px-7 py-[18px] text-[17px] text-[var(--ink)]"
              >
                {t.hero.cta}
              </CtaLink>
              <span className="text-[15px] font-medium text-[var(--cream-muted)]">{t.hero.note}</span>
            </div>
          </div>

          <figure
            aria-hidden="true"
            className="m-0 w-full max-w-[500px] justify-self-center rotate-[1.5deg] rounded-3xl border-2 border-[var(--ink)] bg-[var(--cream)] p-4 text-[var(--ink)] shadow-[10px_10px_0_var(--ink)] md:p-6"
          >
            <figcaption className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
                {t.agenda.label}
              </span>
              <span className="flex items-center gap-3 text-[11px] font-medium">
                <span className="flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-sm border border-[var(--ink)] bg-[var(--mustard)]" />
                  {t.agenda.newVisit}
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-sm bg-[var(--cream-muted)]" />
                  {t.agenda.booked}
                </span>
              </span>
            </figcaption>
            <div className="grid grid-cols-[38px_repeat(5,1fr)] gap-1.5 md:grid-cols-[46px_repeat(5,1fr)]">
              <span />
              {t.agenda.days.map((day) => (
                <span key={day} className="pb-1 text-center text-xs font-semibold">
                  {day}
                </span>
              ))}
              {DIARY.map((row, r) => (
                <div key={t.agenda.times[r]} className="contents">
                  <span className="self-center text-[10px] text-[var(--muted)] md:text-[11px]">{t.agenda.times[r]}</span>
                  {row.map((cell, c) => {
                    const key = `${r}-${c}`
                    if (cell === "b") {
                      return (
                        <span
                          key={key}
                          className="flex h-11 items-center justify-center overflow-hidden rounded-lg bg-[var(--cream-muted)] px-0.5 text-center text-[9px] leading-tight text-[var(--muted)] md:h-12 md:text-[10px]"
                        >
                          {t.agenda.booked}
                        </span>
                      )
                    }
                    if (cell === "e") {
                      return <span key={key} className="h-11 rounded-lg border-2 border-dashed border-[var(--cream-muted)] md:h-12" />
                    }
                    const delay = newIndex++ * 1.1
                    return (
                      <span key={key} className="relative h-11 rounded-lg border-2 border-dashed border-[var(--cream-muted)] md:h-12">
                        <span
                          className="dr-slot absolute -inset-0.5 flex items-center justify-center rounded-lg border-2 border-[var(--ink)] bg-[var(--mustard)] px-0.5 text-center text-[9px] font-semibold leading-tight md:text-[10px]"
                          style={{ animationDelay: `${delay}s` }}
                        >
                          {t.agenda.newVisit}
                        </span>
                      </span>
                    )
                  })}
                </div>
              ))}
            </div>
          </figure>
        </div>
      </section>
      <FilmStrip />

      <main>
        <section className="dr-container grid gap-12 py-20 md:grid-cols-[0.85fr_1.15fr] md:gap-16 md:py-28">
          <div className="self-start md:sticky md:top-10">
            <h2 className="dr-h2">{t.path.title}</h2>
            <p className="mt-6 max-w-[460px] text-lg leading-[1.6] md:text-[19px]">{t.path.intro}</p>
            <p className="mt-6 inline-block rounded-full border-2 border-[var(--ink)] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.12em]">
              {t.path.label}
            </p>
            <Image
              src={SECTOR_PHOTOS.clinics.src}
              alt={SECTOR_PHOTOS.clinics.alt[locale]}
              placeholder="blur"
              sizes="(min-width: 768px) 420px, 90vw"
              className="mt-10 aspect-[4/3] w-full max-w-[420px] rounded-3xl border-2 border-[var(--ink)] object-cover shadow-[10px_10px_0_var(--teal)]"
              style={{ objectPosition: SECTOR_PHOTOS.clinics.position }}
            />
          </div>
          <ol className="m-0 list-none p-0">
            {t.path.steps.map((step, i) => (
              <li key={step.title} className="group grid grid-cols-[92px_1fr] md:grid-cols-[150px_1fr]">
                <span className="dr-display pt-0.5 text-[21px] leading-none text-[var(--teal)] md:text-[32px]">
                  {step.time}
                </span>
                <div
                  className={`relative border-l-2 border-[var(--ink)] pl-7 md:pl-9 ${
                    i === t.path.steps.length - 1 ? "pb-0" : "pb-11"
                  }`}
                >
                  <span className="absolute -left-[10px] top-1 h-[18px] w-[18px] rounded-full border-2 border-[var(--ink)] bg-[var(--orange)] transition-transform duration-300 group-hover:scale-150" />
                  <h3 className="m-0 text-[21px] font-semibold leading-[1.3] md:text-[23px]">{step.title}</h3>
                  <p className="mb-0 mt-2.5 text-[17px] leading-[1.6]">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="bg-[var(--mustard-soft)]">
          <div className="mx-auto max-w-[900px] px-6 py-20 md:px-8 md:py-24">
            <h2 className="dr-h2 mb-12 text-center">{t.rx.title}</h2>
            <div className="dr-note -rotate-[0.6deg] overflow-hidden rounded-2xl border-2 border-[var(--ink)] bg-[var(--white)]">
              <div className="relative flex items-end justify-between gap-4 bg-[var(--teal)] px-7 pb-5 pt-9 text-[var(--cream)] md:px-12">
                <span aria-hidden="true" className="dr-perforated absolute inset-x-0 top-0 h-[14px]" />
                <span className="dr-display text-[64px] leading-[0.8] text-[var(--mustard)] md:text-[84px]">Rx</span>
                <span className="text-right">
                  <span className="dr-display block text-2xl md:text-[28px]">Duban Ronald</span>
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--cream-muted)]">
                    {t.rx.pad}
                  </span>
                </span>
              </div>
              <ol className="dr-ruled m-0 list-none px-7 py-[18px] md:px-12">
                {t.rx.items.map((item, i) => (
                  <li key={item.title} className="flex gap-4 py-[18px] md:gap-6">
                    <span className="dr-display w-8 shrink-0 text-[30px] leading-9 text-[var(--rust)]">{i + 1}.</span>
                    <p className="m-0 text-[17px] leading-9">
                      <strong className="text-[19px]">{item.title}</strong> {item.body}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <SectorContact locale={locale} title={t.contact.title} body={t.contact.body} tone="ink" />
        <OtherSectors locale={locale} current="clinics" />
      </main>

      <Footer locale={locale} />
    </>
  )
}
