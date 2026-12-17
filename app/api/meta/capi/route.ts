export const runtime = "nodejs"

const GRAPH_API_VERSION = "v25.0"
const ALLOWED_EVENTS = new Set(["Lead", "Contact"])
const ALLOWED_HOSTS = new Set(["dubanronald.com", "www.dubanronald.com", "localhost"])

type CapiRequestBody = {
  event_name: string
  event_id?: string
  event_source_url?: string
  fbp?: string
  fbc?: string
  custom_data?: Record<string, string>
}

function getClientIp(req: Request) {
  const xff = req.headers.get("x-forwarded-for")
  if (!xff) return undefined
  return xff.split(",")[0]?.trim()
}

function isAllowedOrigin(req: Request) {
  const origin = req.headers.get("origin") ?? req.headers.get("referer")
  if (!origin) return false
  try {
    const host = new URL(origin).hostname
    return ALLOWED_HOSTS.has(host) || host.endsWith(".vercel.app")
  } catch {
    return false
  }
}

function isCapiRequestBody(value: unknown): value is CapiRequestBody {
  return (
    typeof value === "object" &&
    value !== null &&
    "event_name" in value &&
    typeof value.event_name === "string"
  )
}

async function readJsonBody(req: Request): Promise<unknown> {
  // sendBeacon can arrive with odd content-types; parse the raw text
  const text = await req.text().catch(() => "")
  if (!text) return null
  try {
    return JSON.parse(text)
  } catch {
    return null
  }
}

export async function POST(req: Request) {
  const pixelId = process.env.META_PIXEL_ID ?? process.env.NEXT_PUBLIC_META_PIXEL_ID
  const token = process.env.META_CAPI_ACCESS_TOKEN
  const testEventCode = process.env.META_TEST_EVENT_CODE

  if (!pixelId || !token) {
    return Response.json({ ok: false, error: "CAPI not configured" }, { status: 500 })
  }

  if (!isAllowedOrigin(req)) {
    return Response.json({ ok: false, error: "Forbidden" }, { status: 403 })
  }

  const body = await readJsonBody(req)
  if (!isCapiRequestBody(body) || !ALLOWED_EVENTS.has(body.event_name)) {
    return Response.json({ ok: false, error: "Invalid event" }, { status: 400 })
  }

  const payload = {
    data: [
      {
        event_name: body.event_name,
        event_time: Math.floor(Date.now() / 1000),
        action_source: "website",
        event_source_url: body.event_source_url || "https://dubanronald.com",
        event_id: body.event_id,
        user_data: {
          client_user_agent: req.headers.get("user-agent") || "",
          client_ip_address: getClientIp(req),
          fbp: body.fbp,
          fbc: body.fbc,
        },
        custom_data: body.custom_data ?? {},
      },
    ],
    ...(testEventCode ? { test_event_code: testEventCode } : {}),
    access_token: token,
  }

  const res = await fetch(`https://graph.facebook.com/${GRAPH_API_VERSION}/${pixelId}/events`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  })

  return Response.json({ ok: res.ok }, { status: res.ok ? 200 : 502 })
}
