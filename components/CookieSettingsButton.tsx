"use client"

import { CONSENT_OPEN_EVENT } from "@/lib/consent"

const RESET = { background: "none", border: "none", padding: 0, cursor: "pointer" }

// className replaces the default muted look (the footer sets its own colours)
export default function CookieSettingsButton({ label, className }: { label: string; className?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(CONSENT_OPEN_EVENT))}
      className={className ?? "hover:underline"}
      style={className ? RESET : { ...RESET, color: "var(--muted)", fontSize: "0.875rem" }}
    >
      {label}
    </button>
  )
}
