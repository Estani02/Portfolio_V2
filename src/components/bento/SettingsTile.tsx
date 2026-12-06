import { useLocale, useTranslations } from 'next-intl'
import { LuSettings2 } from 'react-icons/lu'

import ButtonThemes from '@/components/ButtonThemes/ButtonThemes'
import { Link } from '@/i18n/navigation'
import { routing } from '@/i18n/routing'

import { Tile, TileLabel } from './Tile'

const NAMES = { es: 'Español', en: 'English', pt: 'Português' } as const

/** Tema claro/oscuro e idioma, juntos en una tarjeta chica */
export default function SettingsTile({
  className = '',
  delay = 0,
}: {
  className?: string
  delay?: number
}) {
  const current = useLocale()
  const t = useTranslations('theme')
  const tl = useTranslations('languages')
  const tb = useTranslations('bento')

  return (
    <Tile className={`flex flex-col gap-3 p-4 sm:p-5 ${className}`} delay={delay}>
      <TileLabel icon={LuSettings2}>{tb('settings')}</TileLabel>
      {/* El interruptor está hecho en `em`: el tamaño de letra del contenedor define su tamaño */}
      <div className="flex flex-1 items-center justify-center text-[16px] sm:text-[18px]">
        <ButtonThemes label={t('toggle')} />
      </div>
      <nav
        aria-label={tl('label')}
        className="grid grid-cols-3 gap-1 rounded-full bg-black/25 p-1 text-xs font-bold"
      >
        {routing.locales.map((locale) => (
          <Link
            key={locale}
            aria-current={locale === current ? 'true' : undefined}
            aria-label={NAMES[locale]}
            className={`rounded-full py-1.5 text-center uppercase transition-colors ${
              locale === current
                ? 'bg-white text-black'
                : 'text-white/70 hover:bg-white/10 hover:text-white'
            }`}
            data-track="change_language"
            data-track-language={locale}
            href="/"
            hrefLang={locale}
            lang={locale}
            locale={locale}
            scroll={false}
            title={NAMES[locale]}
          >
            {locale}
          </Link>
        ))}
      </nav>
    </Tile>
  )
}
