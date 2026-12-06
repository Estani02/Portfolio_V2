import { useTranslations } from 'next-intl'
import { LuUser } from 'react-icons/lu'

import Reveal from '@/components/Reveal/Reveal'

import { Tile, TileLabel } from './Tile'

const LINES = ['products', 'realtime', 'architecture', 'leadership', 'ai'] as const

/** Cinco ideas sobre cómo trabajo, con el efecto de revelado del portfolio original */
export default function AboutTile({
  className = '',
  delay = 0,
}: {
  className?: string
  delay?: number
}) {
  const t = useTranslations('about')
  const tb = useTranslations('bento')

  return (
    <Tile
      className={`flex flex-col gap-4 p-5 sm:p-6 lg:gap-3 lg:p-4 xl:gap-4 xl:p-6 ${className}`}
      delay={delay}
    >
      <TileLabel icon={LuUser}>{tb('about')}</TileLabel>
      <ul className="flex flex-1 flex-col justify-between gap-3 text-sm sm:text-base lg:gap-2 lg:text-[13px] lg:leading-snug xl:gap-3 xl:text-base xl:leading-normal">
        {LINES.map((line) => (
          <li key={line} className="flex gap-3 lg:gap-2 xl:gap-3">
            <span aria-hidden className="mt-[0.5em] size-1.5 shrink-0 rounded-full bg-white/40" />
            <Reveal content={t(line)} />
          </li>
        ))}
      </ul>
    </Tile>
  )
}
