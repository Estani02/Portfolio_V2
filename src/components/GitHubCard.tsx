import { useTranslations } from 'next-intl'
import { MdOpenInNew } from 'react-icons/md'
import * as motion from 'motion/react-client'

import GitHubIcon from '@/assets/svgs/GitHubIcon'

import { enter, lift } from './motion/tile'

function GitHubCard() {
  const t = useTranslations('social')

  return (
    <motion.a
      aria-label={t('github')}
      className="tile relative flex flex-col items-center justify-center gap-3 rounded-2xl bg-gradient-to-br from-[#1A1E22]/80 to-[#0D1117]/30 p-4 shadow-2xl shadow-white/30 transition-shadow duration-300 hover:shadow-white/50 max-xl:aspect-square md:p-5 xl:col-start-3 xl:row-start-3"
      href="https://github.com/Estani02"
      rel="noopener noreferrer"
      target="_blank"
      {...enter(0.12)}
      {...lift}
    >
      <GitHubIcon className="size-full" />
      <MdOpenInNew
        aria-hidden
        className="absolute right-2 top-2 size-4 text-white/50 md:right-5 md:top-5 md:size-6"
      />
    </motion.a>
  )
}

export default GitHubCard
