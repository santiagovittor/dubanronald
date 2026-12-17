const PATHS = [
  "M7 3c-2 0-4 2-4 5 0 3 1 5 2 8s2 5 3 5 1-3 2-5c.5-1 1.5-1 2 0 1 2 1 5 2 5s2-2 3-5 2-5 2-8c0-3-2-5-4-5-2 0-3 1-5 1S9 3 7 3z",
  "M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z",
  "M11.5 12.5l8.5-8.5M17 7l3 3M14.5 9.5l2 2M12 16a4 4 0 1 1-8 0 4 4 0 0 1 8 0z",
  "M2 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H2zM22 5h-7a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h8z",
]

// Line icons for the four sectors, in the order they appear in lib/content.ts
export default function SectorIcon({ index }: { index: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="36"
      height="36"
      aria-hidden="true"
      fill="none"
      stroke="var(--ink)"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={PATHS[index % PATHS.length]} />
    </svg>
  )
}
