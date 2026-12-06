import Image from 'next/image'
import { BsArrowRight } from 'react-icons/bs'
import { useTranslations } from 'next-intl'
import * as motion from 'motion/react-client'

import { PROJECTS } from '@/data/projects'
import { Link } from '@/i18n/navigation'

import { enter } from './motion/tile'

const snappy = { type: 'spring', stiffness: 260, damping: 20 } as const

// Las dos capturas destacadas, apiladas como cartas; al pasar el mouse se abren en abanico.
// La primera de la lista es la de atrás.
const STACK = [
  {
    className: 'right-[5%] top-[6%] md:top-[12%]',
    rest: { rotate: 6 },
    hover: { rotate: 10, x: 12, y: -10 },
  },
  {
    className: 'left-[5%] top-[36%] md:top-[42%]',
    rest: { rotate: -4 },
    hover: { rotate: -8, x: -12, y: 12 },
  },
]

function ProjectsCard() {
  const t = useTranslations('projects')
  // El proyecto principal (el primero) queda adelante
  const screenshots = PROJECTS.filter((project) => project.image)
    .slice(0, STACK.length)
    .reverse()

  return (
    <motion.div
      className="tile relative col-span-2 min-h-[22rem] w-full rounded-2xl shadow-2xl shadow-white/30 transition-shadow duration-300 hover:shadow-white/50 md:col-span-1 md:row-span-2 xl:col-start-4 xl:row-span-2 xl:row-start-2"
      variants={{ hover: { y: -6, scale: 1.02, transition: { ...snappy, out: true } } }}
      whileHover="hover"
      whileTap={{ scale: 0.97, transition: { ...snappy, out: true } }}
      {...enter(0.18)}
    >
      <Link
        className="relative flex size-full flex-col overflow-hidden rounded-2xl bg-gradient-to-b from-[#ff5a1f]/25 via-black/40 to-[#7c8bff]/30 text-white"
        href="/projects"
      >
        <div aria-hidden className="relative min-h-56 flex-1 md:min-h-48">
          {screenshots.map((project, index) => (
            <motion.div
              key={project.id}
              className={`absolute w-[62%] overflow-hidden rounded-lg border border-white/20 shadow-2xl shadow-black/60 md:w-[86%] ${STACK[index].className}`}
              style={STACK[index].rest}
              transition={snappy}
              variants={{ hover: STACK[index].hover }}
            >
              <div className="flex gap-1 bg-black/80 px-2 py-1.5">
                <span className="size-1.5 rounded-full bg-[#ff5f57]" />
                <span className="size-1.5 rounded-full bg-[#febc2e]" />
                <span className="size-1.5 rounded-full bg-[#28c840]" />
              </div>
              <Image
                alt=""
                className="aspect-[16/10] w-full object-cover object-top"
                sizes="(min-width: 1280px) 280px, (min-width: 768px) 30vw, 80vw"
                src={project.image!}
              />
            </motion.div>
          ))}
        </div>
        <div className="relative flex flex-col gap-3 bg-gradient-to-t from-black/80 via-black/60 to-transparent p-4 pt-10 md:p-3 md:pt-10 xl:p-5 xl:pt-12">
          <div className="flex w-full items-center justify-between">
            <p className="text-2xl font-bold capitalize xl:text-3xl">{t('title')}</p>
            <motion.span transition={snappy} variants={{ hover: { x: 6 } }}>
              <BsArrowRight aria-hidden className="size-5 text-white/70 md:size-6" />
            </motion.span>
          </div>
          <div className="text-sm text-white/80 xl:text-base">
            <p>{t('p_1')}</p>
            <p>{t('p_2')}</p>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

export default ProjectsCard
