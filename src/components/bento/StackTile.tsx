import type { CSSProperties } from 'react'
import type { IconType } from 'react-icons'

import { useTranslations } from 'next-intl'
import { LuLayers } from 'react-icons/lu'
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

import { Tile, TileLabel } from './Tile'

interface Skill {
  name: string
  Icon: IconType
  /** Color de la marca (los que son negros se muestran en blanco por el fondo oscuro) */
  color: string
}

// El stack real con el que trabajo, agrupado como en mi README de GitHub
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

// Cada cinta va a su velocidad y alterna el sentido, para que la pared no se mueva en bloque
const SPEED: Record<Category, string> = {
  languages: '44s',
  frontend: '52s',
  backend: '48s',
  tools: '40s',
}

function Chip({ name, Icon, color }: Skill) {
  return (
    <div className="flex w-16 shrink-0 flex-col items-center gap-1.5 sm:w-[4.5rem]">
      <span
        className="grid size-14 place-items-center rounded-2xl bg-black/30 ring-1 ring-white/10 transition duration-300 can-hover:group-hover/chip:-translate-y-1 can-hover:group-hover/chip:shadow-[0_0_28px_-6px_var(--brand)] can-hover:group-hover/chip:ring-[color:var(--brand)] sm:size-16"
        style={{ '--brand': color } as CSSProperties}
      >
        <Icon className="size-7 sm:size-8" style={{ color }} />
      </span>
      <span className="w-full truncate text-center text-[11px] text-white/75">{name}</span>
    </div>
  )
}

/** Una tanda de la cinta: el nombre de la categoría y sus tecnologías, repetidos para que llene el ancho */
function Run({ label, skills }: { label: string; skills: Skill[] }) {
  return (
    <div className="flex shrink-0 items-start gap-3 pr-3">
      {[0, 1].map((copy) => (
        <div key={copy} className="flex shrink-0 items-start gap-3">
          <span className="flex h-14 shrink-0 items-center sm:h-16">
            <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white/60">
              {label}
            </span>
          </span>
          {skills.map((skill) => (
            <div key={skill.name} className="group/chip">
              <Chip {...skill} />
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

/**
 * El stack como una pared de cintas inclinadas, una por categoría. Cada cinta se frena con el mouse
 * encima. Es solo decorativa: los lectores de pantalla leen la lista oculta de abajo.
 */
export default function StackTile({
  className = '',
  delay = 0,
}: {
  className?: string
  delay?: number
}) {
  const t = useTranslations('skills')
  const tb = useTranslations('bento')

  return (
    <Tile aria-label={t('label')} className={`p-4 sm:p-5 ${className}`} delay={delay} role="region">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-16 -top-16 -z-10 size-56 rounded-full bg-[#cc2b5e]/25 blur-3xl"
      />
      <div className="relative z-10">
        <TileLabel icon={LuLayers}>{tb('stack')}</TileLabel>
      </div>

      {/* La máscara (sin rotar) funde los bordes; adentro, la pared inclinada y más ancha que la tarjeta */}
      <div
        aria-hidden
        className="absolute inset-0 [mask-composite:intersect] [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_86%,transparent),linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
      >
        <div className="absolute -inset-x-1/4 inset-y-0 flex -rotate-[8deg] flex-col justify-center gap-3 pt-6">
          {ORDER.map((category, index) => (
            <div key={category} className="group/row flex overflow-visible">
              <div
                className="flex w-max can-hover:group-hover/row:[animation-play-state:paused] motion-safe:animate-marquee-x"
                style={
                  {
                    '--marquee-duration': SPEED[category],
                    animationDirection: index % 2 ? 'reverse' : 'normal',
                  } as CSSProperties
                }
              >
                <Run label={t(category)} skills={CATEGORIES[category]} />
                <Run label={t(category)} skills={CATEGORIES[category]} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="sr-only">
        {ORDER.map((category) => (
          <ul key={category} aria-label={t(category)}>
            {CATEGORIES[category].map(({ name }) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        ))}
      </div>
    </Tile>
  )
}
