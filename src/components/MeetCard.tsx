import { useTranslations } from 'next-intl'
import { MdOpenInNew } from 'react-icons/md'
import * as motion from 'motion/react-client'

import MeetIcon from '@/assets/svgs/MeetIcon'

import { enter, lift } from './motion/tile'

function MeetCard() {
  const t = useTranslations('social')

  return (
    <motion.a
      aria-label={t('meet')}
      className="tile relative flex flex-col items-center justify-center gap-3 rounded-2xl bg-gradient-to-br from-[#00AC47]/80 to-[#00832D]/40 p-4 shadow-2xl shadow-[#00AC47]/30 transition-shadow duration-300 hover:shadow-[#00AC47]/50 max-xl:aspect-square md:p-5"
      href="https://calendly.com/estaniolmedo/45min"
      rel="noopener noreferrer"
      target="_blank"
      {...enter(0.1)}
      {...lift}
    >
      <MdOpenInNew
        aria-hidden
        className="absolute right-2 top-2 size-4 text-white/50 md:right-5 md:top-5 md:size-6"
      />
      <MeetIcon className="size-full max-w-[293px] xl:h-[293px]" />
    </motion.a>
  )
}

export default MeetCard
