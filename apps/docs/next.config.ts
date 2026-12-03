import { fileURLToPath } from "node:url"
import type { NextConfig } from "next"

// The design system lives in ../../packages/ui, so Turbopack must see the monorepo root.
const nextConfig: NextConfig = {
  turbopack: { root: fileURLToPath(new URL("../..", import.meta.url)) },
  experimental: {
    optimizePackageImports: [
      "@phosphor-icons/react",
      "@base-ui/react",
      "react-aria-components",
    ],
  },
}

export default nextConfig
