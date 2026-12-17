"use client"

import { EMAIL } from "@/lib/content"
import { trackContact } from "@/lib/tracking"

export default function EmailLink({ className }: { className?: string }) {
  return (
    <a href={`mailto:${EMAIL}`} className={className} onClick={() => trackContact("email")}>
      {EMAIL}
    </a>
  )
}
