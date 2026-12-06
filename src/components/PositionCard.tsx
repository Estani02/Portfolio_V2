import { useTranslations } from 'next-intl'

const COMPANY = 'Global Think Technology'

function PositionCard() {
  const t = useTranslations('position')

  return (
    <div className="relative flex flex-col items-center justify-center gap-2 rounded-2xl bg-gradient-to-tl from-[#2D9CF6]/30 to-[#2D9CF6]/30 p-4 text-center shadow-2xl shadow-[#2D9CF6]/30 max-xl:aspect-square md:gap-4 md:p-5 xl:col-start-3 xl:row-start-5">
      <p className="text-xs font-bold uppercase tracking-wider text-white/60 md:text-base">
        {t('title')}
      </p>
      <p className="text-xl font-bold leading-tight md:text-3xl xl:text-4xl">{COMPANY}</p>
      <p className="text-xs text-white/60 md:text-lg">{t('subtitle')}</p>
    </div>
  )
}

export default PositionCard
