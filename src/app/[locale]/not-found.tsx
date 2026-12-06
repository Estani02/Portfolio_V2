import { useTranslations } from 'next-intl'

import { Link } from '@/i18n/navigation'

export default function NotFound() {
  const t = useTranslations('not_found')

  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-6 p-6 text-center">
      <p className="text-7xl font-bold md:text-9xl">404</p>
      <h1 className="text-2xl font-bold md:text-4xl">{t('title')}</h1>
      <Link
        className="rounded-full bg-white/20 px-6 py-2 font-bold transition hover:scale-105 hover:bg-white/30"
        href="/"
      >
        {t('back')}
      </Link>
    </main>
  )
}
