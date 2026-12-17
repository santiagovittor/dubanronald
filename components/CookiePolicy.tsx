import CookieSettingsButton from "@/components/CookieSettingsButton"

type CookiePolicyProps = { locale: "en" | "es" }

type CookieRow = { name: string; provider: string; purpose: string; duration: string }

const content = {
  en: {
    title: "Cookie policy",
    intro:
      "This site only loads analytics and marketing tools after you accept them in the cookie banner. You can change or withdraw your choice at any time.",
    headers: ["Cookie", "Provider", "Purpose", "Duration"],
    groups: [
      {
        heading: "Necessary",
        note: "Always active. Stores your cookie choice in your browser's local storage.",
        rows: [{ name: "dr_consent_v1", provider: "Duban Ronald", purpose: "Remembers your cookie choice", duration: "Until you clear it" }],
      },
      {
        heading: "Analytics",
        note: "Loaded only if you accept analytics.",
        rows: [
          { name: "_ga, _ga_*", provider: "Google Analytics", purpose: "Distinguishes visitors and sessions", duration: "Up to 2 years" },
          { name: "_clck, _clsk, CLID, MUID", provider: "Microsoft Clarity", purpose: "Session recordings and heatmaps", duration: "1 day to 1 year" },
        ],
      },
      {
        heading: "Marketing",
        note: "Loaded only if you accept marketing.",
        rows: [{ name: "_fbp, _fbc", provider: "Meta", purpose: "Measures visits and inquiries from Meta ads", duration: "90 days" }],
      },
    ],
    typeform:
      "The inquiry form is provided by Typeform and opens only when you click it. Typeform may set its own cookies, covered by its own policy.",
    settings: "Change cookie settings",
  },
  es: {
    title: "Política de cookies",
    intro:
      "Este sitio solo carga herramientas de analítica y marketing después de que las aceptes en el banner de cookies. Puedes cambiar o retirar tu elección cuando quieras.",
    headers: ["Cookie", "Proveedor", "Finalidad", "Duración"],
    groups: [
      {
        heading: "Necesarias",
        note: "Siempre activas. Guardan tu elección de cookies en el almacenamiento local del navegador.",
        rows: [{ name: "dr_consent_v1", provider: "Duban Ronald", purpose: "Recuerda tu elección de cookies", duration: "Hasta que la borres" }],
      },
      {
        heading: "Analítica",
        note: "Solo se cargan si aceptas la analítica.",
        rows: [
          { name: "_ga, _ga_*", provider: "Google Analytics", purpose: "Distingue visitantes y sesiones", duration: "Hasta 2 años" },
          { name: "_clck, _clsk, CLID, MUID", provider: "Microsoft Clarity", purpose: "Grabaciones de sesión y mapas de calor", duration: "De 1 día a 1 año" },
        ],
      },
      {
        heading: "Marketing",
        note: "Solo se cargan si aceptas el marketing.",
        rows: [{ name: "_fbp, _fbc", provider: "Meta", purpose: "Mide visitas y consultas que vienen de anuncios de Meta", duration: "90 días" }],
      },
    ],
    typeform:
      "El formulario de contacto lo provee Typeform y solo se abre cuando haces clic. Typeform puede usar sus propias cookies, reguladas por su propia política.",
    settings: "Cambiar configuración de cookies",
  },
}

function CookieTable({ headers, rows }: { headers: string[]; rows: CookieRow[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm" style={{ borderCollapse: "collapse" }}>
        <thead>
          <tr>
            {headers.map((h) => (
              <th key={h} style={{ padding: "0.5rem 0.75rem 0.5rem 0", borderBottom: "1px solid var(--border)", fontWeight: 600 }}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.name}>
              {[r.name, r.provider, r.purpose, r.duration].map((cell) => (
                <td key={cell} style={{ padding: "0.5rem 0.75rem 0.5rem 0", borderBottom: "1px solid var(--border)", color: "var(--muted)" }}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function CookiePolicy({ locale }: CookiePolicyProps) {
  const t = content[locale]

  return (
    <main className="mx-auto max-w-3xl px-6" style={{ paddingTop: "8rem", paddingBottom: "6rem", color: "var(--text)" }}>
      <h1 style={{ fontSize: "var(--text-display)", fontWeight: 700, lineHeight: "var(--leading-tight)" }}>{t.title}</h1>
      <p style={{ color: "var(--muted)", marginTop: "1.5rem", lineHeight: "var(--leading-body)" }}>{t.intro}</p>

      {t.groups.map((g) => (
        <section key={g.heading} style={{ marginTop: "2.5rem" }}>
          <h2 style={{ fontSize: "1.25rem", fontWeight: 600 }}>{g.heading}</h2>
          <p style={{ color: "var(--muted)", fontSize: "0.875rem", margin: "0.5rem 0 1rem" }}>{g.note}</p>
          <CookieTable headers={t.headers} rows={g.rows} />
        </section>
      ))}

      <p style={{ color: "var(--muted)", marginTop: "2.5rem", lineHeight: "var(--leading-body)" }}>{t.typeform}</p>
      <div style={{ marginTop: "2rem" }}>
        <CookieSettingsButton label={t.settings} />
      </div>
    </main>
  )
}
