import type { Locale } from "@/lib/content"
import { home } from "@/lib/content"
import SiteHeader from "@/components/SiteHeader"
import Footer from "@/components/Footer"
import FilmStrip from "@/components/FilmStrip"
import CtaLink from "@/components/home/CtaLink"
import Phone from "@/components/home/Phone"
import SectorIcon from "@/components/home/SectorIcon"
import LeadForm from "@/components/home/LeadForm"
import MobileCta from "@/components/MobileCta"
import NoteChip from "@/components/NoteChip"
import { SECTOR_ORDER, SECTOR_ROUTES, sectorCommon } from "@/lib/sectors"

const PROBLEM_STYLES = [
  { card: "bg-[var(--teal)] text-[var(--cream)]", num: "text-[var(--mustard)]" },
  { card: "bg-[var(--rust)] text-[var(--cream)]", num: "text-[var(--mustard-soft)]" },
  { card: "bg-[var(--mustard)] text-[var(--ink)]", num: "text-[var(--teal)]" },
]

export default function HomePage({ locale }: { locale: Locale }) {
  const t = home[locale]

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: t.faq.items.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <section className="relative overflow-hidden bg-[var(--mustard)]">
        <div
          aria-hidden="true"
          className="dr-bubble-a absolute -right-[140px] -top-[140px] h-[340px] w-[340px] rounded-full bg-[var(--orange)] md:h-[520px] md:w-[520px]"
        />
        <div
          aria-hidden="true"
          className="dr-bubble-b absolute -bottom-[200px] right-[10%] h-[260px] w-[260px] rounded-full bg-[var(--teal)] md:-right-[40px] md:h-[360px] md:w-[360px] lg:right-[220px]"
        />
        <SiteHeader locale={locale} />
        <div className="dr-container relative grid items-center gap-2 pb-20 pt-2 md:grid-cols-2 md:gap-10 md:pb-28 md:pt-12">
          <div className="order-2 md:order-1">
            <p className="mb-6 inline-block bg-[var(--ink)] px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--mustard)] md:text-[13px]">
              {t.hero.tag}
            </p>
            <h1 className="dr-display m-0 text-[length:var(--text-hero)] leading-[var(--leading-tight)]">
              {t.hero.h1}
            </h1>
            <p className="mt-6 max-w-[460px] text-xl leading-[1.45] md:mt-7 md:text-[23px]">{t.hero.sub}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3 md:mt-9">
              <CtaLink
                href="#contacto"
                location="hero"
                className="dr-btn w-full bg-[var(--teal)] px-7 py-[18px] text-[17px] text-[var(--cream)] sm:w-auto"
              >
                {t.hero.cta}
              </CtaLink>
              <span className="flex w-full justify-center sm:w-auto">
                <NoteChip icon="play" tone="light">
                  {t.hero.note}
                </NoteChip>
              </span>
            </div>
          </div>
          <div className="order-1 flex justify-end md:order-2 md:justify-center">
            <div className="dr-phone flex aspect-square w-[min(200px,50vw)] items-center justify-center rounded-full bg-[var(--cream)] p-5 md:w-[min(420px,78vw)] md:p-0">
              <Phone />
            </div>
          </div>
        </div>
      </section>
      <FilmStrip />

      <main>
        <section id="como" className="dr-container scroll-mt-6 py-20 md:py-24">
          <h2 className="dr-h2 mb-10 max-w-[860px] md:mb-14">{t.problems.title}</h2>
          <div className="dr-snap grid gap-6 lg:grid-cols-3">
            {t.problems.items.map((item, i) => (
              <div key={item.title} className={`dr-card rounded-3xl p-7 md:p-9 ${PROBLEM_STYLES[i].card}`}>
                <p className={`dr-display m-0 text-[64px] leading-none ${PROBLEM_STYLES[i].num}`}>
                  <span className="dr-num">{i + 1}</span>
                </p>
                <h3 className="mb-3 mt-5 text-[23px] font-semibold leading-[1.3]">{item.title}</h3>
                <p className="m-0 text-[17px] leading-[1.6]">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="para-quien" className="scroll-mt-6 bg-[var(--mustard-soft)]">
          <div className="dr-container py-20 md:py-24">
            <h2 className="dr-h2 max-w-[900px]">{t.sectors.title}</h2>
            <p className="mb-10 mt-5 max-w-[620px] text-lg leading-[1.6] md:mb-12 md:text-[19px]">{t.sectors.intro}</p>
            <div className="dr-snap grid gap-5 lg:grid-cols-4">
              {t.sectors.items.map((item, i) => (
                <a
                  key={item.title}
                  href={SECTOR_ROUTES[SECTOR_ORDER[i]][locale]}
                  className="dr-sector flex flex-col gap-3.5 rounded-3xl border-2 border-[var(--ink)] bg-[var(--cream)] p-7 text-[var(--ink)] no-underline"
                >
                  <SectorIcon index={i} />
                  <h3 className="dr-display m-0 text-[28px] leading-[1.1]">{item.title}</h3>
                  <p className="m-0 text-base leading-[1.6]">{item.body}</p>
                  <span className="mt-auto pt-2 text-[15px] font-semibold">
                    {sectorCommon[locale].more} {item.title.toLowerCase()} <span className="dr-arrow">→</span>
                  </span>
                </a>
              ))}
            </div>
            <div className="relative mt-12">
              <span aria-hidden="true" className="absolute -top-[13px] left-24 z-10 bg-[var(--mustard-soft)] px-1.5 sm:left-32">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="var(--ink)" strokeWidth="1.8" strokeLinecap="round">
                  <circle cx="6" cy="6" r="3" />
                  <circle cx="6" cy="18" r="3" />
                  <path d="M20 4 8.12 15.88M14.47 14.48 20 20M8.12 8.12 12 12" />
                </svg>
              </span>
              <div className="flex flex-col overflow-hidden rounded-2xl border-2 border-dashed border-[var(--ink)] bg-[var(--cream)] sm:flex-row sm:items-stretch">
                <span
                  aria-hidden="true"
                  className="dr-display flex items-center justify-center bg-[var(--ink)] px-8 py-4 text-[52px] leading-none text-[var(--mustard)] sm:py-0"
                >
                  ?
                </span>
                <div className="flex-1 px-6 py-5 sm:px-8 sm:py-6">
                  <p className="dr-display m-0 text-[26px] leading-[1.1]">{t.sectors.note.title}</p>
                  <p className="mb-0 mt-1.5 text-[17px] leading-snug">{t.sectors.note.body}</p>
                </div>
                <div className="flex items-center px-6 pb-6 sm:py-6 sm:pl-0 sm:pr-8">
                  <CtaLink
                    href="#contacto"
                    location="sectors"
                    className="dr-btn w-full gap-2 bg-[var(--teal)] px-6 py-3.5 text-[var(--cream)] sm:w-auto"
                  >
                    {t.hero.cta} <span className="dr-arrow">→</span>
                  </CtaLink>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="dr-container grid items-center gap-14 py-20 md:grid-cols-2 md:py-24">
          <div>
            <h2 className="dr-h2">{t.update.title}</h2>
            <p className="mt-6 text-lg leading-[1.6] md:text-[19px]">{t.update.body}</p>
          </div>
          <figure className="dr-note m-0 overflow-hidden rounded-3xl border-2 border-[var(--ink)] bg-[var(--cream)]">
            <figcaption className="flex items-center gap-3.5 bg-[var(--teal)] px-5 py-4 text-[var(--cream)]">
              <span
                aria-hidden="true"
                className="dr-display flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--mustard)] text-lg text-[var(--ink)]"
              >
                DR
              </span>
              <span className="min-w-0">
                <span className="block font-semibold">Duban Ronald</span>
                <span className="block text-[13px] leading-snug text-[var(--cream-muted)]">{t.update.label}</span>
              </span>
            </figcaption>
            <div className="flex flex-col items-start gap-2.5 p-4 md:p-6">
              {[t.update.greeting, ...t.update.lines].map((line, i) => (
                <p
                  key={line}
                  className={`dr-chat m-0 max-w-[90%] bg-[var(--white)] px-4 py-3 text-[16px] leading-snug shadow-[0_1px_0_var(--cream-muted)] ${
                    i === 0 ? "font-semibold" : ""
                  }`}
                >
                  {line}
                  <span className="ml-2 align-bottom text-[11px] text-[var(--muted)]">09:0{i}</span>
                </p>
              ))}
              <p className="dr-chat m-0 max-w-[90%] bg-[var(--mustard-soft)] px-4 py-3 text-[16px] leading-snug">
                {t.update.last}
                <span className="ml-2 align-bottom text-[11px] text-[var(--muted)]">09:0{t.update.lines.length + 1}</span>
              </p>
            </div>
          </figure>
        </section>

        <section className="bg-[var(--ink)] text-[var(--cream)]">
          <div className="dr-container py-20 md:py-24">
            <h2 className="dr-h2 mb-10 text-[var(--mustard)] md:mb-14">{t.promises.title}</h2>
            <div className="dr-snap grid gap-8 lg:grid-cols-4">
              {t.promises.items.map((item) => (
                <div
                  key={item.title}
                  className="dr-promise rounded-2xl bg-[var(--ink-line)] p-6 lg:rounded-none lg:bg-transparent lg:px-0 lg:pb-0 lg:pt-5"
                >
                  <h3 className="m-0 text-[21px] font-semibold leading-[1.3]">{item.title}</h3>
                  <p className="mb-0 mt-2.5 text-[17px] leading-[1.6] text-[var(--cream-muted)]">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="mx-auto max-w-[1000px] scroll-mt-6 px-6 py-20 md:px-8 md:py-24">
          <h2 className="dr-h2 mb-8">{t.faq.title}</h2>
          {t.faq.items.map(({ q, a }) => (
            <details key={q} className="dr-faq border-t-2 border-[var(--ink)] py-5">
              <summary className="flex items-center justify-between gap-6 text-lg font-semibold md:text-[21px]">
                {q}
                <span aria-hidden="true" className="dr-plus dr-display text-[34px] leading-none">
                  +
                </span>
              </summary>
              <p className="mb-0 mt-3.5 max-w-[760px] text-[17px] leading-[1.65]">{a}</p>
            </details>
          ))}
          <div className="border-t-2 border-[var(--ink)]" />
        </section>

        <FilmStrip variant="reverse" />
        <section id="contacto" className="scroll-mt-6 bg-[var(--teal)] text-[var(--cream)]">
          <div className="dr-container grid gap-14 py-20 md:grid-cols-2 md:py-24">
            <div>
              <h2 className="dr-display m-0 text-[clamp(2.5rem,5vw,4.25rem)] leading-none">{t.form.title}</h2>
              <p className="mt-6 text-lg leading-[1.6] md:text-[19px]">{t.form.body}</p>
              <p className="mb-0 mt-7">
                <NoteChip icon="dr" tone="dark">
                  {t.form.note}
                </NoteChip>
              </p>
            </div>
            <LeadForm locale={locale} />
          </div>
        </section>
      </main>

      <Footer locale={locale} ctaHref="#contacto" />
      <MobileCta label={t.hero.cta} />
    </>
  )
}
