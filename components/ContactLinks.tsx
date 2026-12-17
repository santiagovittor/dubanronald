"use client"

import { trackContact } from "@/lib/tracking"

type ContactLinksProps = {
  locale?: "en" | "es"
}

const EMAIL = "hello@dubanronald.com"
const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER // digits only, e.g. 34600123456

export default function ContactLinks({ locale = "en" }: ContactLinksProps) {
  const msg =
    locale === "es"
      ? "Hola, me gustaría hablar sobre growth systems para mi negocio."
      : "Hello, I’d like to discuss growth systems for my business."

  const whatsappHref = WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`
    : null

  const whatsappLabel = locale === "es" ? "WhatsApp (consultas)" : "WhatsApp (inquiries)"

  const onEmailClick = () => trackContact("email")
  const onWhatsAppClick = () => trackContact("whatsapp")

  return (
    <div className="space-y-3">
      <a
        href={`mailto:${EMAIL}`}
        aria-label="Email"
        onClick={onEmailClick}
        className="inline-flex items-center px-1 py-2 text-sm text-neutral-200 underline-offset-4 transition hover:text-[var(--fg)] hover:underline"
      >
        {EMAIL}
      </a>

      {whatsappHref ? (
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onWhatsAppClick}
          className="inline-flex items-center px-1 py-2 text-sm text-[var(--muted)] underline-offset-4 transition hover:text-[var(--fg)] hover:underline"
        >
          {whatsappLabel}
        </a>
      ) : null}
    </div>
  )
}
