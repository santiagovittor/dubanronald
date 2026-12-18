import { isAllowedOrigin, sendCapiEvent } from "@/lib/capi"
import { sectorFromPath } from "@/lib/sectors"
import { ATTRIBUTION_KEYS } from "@/lib/attribution"

export const runtime = "nodejs"

const LIMITS: Record<string, number> = {
  name: 120,
  whatsapp: 40,
  website: 300,
  business: 300,
  budget: 60,
  locale: 5,
  page: 200,
  eventId: 100,
  eventSourceUrl: 500,
  fbp: 200,
  fbc: 300,
}

function clean(body: Record<string, unknown>, key: string, max = 200) {
  const value = body[key]
  if (typeof value !== "string") return ""
  return value.trim().slice(0, LIMITS[key] ?? max)
}

// Receives the home page form, writes the lead to the Google Sheet through Apps Script,
// and sends the Conversions API Lead when the visitor accepted marketing cookies.
export async function POST(req: Request) {
  if (!isAllowedOrigin(req)) {
    return Response.json({ ok: false }, { status: 403 })
  }

  let body: Record<string, unknown>
  try {
    const parsed: unknown = await req.json()
    if (typeof parsed !== "object" || parsed === null) throw new Error("not an object")
    body = Object.fromEntries(Object.entries(parsed))
  } catch {
    return Response.json({ ok: false }, { status: 400 })
  }

  // Honeypot filled: pretend it worked and drop it
  if (clean(body, "company")) {
    return Response.json({ ok: true })
  }

  const lead = {
    name: clean(body, "name"),
    whatsapp: clean(body, "whatsapp"),
    website: clean(body, "website"),
    business: clean(body, "business"),
    budget: clean(body, "budget"),
    locale: clean(body, "locale").toUpperCase(),
    page: clean(body, "page"),
    ...Object.fromEntries(ATTRIBUTION_KEYS.map((key) => [key, clean(body, key)])),
  }

  const digits = lead.whatsapp.replace(/\D/g, "")
  if (lead.name.length < 2 || digits.length < 9 || digits.length > 15 || !lead.business || !lead.budget) {
    return Response.json({ ok: false }, { status: 422 })
  }

  const webhook = process.env.LEADS_WEBHOOK_URL
  const secret = process.env.LEADS_WEBHOOK_SECRET
  if (!webhook || !secret) {
    return Response.json({ ok: false }, { status: 503 })
  }

  const sheetRes = await fetch(webhook, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ secret, ...lead }),
    redirect: "follow",
  }).catch(() => null)

  const sheetJson: unknown = sheetRes?.ok ? await sheetRes.json().catch(() => null) : null
  const saved =
    typeof sheetJson === "object" && sheetJson !== null && "ok" in sheetJson && sheetJson.ok === true
  if (!saved) {
    return Response.json({ ok: false }, { status: 502 })
  }

  if (body.consentMarketing === true) {
    await sendCapiEvent(req, {
      eventName: "Lead",
      eventId: clean(body, "eventId"),
      eventSourceUrl: clean(body, "eventSourceUrl"),
      fbp: clean(body, "fbp") || undefined,
      fbc: clean(body, "fbc") || undefined,
      phone: lead.whatsapp,
      firstName: lead.name,
      customData: {
        lead_source: "form",
        budget: lead.budget,
        // snake_case to match the browser pixel (GTM: JS - page_sector)
        content_category: sectorFromPath(lead.page).replace(/[A-Z]/g, (c) => `_${c.toLowerCase()}`),
        language: clean(body, "locale"),
      },
    })
  }

  return Response.json({ ok: true })
}
