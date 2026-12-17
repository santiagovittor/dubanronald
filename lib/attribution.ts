const STORAGE_KEY = "dr_attribution_v1"

export const ATTRIBUTION_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "gclid",
  "fbclid",
] as const

export type Attribution = Partial<Record<(typeof ATTRIBUTION_KEYS)[number], string>>

// First touch of the session wins, so a lead that browses around keeps the ad that brought it.
export function captureAttribution() {
  try {
    if (window.sessionStorage.getItem(STORAGE_KEY)) return
    const params = new URLSearchParams(window.location.search)
    const found: Attribution = {}
    for (const key of ATTRIBUTION_KEYS) {
      const value = params.get(key)
      if (value) found[key] = value.slice(0, 200)
    }
    if (Object.keys(found).length > 0) {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(found))
    }
  } catch {
    // Storage can be unavailable; the lead still goes through without attribution.
  }
}

export function readAttribution(): Attribution {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY)
    if (!raw) return {}
    const parsed: unknown = JSON.parse(raw)
    if (typeof parsed !== "object" || parsed === null) return {}
    const result: Attribution = {}
    for (const key of ATTRIBUTION_KEYS) {
      const value: unknown = Reflect.get(parsed, key)
      if (typeof value === "string") result[key] = value
    }
    return result
  } catch {
    return {}
  }
}
