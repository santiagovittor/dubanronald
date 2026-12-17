"use client"

import { CONSENT_OPEN_EVENT } from "@/lib/consent"

export default function CookieSettingsButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(CONSENT_OPEN_EVENT))}
      className="hover:underline"
      style={{ color: "var(--muted)", fontSize: "0.875rem", background: "none", border: "none", padding: 0, cursor: "pointer" }}
    >
      {label}
    </button>
  )
}
