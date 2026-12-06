import { useLocale, useTranslations } from 'next-intl'
import * as motion from 'motion/react-client'

import { Link } from '@/i18n/navigation'
import { routing } from '@/i18n/routing'

import { enter } from './motion/tile'

const LABELS = { es: 'Español', en: 'English', pt: 'Português' } as const

function LanguageCard() {
  const current = useLocale()
  const t = useTranslations('languages')

  return (
    <motion.nav
      aria-label={t('label')}
      className="tile relative flex flex-col items-center justify-center gap-3 rounded-2xl bg-gradient-to-tl from-[#cc2b5e]/30 to-[#753a88]/30 p-2 font-bold shadow-2xl shadow-[#cc2b5e]/30 md:text-2xl xl:col-start-4 xl:row-start-1 xl:p-5 xl:text-4xl"
      {...enter(0.18)}
    >
      <div className="flex w-full flex-col items-center gap-2 xl:gap-5">
        {routing.locales.map((locale) => (
          <Link
            key={locale}
            aria-current={locale === current ? 'true' : undefined}
            className={`${
              locale === current ? 'scale-105 bg-white/20' : ''
            } w-fit rounded-full px-3 py-1 text-center transition duration-300 hover:scale-105 hover:bg-white/20 md:px-8 xl:w-full xl:py-2`}
            href="/"
            hrefLang={locale}
            lang={locale}
            locale={locale}
            scroll={false}
          >
            {LABELS[locale]}
          </Link>
        ))}
      </div>
    </motion.nav>
  )
}

export default LanguageCard
