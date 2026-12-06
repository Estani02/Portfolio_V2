import { useTranslations } from 'next-intl'
import { MdOpenInNew } from 'react-icons/md'
import * as motion from 'motion/react-client'

import GmailIcon from '@/assets/svgs/GmailIcon'

import { enter, lift } from './motion/tile'

function EmailCard() {
  const t = useTranslations('social')

  return (
    <motion.a
      aria-label={t('email')}
      className="tile relative flex flex-col items-center justify-center gap-3 rounded-2xl bg-gradient-to-br from-[#C62828]/80 to-[#C62828]/30 p-4 shadow-2xl shadow-[#C62828]/30 transition-shadow duration-300 hover:shadow-[#C62828]/50 max-xl:aspect-square md:p-5"
      href="mailto:estaniolmedo@gmail.com"
      title="estaniolmedo@gmail.com"
      {...enter(0.06)}
      {...lift}
    >
      <GmailIcon className="size-full max-w-[293px] xl:h-[293px]" />
      <MdOpenInNew
        aria-hidden
        className="absolute right-2 top-2 size-4 text-white/50 md:right-5 md:top-5 md:size-6"
      />
    </motion.a>
  )
}

export default EmailCard
