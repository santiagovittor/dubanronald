"use client"

import { useEffect } from "react"
import { trackLead } from "@/lib/tracking"
import { TYPEFORM_SUBMIT_CALLBACK } from "@/lib/typeform"

type TypeformSubmitPayload = { formId: string; responseId: string }

declare global {
  interface Window {
    [TYPEFORM_SUBMIT_CALLBACK]?: (payload: TypeformSubmitPayload) => void
  }
}

// Typeform's embed calls a global function by name on successful submit.
// The response ID doubles as the dedup key between Pixel and Conversions API.
export default function TypeformBridge() {
  useEffect(() => {
    window[TYPEFORM_SUBMIT_CALLBACK] = ({ responseId }) => trackLead("typeform", responseId)
    return () => {
      delete window[TYPEFORM_SUBMIT_CALLBACK]
    }
  }, [])

  return null
}
