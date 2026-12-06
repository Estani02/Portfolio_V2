import type { IconType } from 'react-icons'

import { useTranslations } from 'next-intl'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6'
import { LuCalendar, LuMail, LuSend } from 'react-icons/lu'

import { Tile, TileLabel } from './Tile'

interface ContactLink {
  key: 'linkedin' | 'github' | 'email' | 'meet'
  href: string
  Icon: IconType
  color: string
  external: boolean
}

const LINKS: ContactLink[] = [
  {
    key: 'linkedin',
    href: 'https://www.linkedin.com/in/estanislao-olmedo-208510247/',
    Icon: FaLinkedinIn,
    color: '#3d9be9',
    external: true,
  },
  {
    key: 'github',
    href: 'https://github.com/Estani02',
    Icon: FaGithub,
    color: '#ffffff',
    external: true,
  },
  {
    key: 'email',
    href: 'mailto:estaniolmedo@gmail.com',
    Icon: LuMail,
    color: '#ff6b5e',
    external: false,
  },
  {
    key: 'meet',
    href: 'https://calendly.com/estaniolmedo/45min',
    Icon: LuCalendar,
    color: '#34d17a',
    external: true,
  },
]

/** LinkedIn, GitHub, mail y agenda en una sola tarjeta */
export default function ContactTile({
  className = '',
  delay = 0,
}: {
  className?: string
  delay?: number
}) {
  const t = useTranslations('social')
  const tb = useTranslations('bento')
  const names = { linkedin: 'LinkedIn', github: 'GitHub', email: 'Email', meet: tb('schedule') }

  return (
    <Tile className={`flex flex-col gap-3 p-4 ${className}`} delay={delay}>
      <TileLabel icon={LuSend}>{tb('contact')}</TileLabel>
      <ul className="grid flex-1 grid-cols-2 gap-2">
        {LINKS.map(({ key, href, Icon, color, external }) => (
          <li key={key}>
            <a
              aria-label={t(key)}
              className="group/link flex size-full flex-col items-center justify-center gap-1.5 rounded-2xl bg-white/5 ring-1 ring-white/10 transition duration-300 hover:bg-white/10 hover:ring-white/30 active:scale-95"
              data-track="contact_click"
              data-track-location="contact_tile"
              data-track-method={key}
              href={href}
              title={key === 'email' ? 'estaniolmedo@gmail.com' : undefined}
              {...(external ? { rel: 'noopener noreferrer', target: '_blank' } : {})}
            >
              <Icon
                aria-hidden
                className="size-5 transition-transform duration-300 group-hover/link:scale-110 sm:size-6"
                style={{ color }}
              />
              <span className="hidden text-[11px] text-white/70 sm:block">{names[key]}</span>
            </a>
          </li>
        ))}
      </ul>
    </Tile>
  )
}
