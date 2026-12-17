import type { Locale } from "@/lib/content"
import { home } from "@/lib/content"
import SiteHeader from "@/components/SiteHeader"
import Footer from "@/components/Footer"
import FilmStrip from "@/components/FilmStrip"
import CtaLink from "@/components/home/CtaLink"
import Phone from "@/components/home/Phone"
import SectorIcon from "@/components/home/SectorIcon"
import LeadForm from "@/components/home/LeadForm"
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
          className="dr-bubble-b absolute -bottom-[200px] right-[10%] h-[260px] w-[260px] rounded-full bg-[var(--teal)] md:right-[220px] md:h-[360px] md:w-[360px]"
        />
        <SiteHeader locale={locale} />
        <div className="dr-container relative grid items-center gap-10 pb-24 pt-6 md:grid-cols-2 md:pb-28 md:pt-12">
          <div>
            <p className="mb-6 inline-block bg-[var(--ink)] px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--mustard)] md:text-[13px]">
              {t.hero.tag}
            </p>
            <h1 className="dr-display m-0 text-[length:var(--text-hero)] leading-[var(--leading-tight)]">
              {t.hero.h1}
            </h1>
            <p className="mt-7 max-w-[540px] text-lg leading-[1.55] md:text-[21px]">{t.hero.sub}</p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <CtaLink
                href="#contacto"
                location="hero"
                className="dr-btn bg-[var(--teal)] px-7 py-[18px] text-[17px] text-[var(--cream)]"
              >
                {t.hero.cta}
              </CtaLink>
              <span className="text-[15px] font-medium">{t.hero.note}</span>
            </div>
          </div>
          <div className="flex justify-center">
            <div className="dr-phone flex aspect-square w-[min(420px,78vw)] items-center justify-center rounded-full bg-[var(--cream)]">
              <Phone />
            </div>
          </div>
        </div>
      </section>
      <FilmStrip />

      <main>
        <section id="como" className="dr-container scroll-mt-6 py-20 md:py-24">
          <h2 className="dr-h2 mb-12 max-w-[860px]">{t.problems.title}</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {t.problems.items.map((item, i) => (
              <div key={item.title} className={`dr-card rounded-3xl p-9 ${PROBLEM_STYLES[i].card}`}>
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
            <p className="mb-10 mt-5 max-w-[720px] text-lg leading-[1.6] md:text-[19px]">{t.sectors.intro}</p>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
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
            <p className="mb-0 mt-8 text-[17px]">
              {t.sectors.note}{" "}
              <CtaLink href="#contacto" location="sectors" className="dr-link font-semibold text-[var(--ink)]">
                {t.hero.cta} <span className="dr-arrow">→</span>
              </CtaLink>
            </p>
          </div>
        </section>

        <section className="dr-container grid items-center gap-14 py-20 md:grid-cols-2 md:py-24">
          <div>
            <h2 className="dr-h2">{t.update.title}</h2>
            <p className="mt-6 text-lg leading-[1.6] md:text-[19px]">{t.update.body}</p>
          </div>
          <figure className="dr-note m-0 rounded-3xl border-2 border-[var(--ink)] bg-[var(--white)] p-8">
            <figcaption className="mb-4 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
              {t.update.label}
            </figcaption>
            <p className="mb-3.5 mt-0 text-lg font-semibold">{t.update.greeting}</p>
            {t.update.lines.map((line) => (
              <p key={line} className="mb-2.5 mt-0 text-[17px] leading-normal">
                {line}
              </p>
            ))}
            <p className="mb-0 mt-2 rounded-xl bg-[var(--mustard-soft)] px-3.5 py-3 text-[17px] leading-normal">
              {t.update.last}
            </p>
          </figure>
        </section>

        <section className="bg-[var(--ink)] text-[var(--cream)]">
          <div className="dr-container py-20 md:py-24">
            <h2 className="dr-h2 mb-10 text-[var(--mustard)]">{t.promises.title}</h2>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {t.promises.items.map((item) => (
                <p key={item.title} className="dr-promise m-0 text-[17px] leading-[1.6]">
                  <strong className="text-[21px]">{item.title}</strong>
                  <br />
                  {item.body}
                </p>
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
              <p className="mt-4 text-base text-[var(--cream-muted)]">{t.form.note}</p>
            </div>
            <LeadForm locale={locale} />
          </div>
        </section>
      </main>

      <Footer locale={locale} />
    </>
  )
}
