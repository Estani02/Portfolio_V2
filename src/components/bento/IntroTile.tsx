import { useTranslations } from 'next-intl'
import { BsArrowRight } from 'react-icons/bs'

import DeskAnimation from '@/assets/DeskAnimation/DeskAnimation'
import Reveal from '@/components/Reveal/Reveal'
import { Magnetic } from '@/components/motion/Magnetic'
import { Link } from '@/i18n/navigation'
import { EMAIL } from '@/lib/site'

import { Tile } from './Tile'

/** La tarjeta más grande: presentación, rol actual y las dos acciones principales */
export default function IntroTile({ className = '' }: { className?: string }) {
  const t = useTranslations('header')

  return (
    <Tile eager className={`flex flex-col justify-between gap-8 p-6 sm:p-8 ${className}`}>
      {/* Brillos de color detrás del texto */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 -top-24 -z-10 size-80 rounded-full bg-[#7f00ff]/30 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 right-0 -z-10 size-80 rounded-full bg-[#00ffff]/10 blur-3xl"
      />

      <p className="flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-bold sm:text-sm">
        <span aria-hidden className="relative flex size-2">
          <span className="absolute inline-flex size-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping" />
          <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
        </span>
        {t('current')}
      </p>

      <div className="flex flex-col gap-3">
        <h1 className="text-[2.5rem] font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-5xl xl:text-6xl">
          <Reveal content="Estanislao Olmedo" />
        </h1>
        <p className="text-lg font-bold text-white/80 sm:text-2xl">{t('position')}</p>
        <p className="max-w-sm text-balance text-sm text-white/70 sm:text-base">{t('tagline')}</p>
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap gap-3">
          <Magnetic>
            <Link
              className="group flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-black shadow-lg shadow-white/20 transition-shadow hover:shadow-white/40"
              data-track="cta_click"
              data-track-target="projects"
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
              className="flex items-center rounded-full border border-white/30 bg-white/5 px-5 py-2.5 text-sm font-bold transition-colors hover:bg-white/15"
              data-track="contact_click"
              data-track-location="intro"
              data-track-method="email"
              href={`mailto:${EMAIL}`}
            >
              {t('cta_contact')}
            </a>
          </Magnetic>
        </div>
        {/* La página de servicios: para el que busca un sistema y no un perfil para contratar */}
        <Link
          className="group flex w-fit items-center gap-1.5 text-sm font-bold text-white/70 underline-offset-4 transition-colors hover:text-white hover:underline"
          data-track="cta_click"
          data-track-target="services"
          href="/servicios"
        >
          {t('cta_services')}
          <BsArrowRight
            aria-hidden
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>
      </div>

      {/* El escritorio animado del portfolio original, como detalle en la esquina */}
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-3 right-2 hidden opacity-90 sm:block [&_svg]:!size-36 xl:[&_svg]:!size-48"
      >
        <DeskAnimation />
      </div>
    </Tile>
  )
}
