import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Spanish browsers land on the Spanish home, everyone else on the English one
      {
        source: "/",
        has: [{ type: "header", key: "accept-language", value: "[eE][sS].*" }],
        destination: "/es",
        permanent: false,
      },
      { source: "/", destination: "/en", permanent: false },
      { source: "/real-estate", destination: "/en/real-estate", permanent: true },
      { source: "/es/real-estate", destination: "/es/inmobiliarias", permanent: true },
      { source: "/analytics-tracking", destination: "/en", permanent: true },
      { source: "/es/analytics-tracking", destination: "/es", permanent: true },
    ]
  },
}

export default nextConfig
