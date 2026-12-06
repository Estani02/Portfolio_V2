import { useTranslations } from 'next-intl'

import DeskAnimation from '@/assets/DeskAnimation/DeskAnimation'
import ScrollArrow from '@/assets/scrollArrow/ScrollArrow'

import Reveal from './Reveal/Reveal'

function Header() {
  const t = useTranslations('header')

  return (
    <header className="flex min-h-[calc(100svh-40px)] flex-col justify-center pt-8 font-bold md:pt-0 xl:min-h-[calc(100svh-100px)]">
      <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
        <h1 className="flex flex-col items-center gap-4 text-center text-[2rem] capitalize md:items-start md:text-left md:text-[2.5rem] lg:text-[5rem]">
          <Reveal content="Estanislao Olmedo" />
          <Reveal content={t('position')} />
        </h1>
        <DeskAnimation />
      </div>
      <ScrollArrow label={t('scroll')} />
    </header>
  )
}

export default Header
