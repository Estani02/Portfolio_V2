import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { LuBriefcase } from 'react-icons/lu'

// Versión blanca del logo (la del footer de globalthink.io), pensada para fondos oscuros
import logo from '@/assets/images/global-think-logo.png'
import { CountUp } from '@/components/motion/CountUp'

import { Tile, TileLabel } from './Tile'

// Año de la primera experiencia profesional
const CAREER_START_YEAR = 2023

/** Años de experiencia (se calculan solos) y dónde trabajo hoy */
export default function ExperienceTile({
  className = '',
  delay = 0,
}: {
  className?: string
  delay?: number
}) {
  const t = useTranslations('bento')
  // Se calcula en cada regeneración de la página (ISR), así que el número sube solo cada año
  const years = Math.max(1, new Date().getFullYear() - CAREER_START_YEAR)

  return (
    <Tile
      eager
      className={`flex flex-col justify-between gap-2 p-4 sm:p-5 ${className}`}
      delay={delay}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-16 -left-10 -z-10 size-48 rounded-full bg-[#a81cb4]/35 blur-3xl"
      />
      <TileLabel icon={LuBriefcase}>{t('experience')}</TileLabel>
      <div>
        <p className="text-5xl font-bold leading-none tracking-tight sm:text-6xl xl:text-7xl">
          <CountUp prefix="+" value={years} />
        </p>
        <p className="mt-1.5 text-xs text-white/70 sm:text-sm">{t('years')}</p>
      </div>
      <p className="flex items-center gap-2 text-[11px] text-white/60 sm:text-xs">
        {t('now_at')}
        <Image
          alt="Global Think Technology"
          className="h-4 w-auto sm:h-5"
          sizes="80px"
          src={logo}
        />
      </p>
    </Tile>
  )
}
