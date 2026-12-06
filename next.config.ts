import type { NextConfig } from 'next'

import createNextIntlPlugin from 'next-intl/plugin'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      // Portadas de Spotify
      { protocol: 'https', hostname: 'i.scdn.co' },
      // Íconos del clima
      { protocol: 'https', hostname: 'openweathermap.org' },
      // Escudos y ligas de API-Football
      { protocol: 'https', hostname: 'media.api-sports.io' },
      { protocol: 'https', hostname: 'media-*.api-sports.io' },
      // Imágenes de los proyectos
      { protocol: 'https', hostname: 'firebasestorage.googleapis.com' },
    ],
  },
}

// Por defecto toma la configuración de ./src/i18n/request.ts
const withNextIntl = createNextIntlPlugin()

export default withNextIntl(nextConfig)
