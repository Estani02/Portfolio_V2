import Image from 'next/image'
import { useTranslations } from 'next-intl'

import mario from '@/assets/images/mario.gif'
import { Link } from '@/i18n/navigation'

/** 404 con el escritorio en pixel art: "capaz la página todavía la estoy programando" */
export default function NotFound() {
  const t = useTranslations('not_found')

  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-6 p-6 text-center">
      <div className="relative w-full max-w-xl overflow-hidden rounded-3xl shadow-2xl shadow-black/50 ring-1 ring-white/10 motion-safe:animate-rise">
        {/* `unoptimized`: el optimizador de imágenes de Next convertiría el gif en una imagen quieta */}
        <Image
          priority
          unoptimized
          alt={t('illustration_alt')}
          className="h-auto w-full [image-rendering:pixelated]"
          src={mario}
        />
        <span className="absolute left-4 top-4 rounded-full bg-black/60 px-3 py-1 text-sm font-bold backdrop-blur-sm">
          404
        </span>
      </div>

      <div>
        <h1 className="text-2xl font-bold md:text-4xl">{t('title')}</h1>
        <p className="mt-2 text-white/60 md:text-lg">{t('detail')}</p>
      </div>

      <Link
        className="rounded-full bg-white/20 px-6 py-2 font-bold transition hover:scale-105 hover:bg-white/30"
        href="/"
      >
        {t('back')}
      </Link>
    </main>
  )
}
