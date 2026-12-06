import { useTranslations } from 'next-intl'
import { MdOpenInNew } from 'react-icons/md'
import * as motion from 'motion/react-client'

import LinkedinIcon from '@/assets/svgs/LinkedinIcon'

import { enter, lift } from './motion/tile'

function LinkedinCard() {
  const t = useTranslations('social')

  return (
    <motion.a
      aria-label={t('linkedin')}
      className="tile relative flex flex-col items-center justify-center gap-3 rounded-2xl bg-gradient-to-br from-[#0288D1]/80 to-[#0288D1]/40 p-4 shadow-2xl shadow-[#0288D1]/30 transition-shadow duration-300 hover:shadow-[#0288D1]/50 max-xl:aspect-square md:p-5 xl:col-start-1 xl:row-start-3"
      href="https://www.linkedin.com/in/estanislao-olmedo-208510247/"
      rel="noopener noreferrer"
      target="_blank"
      {...enter(0)}
      {...lift}
    >
      <LinkedinIcon className="size-full" />
      <MdOpenInNew
        aria-hidden
        className="absolute right-2 top-2 size-4 text-white/50 md:right-5 md:top-5 md:size-6"
      />
    </motion.a>
  )
}

export default LinkedinCard
