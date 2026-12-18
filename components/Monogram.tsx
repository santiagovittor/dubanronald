type MonogramProps = {
  tone?: "ink" | "mustard"
  size?: "sm" | "md"
}

const TONE = {
  ink: "bg-[var(--ink)] text-[var(--mustard)] shadow-[inset_0_0_0_3px_var(--ink),inset_0_0_0_4.5px_var(--mustard)]",
  mustard: "bg-[var(--mustard)] text-[var(--ink)] shadow-[inset_0_0_0_3px_var(--mustard),inset_0_0_0_4.5px_var(--ink)]",
}

const SIZE = {
  sm: "h-10 w-10 text-[15px]",
  md: "h-14 w-14 text-[21px]",
}

// "DR" seal used next to the wordmark, in the footer and beside the form note
export default function Monogram({ tone = "ink", size = "sm" }: MonogramProps) {
  return (
    <span
      aria-hidden="true"
      className={`dr-display inline-flex shrink-0 items-center justify-center rounded-full leading-none ${TONE[tone]} ${SIZE[size]}`}
    >
      DR
    </span>
  )
}
