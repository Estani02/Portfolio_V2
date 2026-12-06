import type { NextConfig } from 'next'

import createNextIntlPlugin from 'next-intl/plugin'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      // Portadas de Spotify
      { protocol: 'https', hostname: 'i.scdn.co' },
    ],
  },
}

// Por defecto toma la configuración de ./src/i18n/request.ts
const withNextIntl = createNextIntlPlugin()

export default withNextIntl(nextConfig)
