import { hasMarketingConsent } from "@/lib/consent"

type TrackingEvent = { event: string } & Record<string, string | number | boolean | undefined>
type CapiEventName = "Lead" | "Contact"

export function pushEvent(payload: TrackingEvent) {
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push(payload)
}

export function makeEventId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID()
  }
  return `${Date.now()}_${Math.random().toString(16).slice(2)}`
}

export function getCookie(name: string): string | undefined {
  const match = document.cookie.match(new RegExp(`(^| )${name}=([^;]+)`))
  return match ? decodeURIComponent(match[2]) : undefined
}

// Server-side copy of the browser event, deduplicated in Meta by event_id.
// Only sent when the visitor accepted marketing cookies.
function sendCapi(eventName: CapiEventName, eventId: string, method: string) {
  if (!hasMarketingConsent()) return

  const body = JSON.stringify({
    event_name: eventName,
    event_id: eventId,
    event_source_url: window.location.href,
    fbp: getCookie("_fbp"),
    fbc: getCookie("_fbc"),
    custom_data: { method },
  })

  if (navigator.sendBeacon) {
    navigator.sendBeacon("/api/meta/capi", new Blob([body], { type: "application/json" }))
    return
  }

  fetch("/api/meta/capi", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
    keepalive: true,
  }).catch(() => undefined)
}

export function trackCtaClick(location: string) {
  pushEvent({ event: "cta_click", cta_location: location })
}

// The browser half of a lead. The server sends the Conversions API half with the same event_id.
// lead_budget is the range picked in the form (no personal data goes to the dataLayer).
export function trackLead(method: string, eventId: string, budget: string) {
  pushEvent({ event: "generate_lead", lead_method: method, event_id: eventId, lead_budget: budget })
}

// First interaction with the lead form: the audience of people who started but didn't send it
export function trackFormStart() {
  pushEvent({ event: "lead_form_start" })
}

export function trackContact(method: "email" | "whatsapp") {
  const eventId = makeEventId()
  pushEvent({ event: "contact_click", contact_method: method, event_id: eventId })
  sendCapi("Contact", eventId, method)
}
