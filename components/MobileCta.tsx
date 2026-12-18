"use client"

import { useEffect, useState } from "react"
import CtaLink from "@/components/home/CtaLink"

// Phones only: a call to action pinned to the bottom once the hero is out of view.
// It hides again over the form and while the cookie banner is open, so they never stack.
export default function MobileCta({ label }: { label: string }) {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const update = () => {
      const pastHero = window.scrollY > window.innerHeight * 0.75
      const form = document.getElementById("contacto")
      const overForm = form ? form.getBoundingClientRect().top < window.innerHeight * 0.9 : false
      const banner = document.querySelector('[aria-labelledby="consent-title"]')
      setShow(pastHero && !overForm && !banner)
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [])

  return (
    <div
      data-show={show}
      className="dr-mobile-cta fixed inset-x-3 z-40 md:hidden"
      style={{ bottom: "calc(env(safe-area-inset-bottom) + 12px)" }}
    >
      <CtaLink
        href="#contacto"
        location="mobile_bar"
        className="flex items-center justify-between gap-3 rounded-full border-2 border-[var(--ink)] bg-[var(--mustard)] py-2 pl-6 pr-2 text-[16px] font-semibold text-[var(--ink)] no-underline shadow-[4px_4px_0_var(--ink)]"
      >
        {label}
        <span
          aria-hidden="true"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--ink)] text-lg text-[var(--mustard)]"
        >
          →
        </span>
      </CtaLink>
    </div>
  )
}
