import type { Metadata } from "next"
import Phone from "@/components/home/Phone"
import FilmStrip from "@/components/FilmStrip"

export const metadata: Metadata = {
  title: "Página no encontrada | Duban Ronald",
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-[var(--mustard)]">
      <div
        aria-hidden="true"
        className="dr-bubble-b absolute -bottom-[160px] -left-[120px] h-[340px] w-[340px] rounded-full bg-[var(--orange)]"
      />
      <header className="dr-container relative w-full py-6 md:py-7">
        <a href="/" className="dr-display text-[26px] text-[var(--ink)] no-underline md:text-[28px]">
          Duban Ronald
        </a>
      </header>
      <main className="dr-container relative grid w-full flex-1 items-center gap-12 pb-20 pt-4 md:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="mb-6 inline-block bg-[var(--ink)] px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--mustard)] md:text-[13px]">
            Error 404
          </p>
          <h1 className="dr-display m-0 text-[clamp(3rem,7vw,6.25rem)] leading-[var(--leading-tight)]">
            Este número no existe.
          </h1>
          <p className="mt-6 max-w-[520px] text-lg leading-[1.55] md:text-[20px]">
            Puede que el enlace esté mal escrito o que la página ya no esté. Lo que buscas seguramente está en la portada.
          </p>
          <p lang="en" className="mt-4 max-w-[520px] text-base leading-[1.55] text-[var(--ink-line)]">
            This number doesn’t exist. The link may be mistyped, or the page has moved.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a href="/es" className="dr-btn bg-[var(--teal)] px-7 py-[18px] text-[17px] text-[var(--cream)]">
              Volver al inicio
            </a>
            <a
              href="/en"
              lang="en"
              className="dr-btn bg-transparent px-7 py-4 text-[17px] text-[var(--ink)] outline outline-2 -outline-offset-2 outline-[var(--ink)]"
            >
              English site
            </a>
          </div>
        </div>
        <div className="flex justify-center">
          <div className="flex aspect-square w-[min(400px,76vw)] items-center justify-center rounded-full bg-[var(--cream)]">
            <Phone offHook />
          </div>
        </div>
      </main>
      <FilmStrip />
    </div>
  )
}
