'use client'

import type { IconType } from 'react-icons'

import { useEffect, useRef, useState } from 'react'
import { useTranslations } from 'next-intl'
import { AnimatePresence, motion, stagger, useInView, useReducedMotion } from 'motion/react'
import {
  SiDocker,
  SiExpo,
  SiFastapi,
  SiFigma,
  SiGit,
  SiGithub,
  SiGo,
  SiGooglecloud,
  SiGraphql,
  SiJavascript,
  SiJest,
  SiKotlin,
  SiModelcontextprotocol,
  SiMongodb,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedux,
  SiRefine,
  SiRust,
  SiSwift,
  SiTailwindcss,
  SiTypescript,
  SiVite,
} from 'react-icons/si'
import { TbBrandReactNative } from 'react-icons/tb'
import { VscVscode } from 'react-icons/vsc'

import { enter } from './motion/tile'

interface Skill {
  name: string
  Icon: IconType
  /** Color de la marca (los que son negros se muestran en blanco por el fondo oscuro) */
  color: string
}

// El stack real con el que trabajo, agrupado como en mi README de GitHub.
// Como mucho 8 por categoría: en escritorio entran en dos filas de 4 sin estirar la tarjeta.
const CATEGORIES = {
  languages: [
    { name: 'TypeScript', Icon: SiTypescript, color: '#3178C6' },
    { name: 'JavaScript', Icon: SiJavascript, color: '#F7DF1E' },
    { name: 'Go', Icon: SiGo, color: '#00ADD8' },
    { name: 'Rust', Icon: SiRust, color: '#ffffff' },
    { name: 'Kotlin', Icon: SiKotlin, color: '#7F52FF' },
    { name: 'Swift', Icon: SiSwift, color: '#F05138' },
    { name: 'Python', Icon: SiPython, color: '#FFD43B' },
  ],
  frontend: [
    { name: 'React', Icon: SiReact, color: '#61DAFB' },
    { name: 'Next.js', Icon: SiNextdotjs, color: '#ffffff' },
    { name: 'React Native', Icon: TbBrandReactNative, color: '#61DAFB' },
    { name: 'Expo', Icon: SiExpo, color: '#ffffff' },
    { name: 'Tailwind', Icon: SiTailwindcss, color: '#06B6D4' },
    { name: 'Redux', Icon: SiRedux, color: '#A37DE0' },
    { name: 'Refine', Icon: SiRefine, color: '#ffffff' },
    { name: 'Vite', Icon: SiVite, color: '#A78BFA' },
  ],
  backend: [
    { name: 'Node.js', Icon: SiNodedotjs, color: '#5FA04E' },
    { name: 'NestJS', Icon: SiNestjs, color: '#E0234E' },
    { name: 'FastAPI', Icon: SiFastapi, color: '#05998B' },
    { name: 'GraphQL', Icon: SiGraphql, color: '#E10098' },
    { name: 'MongoDB', Icon: SiMongodb, color: '#47A248' },
    { name: 'Postgres', Icon: SiPostgresql, color: '#6B9BD8' },
    { name: 'GCP', Icon: SiGooglecloud, color: '#4285F4' },
    { name: 'Docker', Icon: SiDocker, color: '#2496ED' },
  ],
  tools: [
    { name: 'Git', Icon: SiGit, color: '#F05032' },
    { name: 'GitHub', Icon: SiGithub, color: '#ffffff' },
    { name: 'Jest', Icon: SiJest, color: '#E34B5A' },
    { name: 'Figma', Icon: SiFigma, color: '#F24E1E' },
    { name: 'VS Code', Icon: VscVscode, color: '#23A9F2' },
    { name: 'MCP', Icon: SiModelcontextprotocol, color: '#ffffff' },
  ],
} satisfies Record<string, Skill[]>

type Category = keyof typeof CATEGORIES

const ORDER = Object.keys(CATEGORIES) as Category[]

// Cada cuánto pasa sola a la siguiente categoría (se frena con el mouse encima o con el foco adentro)
const ROTATE_MS = 4500

function SkillsCard() {
  const t = useTranslations('skills')
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.5 })
  const reduceMotion = useReducedMotion()
  const [active, setActive] = useState<Category>('languages')
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (!inView || paused || reduceMotion) return

    const id = window.setInterval(() => {
      setActive((current) => ORDER[(ORDER.indexOf(current) + 1) % ORDER.length])
    }, ROTATE_MS)

    return () => window.clearInterval(id)
  }, [inView, paused, reduceMotion])

  return (
    <motion.div
      ref={ref}
      aria-label={t('label')}
      className="tile relative col-span-2 flex h-full flex-col gap-3 rounded-2xl bg-gradient-to-tl from-[#cc2b5e]/30 to-[#753a88]/30 p-4 shadow-2xl shadow-[#cc2b5e]/30 md:col-span-1 xl:col-start-1 xl:row-start-4"
      role="region"
      onBlur={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      {...enter(0)}
    >
      <div
        aria-label={t('label')}
        className="grid grid-cols-4 gap-1 text-xs font-bold md:grid-cols-2"
        role="tablist"
      >
        {ORDER.map((category) => (
          <button
            key={category}
            aria-controls="skills-panel"
            aria-selected={category === active}
            className={`relative truncate rounded-full px-2 py-1 transition-colors ${
              category === active ? 'text-white' : 'text-white/60 hover:text-white'
            }`}
            id={`skills-tab-${category}`}
            role="tab"
            type="button"
            onClick={() => setActive(category)}
          >
            {category === active ? (
              <motion.span
                className="absolute inset-0 rounded-full bg-white/20"
                layoutId="skills-active-tab"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              />
            ) : null}
            <span className="relative">{t(category)}</span>
          </button>
        ))}
      </div>

      <div
        aria-labelledby={`skills-tab-${active}`}
        className="flex flex-1 items-center"
        id="skills-panel"
        role="tabpanel"
      >
        <AnimatePresence initial={false} mode="wait">
          <motion.ul
            key={active}
            animate="show"
            className="grid w-full grid-cols-4 gap-x-1 gap-y-3 sm:grid-cols-5 md:grid-cols-3 xl:grid-cols-4"
            exit="hide"
            initial="hide"
            variants={{
              show: { transition: { delayChildren: stagger(0.04) } },
              hide: { transition: { delayChildren: stagger(0.015, { from: 'last' }) } },
            }}
          >
            {CATEGORIES[active].map(({ name, Icon, color }) => (
              <motion.li
                key={name}
                className="flex min-w-0 flex-col items-center gap-1.5"
                title={name}
                variants={{
                  hide: { opacity: 0, y: 10, scale: 0.8, transition: { duration: 0.15 } },
                  show: {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: { type: 'spring', stiffness: 400, damping: 24 },
                  },
                }}
              >
                <span className="grid size-10 place-items-center rounded-xl bg-black/30 shadow-inner xl:size-11">
                  <Icon aria-hidden className="size-6" style={{ color }} />
                </span>
                <span className="w-full truncate text-center text-[10px] text-white/80 md:text-[11px]">
                  {name}
                </span>
              </motion.li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

export default SkillsCard
