import '../globals.css'

import type { Metadata, Viewport } from 'next'

import { notFound } from 'next/navigation'
import { Roboto } from 'next/font/google'
import { hasLocale, NextIntlClientProvider } from 'next-intl'
import { getTranslations, setRequestLocale } from 'next-intl/server'

import { Analytics } from '@/components/Analytics'
import Background from '@/components/background/Background'
import { ScrollProgress } from '@/components/motion/ScrollProgress'
import { routing } from '@/i18n/routing'

import Providers from '../providers'

const font = Roboto({ weight: ['400', '700'], subsets: ['latin'], display: 'swap' })

const SITE_URL = 'https://estaniolmedo.vercel.app'
const OG_IMAGE =
  'https://user-images.githubusercontent.com/74038190/212259468-9e0679b0-d909-41f0-9ed2-80ca3d51ce90.png'

type Props = {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export async function generateMetadata({ params }: Omit<Props, 'children'>): Promise<Metadata> {
  const { locale } = await params

  if (!hasLocale(routing.locales, locale)) return {}

  const t = await getTranslations({ locale, namespace: 'metadata' })
  const path = locale === routing.defaultLocale ? '/' : `/${locale}`

  return {
    metadataBase: new URL(SITE_URL),
    title: t('title'),
    description: t('description'),
    authors: [{ name: 'Estanislao Olmedo', url: SITE_URL }],
    robots: { index: true, follow: true },
    alternates: {
      canonical: path,
      languages: { es: '/', en: '/en', pt: '/pt', 'x-default': '/' },
    },
    openGraph: {
      title: t('title'),
      description: t('description'),
      url: path,
      siteName: 'Estanislao Olmedo',
      locale,
      type: 'website',
      images: [{ url: OG_IMAGE }],
    },
    twitter: {
      card: 'summary_large_image',
      title: t('title'),
      description: t('description'),
      images: [OG_IMAGE],
    },
  }
}

export const viewport: Viewport = {
  themeColor: '#000000',
  colorScheme: 'dark light',
}

export default async function RootLayout({ children, params }: Props) {
  const { locale } = await params

  if (!hasLocale(routing.locales, locale)) notFound()

  setRequestLocale(locale)

  // Solo se mide el sitio publicado: ni `next dev` ni los deploys de preview de Vercel
  const isProduction = process.env.VERCEL_ENV
    ? process.env.VERCEL_ENV === 'production'
    : process.env.NODE_ENV === 'production'
  const gaId = isProduction ? process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID : undefined

  return (
    // suppressHydrationWarning: next-themes agrega la clase del tema al <html> antes de hidratar
    <html suppressHydrationWarning lang={locale}>
      <body className={`${font.className} bg-[#4e54c8] text-white antialiased dark:bg-black`}>
        {/* Sin JavaScript las tarjetas se quedarían invisibles esperando su animación de entrada */}
        <noscript>
          <style>{'.tile,[data-reveal]{opacity:1!important;transform:none!important}'}</style>
        </noscript>
        <NextIntlClientProvider>
          <Providers>
            <Background />
            <ScrollProgress />
            {children}
          </Providers>
          <Analytics gaId={gaId} />
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
