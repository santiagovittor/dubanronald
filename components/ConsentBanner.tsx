"use client"

import { usePathname } from "next/navigation"
import { useEffect, useState, useSyncExternalStore } from "react"
import {
  applyConsent,
  CONSENT_CHANGE_EVENT,
  CONSENT_OPEN_EVENT,
  CONSENT_STORAGE_KEY,
  readConsent,
} from "@/lib/consent"

const SERVER_SNAPSHOT = "server"

function subscribe(onChange: () => void) {
  window.addEventListener(CONSENT_CHANGE_EVENT, onChange)
  return () => window.removeEventListener(CONSENT_CHANGE_EVENT, onChange)
}

function getSnapshot(): string | null {
  try {
    return window.localStorage.getItem(CONSENT_STORAGE_KEY)
  } catch {
    return null
  }
}

const copy = {
  en: {
    title: "Cookies",
    body: "We use analytics cookies to understand how the site is used and marketing cookies to measure our ads. Nothing loads until you choose.",
    accept: "Accept all",
    reject: "Reject all",
    configure: "Settings",
    save: "Save choice",
    analytics: "Analytics (Google Analytics, Microsoft Clarity)",
    marketing: "Marketing (Meta Pixel, ad measurement)",
    policy: "Cookie policy",
    policyHref: "/cookies",
  },
  es: {
    title: "Cookies",
    body: "Usamos cookies de analítica para entender cómo se usa el sitio y de marketing para medir nuestros anuncios. No se carga nada hasta que elijas.",
    accept: "Aceptar todas",
    reject: "Rechazar todas",
    configure: "Configurar",
    save: "Guardar selección",
    analytics: "Analítica (Google Analytics, Microsoft Clarity)",
    marketing: "Marketing (Meta Pixel, medición de anuncios)",
    policy: "Política de cookies",
    policyHref: "/es/cookies",
  },
}

const buttonBase: React.CSSProperties = {
  flex: "1 1 0",
  padding: "0.75rem 1rem",
  fontSize: "0.8125rem",
  fontWeight: 700,
  letterSpacing: "0.06em",
  textTransform: "uppercase",
  cursor: "pointer",
  borderRadius: "999px",
  whiteSpace: "nowrap",
}

const solidButton: React.CSSProperties = {
  ...buttonBase,
  backgroundColor: "var(--ink)",
  color: "var(--cream)",
  border: "2px solid var(--ink)",
}

export default function ConsentBanner() {
  const pathname = usePathname()
  const t = pathname.startsWith("/es") ? copy.es : copy.en

  const stored = useSyncExternalStore(subscribe, getSnapshot, () => SERVER_SNAPSHOT)
  const [reopened, setReopened] = useState(false)
  const [configuring, setConfiguring] = useState(false)
  const [analytics, setAnalytics] = useState(false)
  const [marketing, setMarketing] = useState(false)

  useEffect(() => {
    const reopen = () => {
      const saved = readConsent()
      setAnalytics(saved?.analytics ?? false)
      setMarketing(saved?.marketing ?? false)
      setConfiguring(true)
      setReopened(true)
    }
    window.addEventListener(CONSENT_OPEN_EVENT, reopen)
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, reopen)
  }, [])

  const open = stored === null || reopened
  if (!open) return null

  const decide = (choice: { analytics: boolean; marketing: boolean }) => {
    applyConsent(choice)
    setConfiguring(false)
    setReopened(false)
  }

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="consent-title"
      className="fixed bottom-4 left-4 right-4 z-50 sm:right-auto"
      style={{
        maxWidth: "440px",
        backgroundColor: "var(--cream)",
        border: "2px solid var(--ink)",
        borderRadius: "20px",
        boxShadow: "6px 6px 0 var(--ink)",
        padding: "1.25rem",
        color: "var(--ink)",
      }}
    >
      <p id="consent-title" style={{ margin: 0, fontFamily: "var(--font-display)", fontSize: "1.5rem" }}>
        {t.title}
      </p>
      <p style={{ color: "var(--muted)", fontSize: "0.875rem", marginTop: "0.5rem", lineHeight: "var(--leading-body)" }}>
        {t.body}{" "}
        <a href={t.policyHref} className="underline underline-offset-2">
          {t.policy}
        </a>
      </p>

      {configuring ? (
        <div style={{ marginTop: "1rem", display: "grid", gap: "0.5rem", fontSize: "0.875rem" }}>
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} />
            {t.analytics}
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} />
            {t.marketing}
          </label>
        </div>
      ) : null}

      <div className="flex flex-wrap gap-2" style={{ marginTop: "1rem" }}>
        <button type="button" style={solidButton} onClick={() => decide({ analytics: false, marketing: false })}>
          {t.reject}
        </button>
        <button type="button" style={solidButton} onClick={() => decide({ analytics: true, marketing: true })}>
          {t.accept}
        </button>
      </div>
      <button
        type="button"
        onClick={() => (configuring ? decide({ analytics, marketing }) : setConfiguring(true))}
        style={{
          ...buttonBase,
          width: "100%",
          marginTop: "0.5rem",
          backgroundColor: "transparent",
          color: "var(--ink)",
          border: "2px solid var(--ink)",
        }}
      >
        {configuring ? t.save : t.configure}
      </button>
    </div>
  )
}
