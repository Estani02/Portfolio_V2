'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'
import { useTranslations } from 'next-intl'
import { LuArrowUpRight, LuGraduationCap } from 'react-icons/lu'
import confetti from 'canvas-confetti'
import { motion } from 'motion/react'

import henry from '@/assets/images/mockups_henry.png'
import { enter, lift } from '@/components/motion/tile'

import { TileLabel } from './Tile'

// Tiempo mínimo entre dos lluvias de confeti
const CONFETTI_COOLDOWN_MS = 3000

/** Certificado de Soy Henry: al pasar el mouse asoma el diploma y tira confeti */
export default function CertificateTile({
  className = '',
  delay = 0,
}: {
  className?: string
  delay?: number
}) {
  const t = useTranslations('certificate')
  const tb = useTranslations('bento')
  const cardRef = useRef<HTMLAnchorElement>(null)
  const lastConfetti = useRef(0)

  // Libera el canvas del confeti al desmontar
  useEffect(
    () => () => {
      confetti.reset()
    },
    [],
  )

  const launchConfetti = () => {
    const card = cardRef.current
    const now = Date.now()

    if (!card || now - lastConfetti.current < CONFETTI_COOLDOWN_MS) return
    lastConfetti.current = now

    // El confeti sale desde el centro de la tarjeta, esté donde esté en la pantalla
    const rect = card.getBoundingClientRect()

    void confetti({
      particleCount: 150,
      spread: 150,
      origin: {
        x: (rect.left + rect.width / 2) / window.innerWidth,
        y: (rect.top + rect.height / 2) / window.innerHeight,
      },
      disableForReducedMotion: true,
    })
  }

  return (
    <motion.a
      ref={cardRef}
      aria-label={t('label')}
      className={`tile card group flex flex-col gap-2 p-4 sm:p-5 ${className}`}
      data-track="certificate_open"
      href="https://certificates.soyhenry.com/new-cert?id=5e82bb1f0e32c3860281fabc7393aa0fea2aa5a4e528ee7ca697fb838b5126b8"
      rel="noopener noreferrer"
      target="_blank"
      onMouseEnter={launchConfetti}
      {...enter(delay)}
      {...lift}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-16 -right-10 -z-10 size-48 rounded-full bg-[#FFFF01]/20 blur-3xl"
      />
      <TileLabel icon={LuGraduationCap} iconClassName="text-[#FFFF01]">
        {tb('education')}
      </TileLabel>
      <div className="relative z-10">
        <p className="text-lg font-bold sm:text-xl">Full Stack Developer</p>
        <p className="text-xs text-white/60 sm:text-sm">Soy Henry · 2023</p>
      </div>
      <LuArrowUpRight
        aria-hidden
        className="absolute right-4 top-4 size-5 text-white/50 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
      />
      <Image
        alt={t('image_alt')}
        className="absolute -bottom-[45%] right-[-6%] w-[78%] max-w-[340px] rotate-[-4deg] transition-transform duration-500 ease-out group-hover:-translate-y-[18%] group-hover:rotate-0 sm:w-[62%] lg:w-[80%]"
        sizes="(min-width: 1024px) 260px, 60vw"
        src={henry}
      />
    </motion.a>
  )
}
