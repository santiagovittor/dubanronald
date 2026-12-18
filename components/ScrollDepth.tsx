"use client"

import { useEffect } from "react"
import { pushEvent } from "@/lib/tracking"

const THRESHOLDS = [50, 90]

// Pushes scroll_depth once per threshold and page, for "read most of the page" audiences
export default function ScrollDepth() {
  useEffect(() => {
    const sent = new Set<number>()

    const onScroll = () => {
      const doc = document.documentElement
      const scrollable = doc.scrollHeight - window.innerHeight
      if (scrollable <= 0) return
      const percent = (window.scrollY / scrollable) * 100
      for (const t of THRESHOLDS) {
        if (percent >= t && !sent.has(t)) {
          sent.add(t)
          pushEvent({ event: "scroll_depth", scroll_percent: t })
        }
      }
      if (sent.size === THRESHOLDS.length) window.removeEventListener("scroll", onScroll)
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return null
}
