import Image from 'next/image'
import { useTranslations } from 'next-intl'
import * as motion from 'motion/react-client'

// Versión blanca del logo (la del footer de globalthink.io), pensada para fondos oscuros
import logo from '@/assets/images/global-think-logo.png'

import { enter } from './motion/tile'

function PositionCard() {
  const t = useTranslations('position')

  return (
    <motion.div
      className="tile relative flex flex-col items-center justify-center gap-3 rounded-2xl bg-gradient-to-tl from-[#2D9CF6]/30 to-[#2D9CF6]/30 p-4 text-center shadow-2xl shadow-[#2D9CF6]/30 max-md:aspect-square md:gap-5 md:p-5 xl:col-start-3 xl:row-start-5"
      {...enter(0.12)}
    >
      <div>
        <p className="text-sm font-bold uppercase md:text-2xl">{t('title')}</p>
        <p className="text-xs text-white/60 md:text-lg">{t('subtitle')}</p>
      </div>
      <Image
        alt="Global Think Technology"
        className="h-auto w-4/5 max-w-[220px]"
        sizes="(min-width: 1280px) 220px, 40vw"
        src={logo}
      />
    </motion.div>
  )
}

export default PositionCard
