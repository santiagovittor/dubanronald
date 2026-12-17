// Rotary phone drawn in SVG. The handset rings on a CSS loop (globals.css) and faster on hover.
// offHook leaves it still, with the handset lying next to the phone (404 page).
export default function Phone({ offHook = false }: { offHook?: boolean }) {
  return (
    <svg
      viewBox="-20 0 280 220"
      aria-hidden="true"
      className="block h-auto w-[230px] overflow-visible md:w-[330px]"
    >
      {offHook ? null : (
        <g className="dr-waves" fill="none" stroke="var(--ink)" strokeWidth="4" strokeLinecap="round">
        <path d="M14 30 q-14 22 0 44" />
        <path d="M-2 22 q-20 30 0 60" />
        <path d="M226 30 q14 22 0 44" />
        <path d="M242 22 q20 30 0 60" />
        </g>
      )}
      <g className={offHook ? undefined : "dr-phone-body"}>
        <rect x="104" y="72" width="32" height="24" fill="var(--ink)" />
        <path d="M58 96 L182 96 L208 180 L32 180 Z" fill="var(--teal)" />
        <circle cx="120" cy="136" r="34" fill="var(--mustard)" stroke="var(--ink)" strokeWidth="3" />
        <g fill="var(--ink)">
        <circle cx="133.5" cy="119.9" r="4.2" />
        <circle cx="139.5" cy="128.1" r="4.2" />
        <circle cx="140.9" cy="138.2" r="4.2" />
        <circle cx="137.4" cy="147.7" r="4.2" />
        <circle cx="129.9" cy="154.5" r="4.2" />
        <circle cx="120.0" cy="157.0" r="4.2" />
        <circle cx="110.1" cy="154.5" r="4.2" />
        <circle cx="102.6" cy="147.7" r="4.2" />
        <circle cx="99.1" cy="138.2" r="4.2" />
        <circle cx="100.5" cy="128.1" r="4.2" />
        </g>
        <circle cx="120" cy="136" r="10" fill="var(--ink)" />
        <path
          d="M208 168 c14 0 14 10 6 14 c-8 4 -8 14 6 14 c14 0 14 10 6 14"
          fill="none"
          stroke="var(--ink)"
          strokeWidth="3"
        />
      </g>
      <g className={offHook ? undefined : "dr-handset"} transform={offHook ? "translate(-150 140) rotate(-18 120 60)" : undefined}>
        <path d="M34 68 C34 30 206 30 206 68 L192 84 C178 66 62 66 48 84 Z" fill="var(--ink)" />
      </g>
    </svg>
  )
}
