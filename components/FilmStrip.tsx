type FilmStripProps = { variant?: "default" | "reverse" | "thin" }

const VARIANT_CLASS = {
  default: "",
  reverse: " dr-strip--reverse",
  thin: " dr-strip--thin",
}

// The colour strip from the original site, scrolling slowly (globals.css)
export default function FilmStrip({ variant = "default" }: FilmStripProps) {
  return <div className={`dr-strip${VARIANT_CLASS[variant]}`} aria-hidden="true" />
}
