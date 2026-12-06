'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'
import { useTranslations } from 'next-intl'
import { MdOpenInNew } from 'react-icons/md'
import confetti from 'canvas-confetti'
import { motion } from 'motion/react'

import henry from '@/assets/images/mockups_henry.png'

import { enter, lift } from './motion/tile'

// Tiempo mínimo entre dos lluvias de confeti
const CONFETTI_COOLDOWN_MS = 3000

function CertificateCard() {
  const t = useTranslations('certificate')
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
      className="tile group relative col-span-2 flex min-h-56 justify-center overflow-hidden rounded-2xl bg-[#0B0D0F] p-4 text-white shadow-2xl shadow-[#FFFF01]/30 transition-shadow duration-300 hover:shadow-[#FFFF01]/50 md:col-span-1 md:aspect-square md:max-w-lg md:p-5 xl:col-start-4 xl:row-start-5 xl:aspect-auto"
      href="https://certificates.soyhenry.com/new-cert?id=5e82bb1f0e32c3860281fabc7393aa0fea2aa5a4e528ee7ca697fb838b5126b8"
      rel="noopener noreferrer"
      target="_blank"
      onMouseEnter={launchConfetti}
      {...enter(0.18)}
      {...lift}
    >
      <Image
        alt={t('image_alt')}
        className="absolute bottom-[-45%] w-4/5 max-w-[360px] transition-all duration-300 group-hover:bottom-[-25%] md:bottom-[-40%] md:w-full md:max-w-full md:group-hover:bottom-[-8%]"
        sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 80vw"
        src={henry}
      />
      <div className="relative z-10 mt-2 text-center md:mt-14">
        <p className="text-xl font-bold md:text-2xl">Full Stack Developer</p>
        <p className="text-xs text-white/50 md:text-lg">Soy Henry - 2023</p>
      </div>
      <MdOpenInNew
        aria-hidden
        className="absolute right-2 top-2 size-4 text-white/50 md:right-5 md:top-5 md:size-6"
      />
    </motion.a>
  )
}

export default CertificateCard
