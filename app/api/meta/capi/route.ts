import { isAllowedOrigin, sendCapiEvent } from "@/lib/capi"

export const runtime = "nodejs"

function readString(body: Record<string, unknown>, key: string) {
  const value = body[key]
  return typeof value === "string" ? value.slice(0, 500) : undefined
}

// Browser-side Contact clicks (email, WhatsApp). Leads go through /api/lead.
export async function POST(req: Request) {
  if (!isAllowedOrigin(req)) {
    return Response.json({ ok: false }, { status: 403 })
  }

  const text = await req.text().catch(() => "")
  let body: Record<string, unknown> = {}
  try {
    const parsed: unknown = JSON.parse(text)
    if (typeof parsed === "object" && parsed !== null) body = Object.fromEntries(Object.entries(parsed))
  } catch {
    return Response.json({ ok: false }, { status: 400 })
  }

  if (body.event_name !== "Contact") {
    return Response.json({ ok: false }, { status: 400 })
  }

  const method = readString(body, "method") ?? readString(
    typeof body.custom_data === "object" && body.custom_data !== null
      ? Object.fromEntries(Object.entries(body.custom_data))
      : {},
    "method",
  )

  const ok = await sendCapiEvent(req, {
    eventName: "Contact",
    eventId: readString(body, "event_id"),
    eventSourceUrl: readString(body, "event_source_url"),
    fbp: readString(body, "fbp"),
    fbc: readString(body, "fbc"),
    customData: method ? { method } : undefined,
  })

  return Response.json({ ok }, { status: ok ? 200 : 502 })
}
