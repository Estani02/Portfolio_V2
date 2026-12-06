import { useTranslations } from 'next-intl'
import { BsArrowRight } from 'react-icons/bs'

import DeskAnimation from '@/assets/DeskAnimation/DeskAnimation'
import ScrollArrow from '@/assets/scrollArrow/ScrollArrow'
import { Link } from '@/i18n/navigation'

import Reveal from './Reveal/Reveal'
import { Magnetic } from './motion/Magnetic'
import { HeroExit } from './motion/Parallax'

// Las entradas del header son animaciones CSS (no de Motion) para que se vean desde el primer
// render del servidor, sin esperar a que cargue JavaScript.
const rise = (delay: number) => ({ animationDelay: `${delay}s` })

function Header() {
  const t = useTranslations('header')

  return (
    <header className="flex min-h-[calc(100svh-40px)] flex-col justify-center pt-8 md:pt-0 xl:min-h-[calc(100svh-100px)]">
      <HeroExit className="flex flex-col items-center justify-between gap-6 md:flex-row">
        <div className="flex flex-col items-center gap-6 md:items-start">
          <p
            className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-bold backdrop-blur-sm motion-safe:animate-rise md:text-sm"
            style={rise(0.1)}
          >
            <span aria-hidden className="relative flex size-2">
              <span className="absolute inline-flex size-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            {t('current')}
          </p>
          <h1 className="flex flex-col items-center gap-4 text-center text-[2rem] font-bold capitalize md:items-start md:text-left md:text-[2.5rem] lg:text-[5rem]">
            <Reveal content="Estanislao Olmedo" />
            <Reveal content={t('position')} />
          </h1>
          <p
            className="max-w-xl text-balance text-center text-base text-white/80 motion-safe:animate-rise md:text-left md:text-xl"
            style={rise(0.6)}
          >
            {t('tagline')}
          </p>
          <div
            className="flex flex-wrap justify-center gap-3 motion-safe:animate-rise md:justify-start"
            style={rise(0.8)}
          >
            <Magnetic>
              <Link
                className="group flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-black shadow-lg shadow-white/20 transition-shadow hover:shadow-white/40 md:text-base"
                href="/projects"
              >
                {t('cta_projects')}
                <BsArrowRight
                  aria-hidden
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </Magnetic>
            <Magnetic>
              <a
                className="flex items-center rounded-full border border-white/30 bg-white/5 px-5 py-2.5 text-sm font-bold backdrop-blur-sm transition-colors hover:bg-white/15 md:text-base"
                href="mailto:estaniolmedo@gmail.com"
              >
                {t('cta_contact')}
              </a>
            </Magnetic>
          </div>
        </div>
        <DeskAnimation />
      </HeroExit>
      <ScrollArrow label={t('scroll')} />
    </header>
  )
}

export default Header
