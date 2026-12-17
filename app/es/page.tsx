import HomePage from "@/components/home/HomePage"
import { homeMetadata } from "@/lib/seo"

export const metadata = homeMetadata("es")

export default function HomeEs() {
  return <HomePage locale="es" />
}
