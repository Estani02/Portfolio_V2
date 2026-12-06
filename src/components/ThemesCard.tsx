import { useTranslations } from 'next-intl'
import * as motion from 'motion/react-client'

import ButtonThemes from './ButtonThemes/ButtonThemes'
import { enter } from './motion/tile'

function ThemesCard() {
  const t = useTranslations('theme')

  return (
    <motion.div
      className="tile relative flex flex-col items-center justify-center gap-3 rounded-2xl bg-gradient-to-tl from-[#cc2b5e]/30 to-[#753a88]/30 p-5 shadow-2xl shadow-[#cc2b5e]/30 max-xl:min-h-36 xl:col-start-1 xl:row-start-1"
      {...enter(0)}
    >
      <ButtonThemes label={t('toggle')} />
    </motion.div>
  )
}

export default ThemesCard
