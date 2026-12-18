import type { Locale } from "@/lib/content"
import { home } from "@/lib/content"
import LeadForm from "@/components/home/LeadForm"
import MobileCta from "@/components/MobileCta"
import NoteChip from "@/components/NoteChip"

type SectorContactProps = {
  locale: Locale
  title: string
  body: string
  tone: "teal" | "ink"
}

const TONE = {
  teal: "bg-[var(--teal)]",
  ink: "bg-[var(--ink)]",
}

// The lead form with a sector-specific question above it. The form itself sends the page path to the Sheet.
export default function SectorContact({ locale, title, body, tone }: SectorContactProps) {
  return (
    <section id="contacto" className={`scroll-mt-6 text-[var(--cream)] ${TONE[tone]}`}>
      <div className="dr-container grid gap-14 py-20 md:grid-cols-2 md:py-24">
        <div>
          <h2 className="dr-display m-0 text-[clamp(2.4rem,4.6vw,4rem)] leading-[1.02]">{title}</h2>
          <p className="mt-6 text-lg leading-[1.6] md:text-[19px]">{body}</p>
          <p className="mb-0 mt-7">
            <NoteChip icon="dr" tone="dark">
              {home[locale].form.note}
            </NoteChip>
          </p>
        </div>
        <LeadForm locale={locale} />
      </div>
      <MobileCta label={home[locale].hero.cta} />
    </section>
  )
}
