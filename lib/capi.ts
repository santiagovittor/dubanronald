import { createHash } from "node:crypto"

const GRAPH_API_VERSION = "v25.0"
const ALLOWED_HOSTS = new Set(["dubanronald.com", "www.dubanronald.com", "localhost"])

type CapiEvent = {
  eventName: "Lead" | "Contact"
  eventId?: string
  eventSourceUrl?: string
  fbp?: string
  fbc?: string
  phone?: string
  firstName?: string
  customData?: Record<string, string>
}

function sha256(value: string) {
  return createHash("sha256").update(value).digest("hex")
}

// Meta wants phones as digits with country code and no leading zeros or plus sign
export function normalizePhone(raw: string) {
  const digits = raw.replace(/\D/g, "").replace(/^00/, "")
  return digits.length === 9 ? `34${digits}` : digits
}

export function getClientIp(req: Request) {
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
}

export function isAllowedOrigin(req: Request) {
  const origin = req.headers.get("origin") ?? req.headers.get("referer")
  if (!origin) return false
  try {
    const host = new URL(origin).hostname
    return ALLOWED_HOSTS.has(host) || host.endsWith(".vercel.app")
  } catch {
    return false
  }
}

export async function sendCapiEvent(req: Request, event: CapiEvent) {
  const pixelId = process.env.META_PIXEL_ID ?? process.env.NEXT_PUBLIC_META_PIXEL_ID
  const token = process.env.META_CAPI_ACCESS_TOKEN
  if (!pixelId || !token) return false

  const firstName = event.firstName?.trim().split(/\s+/)[0]?.toLowerCase()

  const payload = {
    data: [
      {
        event_name: event.eventName,
        event_time: Math.floor(Date.now() / 1000),
        action_source: "website",
        event_source_url: event.eventSourceUrl || "https://dubanronald.com",
        event_id: event.eventId,
        user_data: {
          client_user_agent: req.headers.get("user-agent") || "",
          client_ip_address: getClientIp(req),
          fbp: event.fbp,
          fbc: event.fbc,
          ph: event.phone ? [sha256(normalizePhone(event.phone))] : undefined,
          external_id: event.phone ? [sha256(`dr_${normalizePhone(event.phone)}`)] : undefined,
          fn: firstName ? [sha256(firstName)] : undefined,
        },
        custom_data: event.customData ?? {},
      },
    ],
    ...(process.env.META_TEST_EVENT_CODE ? { test_event_code: process.env.META_TEST_EVENT_CODE } : {}),
    access_token: token,
  }

  const res = await fetch(`https://graph.facebook.com/${GRAPH_API_VERSION}/${pixelId}/events`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  }).catch(() => null)

  return Boolean(res?.ok)
}
