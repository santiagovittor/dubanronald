"use client"

import type { ReactNode } from "react"
import { trackCtaClick } from "@/lib/tracking"

type CtaLinkProps = {
  href: string
  location: string
  className: string
  children: ReactNode
}

export default function CtaLink({ href, location, className, children }: CtaLinkProps) {
  return (
    <a href={href} className={className} onClick={() => trackCtaClick(location)}>
      {children}
    </a>
  )
}
