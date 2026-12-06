import Image from 'next/image'
import { useTranslations } from 'next-intl'

import logo from '@/assets/images/Logo_Roots.png'

function PositionCard() {
  const t = useTranslations('position')

  return (
    <div className="relative flex flex-col items-center justify-center gap-3 rounded-2xl bg-gradient-to-tl from-[#2D9CF6]/30 to-[#2D9CF6]/30 p-4 shadow-2xl shadow-[#2D9CF6]/30 max-xl:aspect-square md:p-5 xl:col-start-3 xl:row-start-5">
      <div className="text-center">
        <p className="text-sm font-bold capitalize md:text-2xl">{t('title')}</p>
        <p className="text-xs text-white/50 md:text-lg">{t('subtitle')}</p>
      </div>
      <Image
        alt="Tecnologías Informáticas Roots"
        className="h-auto w-full max-w-[280px]"
        sizes="(min-width: 1280px) 280px, 40vw"
        src={logo}
      />
    </div>
  )
}

export default PositionCard
