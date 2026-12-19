const createNextIntlPlugin = require("next-intl/plugin")

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts")

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Reines HTML nach `out/`: läuft auf jedem Webspace, kein Server nötig
  output: "export",
  trailingSlash: true,
  reactStrictMode: true,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      // SVGs aus src/components/icons werden zu React-Komponenten
      "*.svg": { loaders: ["@svgr/webpack"], as: "*.js" },
    },
  },
}

module.exports = withNextIntl(nextConfig)
