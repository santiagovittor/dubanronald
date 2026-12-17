import { trackLead } from "@/lib/tracking"

const TYPEFORM_FORM_ID = "D4JyowCQ"

type TypeformPopup = { open: () => void }
type TypeformEmbed = {
  createPopup: (
    formId: string,
    options: {
      size: number
      transitiveSearchParams: string[]
      onSubmit: (event: { responseId: string }) => void
    },
  ) => TypeformPopup
}

declare global {
  interface Window {
    tf?: TypeformEmbed
  }
}

let popup: TypeformPopup | null = null

// Opens the popup on demand instead of relying on Typeform's one-time DOM scan,
// which misses buttons that React re-renders after the embed script loads.
// The response ID doubles as the dedup key between Pixel and Conversions API.
export function openTypeform() {
  if (!window.tf) {
    window.location.href = `https://form.typeform.com/to/${TYPEFORM_FORM_ID}`
    return
  }

  popup ??= window.tf.createPopup(TYPEFORM_FORM_ID, {
    size: 60,
    transitiveSearchParams: ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "fbclid"],
    onSubmit: ({ responseId }) => trackLead("typeform", responseId),
  })
  popup.open()
}
