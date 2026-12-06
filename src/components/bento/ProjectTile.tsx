import type { Project } from '@/data/projects'
import type { ReactNode } from 'react'

import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { LuArrowUpRight, LuStar } from 'react-icons/lu'

import { Link } from '@/i18n/navigation'

import { Tile, TileLabel } from './Tile'

/**
 * Proyecto destacado. `wide` muestra la captura de escritorio asomando abajo a la derecha;
 * `tall` muestra la versión mobile dentro de un marco de celular. `visual` reemplaza la captura
 * por algo propio que llena la tarjeta (el mapa en vivo de ViajáYa).
 */
export default function ProjectTile({
  project,
  variant,
  visual,
  className = '',
  delay = 0,
}: {
  project: Project
  variant: 'wide' | 'tall'
  visual?: ReactNode
  className?: string
  delay?: number
}) {
  const t = useTranslations('projects')
  const tb = useTranslations('bento')
  const image = variant === 'tall' ? (project.mobileImage ?? project.image) : project.image

  return (
    <Tile eager interactive className={`group p-5 ${className}`} delay={delay}>
      {/* Toda la tarjeta es un link al detalle del proyecto */}
      <Link
        aria-label={tb('open_project', { name: project.name })}
        className="absolute inset-0 z-20 rounded-3xl"
        data-track="select_content"
        data-track-content-id={project.id}
        data-track-content-type="project"
        href={`/projects#${project.id}`}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 -top-20 -z-10 size-72 rounded-full opacity-30 blur-3xl"
        style={{ backgroundColor: project.accent }}
      />

      <div
        className={`relative z-10 flex flex-col gap-1.5 pr-5 ${variant === 'wide' ? 'max-w-[48%]' : ''}`}
      >
        <TileLabel icon={LuStar} iconClassName="text-amber-300">
          {tb('featured')}
        </TileLabel>
        <h2 className="text-2xl font-bold sm:text-3xl">{project.name}</h2>
        <p className="text-xs text-white/70 sm:text-sm">{t(`items.${project.id}.short`)}</p>
      </div>

      <LuArrowUpRight
        aria-hidden
        className="absolute right-4 top-4 z-10 size-5 text-white/50 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
      />

      {visual ??
        (image ? (
          variant === 'wide' ? (
            <div className="absolute -bottom-4 -right-4 w-[58%] translate-y-[14%] overflow-hidden rounded-xl border border-white/15 bg-black shadow-2xl shadow-black/50 transition-transform duration-500 ease-out group-hover:translate-y-[6%] sm:w-[60%] lg:w-[50%] lg:translate-y-[32%] lg:group-hover:translate-y-[22%]">
              <div aria-hidden className="flex gap-1 bg-[#16161a] px-2.5 py-1.5">
                <span className="size-1.5 rounded-full bg-[#ff5f57]" />
                <span className="size-1.5 rounded-full bg-[#febc2e]" />
                <span className="size-1.5 rounded-full bg-[#28c840]" />
              </div>
              <Image
                alt={t('image_alt', { name: project.name })}
                className="aspect-[16/10] w-full object-cover object-top"
                placeholder="blur"
                sizes="(min-width: 1024px) 380px, 60vw"
                src={image}
              />
            </div>
          ) : (
            <div className="absolute inset-x-[14%] -bottom-2 top-[44%] translate-y-[8%] overflow-hidden rounded-t-[1.75rem] border-[6px] border-b-0 border-[#0f0f12] bg-black shadow-2xl shadow-black/60 transition-transform duration-500 ease-out group-hover:translate-y-0">
              <Image
                fill
                alt={t('image_alt', { name: project.name })}
                className="object-cover object-top"
                placeholder="blur"
                sizes="(min-width: 1024px) 240px, 40vw"
                src={image}
              />
            </div>
          )
        ) : null)}
    </Tile>
  )
}
