import type { NextConfig } from 'next'

import createNextIntlPlugin from 'next-intl/plugin'

const nextConfig: NextConfig = {
  // El dominio de Vercel muestra lo mismo que estaniolmedo.com: para que Google no vea dos sitios
  // iguales, lo manda al dominio principal (los deploys de preview tienen otro host y no se tocan)
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'estaniolmedo.vercel.app' }],
        destination: 'https://estaniolmedo.com/:path*',
        permanent: true,
      },
    ]
  },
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
