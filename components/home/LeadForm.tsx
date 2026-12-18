"use client"

import { useEffect, useRef, useState } from "react"
import type { FormEvent } from "react"
import type { Locale } from "@/lib/content"
import { home } from "@/lib/content"
import { captureAttribution, readAttribution } from "@/lib/attribution"
import { hasMarketingConsent } from "@/lib/consent"
import { getCookie, makeEventId, trackFormStart, trackLead } from "@/lib/tracking"
import EmailLink from "@/components/EmailLink"

type Field = "name" | "whatsapp" | "website" | "business" | "budget"
type Values = Record<Field, string>
type Errors = Partial<Record<Field, string>>
type Status = "idle" | "sending" | "success" | "error"

const EMPTY: Values = { name: "", whatsapp: "", website: "", business: "", budget: "" }

function phoneDigits(value: string) {
  return value.replace(/\D/g, "")
}

export default function LeadForm({ locale }: { locale: Locale }) {
  const t = home[locale].form
  const [values, setValues] = useState<Values>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>("idle")
  const [honeypot, setHoneypot] = useState("")
  const successRef = useRef<HTMLParagraphElement | null>(null)
  const started = useRef(false)

  const onFirstFocus = () => {
    if (started.current) return
    started.current = true
    trackFormStart()
  }

  useEffect(() => {
    captureAttribution()
  }, [])

  useEffect(() => {
    if (status === "success") successRef.current?.focus()
  }, [status])

  const set = (field: Field) => (value: string) => {
    setValues((v) => ({ ...v, [field]: value }))
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }))
  }

  const validate = (): Errors => {
    const found: Errors = {}
    if (values.name.trim().length < 2) found.name = t.required
    const digits = phoneDigits(values.whatsapp)
    if (!digits) found.whatsapp = t.required
    else if (digits.length < 9 || digits.length > 15) found.whatsapp = t.invalidPhone
    if (!values.business.trim()) found.business = t.required
    if (!values.budget) found.budget = t.required
    return found
  }

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const found = validate()
    setErrors(found)
    if (Object.keys(found).length > 0) return

    setStatus("sending")
    const eventId = makeEventId()

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          company: honeypot,
          locale,
          page: window.location.pathname,
          eventId,
          eventSourceUrl: window.location.href,
          consentMarketing: hasMarketingConsent(),
          fbp: getCookie("_fbp"),
          fbc: getCookie("_fbc"),
          ...readAttribution(),
        }),
      })
      if (!res.ok) throw new Error(String(res.status))
      trackLead("form", eventId, values.budget)
      setStatus("success")
    } catch {
      setStatus("error")
    }
  }

  if (status === "success") {
    return (
      <p
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="m-0 self-center rounded-3xl bg-[var(--cream)] p-8 text-lg leading-[1.6] text-[var(--ink)] outline-none"
      >
        {t.success}
      </p>
    )
  }

  const fieldClass = "grid gap-1.5 text-sm font-medium"
  const errorClass = "text-sm text-[var(--mustard)]"

  return (
    <form noValidate onSubmit={onSubmit} onFocus={onFirstFocus} className="grid gap-3.5">
      <label className={fieldClass}>
        {t.labels.name}
        <input
          className="dr-input"
          name="name"
          autoComplete="given-name"
          value={values.name}
          onChange={(e) => set("name")(e.target.value)}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "err-name" : undefined}
        />
        {errors.name ? <span id="err-name" className={errorClass}>{errors.name}</span> : null}
      </label>

      <label className={fieldClass}>
        {t.labels.whatsapp}
        <input
          className="dr-input"
          name="whatsapp"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          value={values.whatsapp}
          onChange={(e) => set("whatsapp")(e.target.value)}
          aria-invalid={Boolean(errors.whatsapp)}
          aria-describedby={errors.whatsapp ? "err-whatsapp" : undefined}
        />
        {errors.whatsapp ? <span id="err-whatsapp" className={errorClass}>{errors.whatsapp}</span> : null}
      </label>

      <label className={fieldClass}>
        {t.labels.website}
        <input
          className="dr-input"
          name="website"
          autoComplete="url"
          value={values.website}
          onChange={(e) => set("website")(e.target.value)}
        />
      </label>

      <label className={fieldClass}>
        {t.labels.business}
        <input
          className="dr-input"
          name="business"
          value={values.business}
          onChange={(e) => set("business")(e.target.value)}
          aria-invalid={Boolean(errors.business)}
          aria-describedby={errors.business ? "err-business" : undefined}
        />
        {errors.business ? <span id="err-business" className={errorClass}>{errors.business}</span> : null}
      </label>

      <label className={fieldClass}>
        {t.labels.budget}
        <select
          className="dr-input"
          name="budget"
          value={values.budget}
          onChange={(e) => set("budget")(e.target.value)}
          aria-invalid={Boolean(errors.budget)}
          aria-describedby={errors.budget ? "err-budget" : undefined}
        >
          <option value="" disabled>
            {t.budgetPlaceholder}
          </option>
          {t.budgetOptions.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        {errors.budget ? <span id="err-budget" className={errorClass}>{errors.budget}</span> : null}
      </label>

      {/* Hidden from people; bots that fill every field get dropped by the server */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Company
          <input tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
        </label>
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="dr-btn mt-2 bg-[var(--mustard)] px-6 py-[18px] text-base font-bold text-[var(--ink)]"
      >
        {status === "sending" ? t.sending : t.send}
      </button>

      <p className="m-0 text-sm text-[var(--cream-muted)]">{t.privacy}</p>

      {status === "error" ? (
        <p role="alert" className="m-0 text-base text-[var(--mustard)]">
          {t.error} <EmailLink className="font-semibold text-[var(--cream)] underline" />
        </p>
      ) : null}
    </form>
  )
}
