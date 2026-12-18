import type { ReactNode } from "react"

type NoteChipProps = {
  icon: "play" | "dr"
  tone: "light" | "dark"
  children: ReactNode
}

const TONE = {
  light: { chip: "border-[var(--ink)] text-[var(--ink)]", badge: "bg-[var(--ink)] text-[var(--mustard)]" },
  dark: { chip: "border-[var(--cream-muted)] text-[var(--cream)]", badge: "bg-[var(--mustard)] text-[var(--ink)]" },
}

// Short reassurance lines (next to a button, under a form) set as a dashed ticket with a badge
export default function NoteChip({ icon, tone, children }: NoteChipProps) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 rounded-full border-[1.5px] border-dashed py-1.5 pl-1.5 pr-4 text-[14px] font-medium leading-snug ${TONE[tone].chip}`}
    >
      <span
        aria-hidden="true"
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${TONE[tone].badge}`}
      >
        {icon === "play" ? (
          <svg viewBox="0 0 16 16" width="12" height="12" fill="currentColor">
            <path d="M4 2.5v11l9.5-5.5z" />
          </svg>
        ) : (
          <span className="dr-display text-[12px] leading-none">DR</span>
        )}
      </span>
      {children}
    </span>
  )
}
