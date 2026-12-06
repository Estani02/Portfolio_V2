import type { Metadata } from 'next'
import type { Locale } from '@/i18n/routing'
import type { Project } from '@/data/projects'

import Image from 'next/image'
import { BsArrowLeft } from 'react-icons/bs'
import { MdOpenInNew } from 'react-icons/md'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import * as motion from 'motion/react-client'

import { Parallax } from '@/components/motion/Parallax'
import { SpotlightGrid } from '@/components/motion/SpotlightGrid'
import { enter } from '@/components/motion/tile'
import { PROJECTS } from '@/data/projects'
import { Link } from '@/i18n/navigation'

type Props = { params: Promise<{ locale: string }> }
type Translate = Awaited<ReturnType<typeof getTranslations<'projects'>>>

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale }
  const t = await getTranslations({ locale, namespace: 'projects' })

  return {
    title: `${t('title')} | Estanislao Olmedo`,
    description: t('subtitle'),
    alternates: {
      canonical: locale === 'es' ? '/projects' : `/${locale}/projects`,
      languages: { es: '/projects', en: '/en/projects', pt: '/pt/projects' },
    },
  }
}

const period = (project: Project, t: Translate) =>
  `${project.period.from} — ${project.period.to ?? t('present')}`

function StackList({ stack }: { stack: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {stack.map((tech) => (
        <li
          key={tech}
          className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs text-white/90"
        >
          {tech}
        </li>
      ))}
    </ul>
  )
}

function SectionTitle({ id, children }: { id: string; children: string }) {
  return (
    <h2
      className="flex items-center gap-4 text-sm font-bold uppercase tracking-[0.3em] text-white/70 after:h-px after:flex-1 after:bg-white/20"
      id={id}
    >
      {children}
    </h2>
  )
}

function FeaturedProject({
  project,
  reversed,
  t,
}: {
  project: Project
  reversed: boolean
  t: Translate
}) {
  const host = project.url ? new URL(project.url).hostname : ''

  return (
    // El id va en un contenedor quieto: si fuera en el artículo animado, el salto desde
    // /projects#id se calcularía con el artículo todavía corrido 60px hacia abajo
    <div className="scroll-mt-8" id={project.id}>
      <motion.article
        className="tile relative grid items-center gap-6 overflow-hidden rounded-3xl border border-white/10 bg-black/30 p-4 backdrop-blur-sm md:p-8 xl:grid-cols-2 xl:gap-12 xl:p-10"
        initial={{ opacity: 0, y: 60 }}
        transition={{ type: 'spring', stiffness: 70, damping: 18 }}
        viewport={{ once: true, amount: 0.2 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        {/* Brillo del color de la marca detrás de la captura */}
        <div
          aria-hidden
          className={`pointer-events-none absolute -top-1/3 -z-10 size-[520px] rounded-full opacity-30 blur-3xl ${
            reversed ? '-right-40' : '-left-40'
          }`}
          style={{ backgroundColor: project.accent }}
        />

        {project.image ? (
          <Parallax className={reversed ? 'xl:order-2' : ''} distance={50}>
            <a
              aria-label={t('visit', { name: project.name })}
              className="group block overflow-hidden rounded-xl border border-white/15 bg-black shadow-2xl shadow-black/50"
              data-track="project_visit"
              data-track-location="screenshot"
              data-track-project={project.id}
              href={project.url}
              rel="noopener noreferrer"
              target="_blank"
            >
              <div aria-hidden className="flex items-center gap-1.5 bg-[#16161a] px-3 py-2">
                <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                <span className="size-2.5 rounded-full bg-[#febc2e]" />
                <span className="size-2.5 rounded-full bg-[#28c840]" />
                <span className="ml-3 truncate rounded-md bg-white/10 px-3 py-0.5 text-[11px] text-white/60">
                  {host}
                </span>
              </div>
              <div className="overflow-hidden">
                <Image
                  priority
                  alt={t('image_alt', { name: project.name })}
                  className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  placeholder="blur"
                  sizes="(min-width: 1280px) 45vw, 100vw"
                  src={project.image}
                />
              </div>
            </a>
          </Parallax>
        ) : null}

        <div className="flex flex-col gap-4 md:gap-5">
          <p className="text-xs font-bold uppercase tracking-widest text-white/60">
            {period(project, t)} · {t(`items.${project.id}.role`)}
          </p>
          <h3 className="text-4xl font-bold md:text-5xl">{project.name}</h3>
          <p className="text-white/80 md:text-lg">{t(`items.${project.id}.description`)}</p>
          <StackList stack={project.stack} />
          {project.url ? (
            <a
              className="mt-2 flex w-fit items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-white shadow-lg transition hover:brightness-110 md:text-base"
              data-track="project_visit"
              data-track-location="button"
              data-track-project={project.id}
              href={project.url}
              rel="noopener noreferrer"
              style={{ backgroundColor: project.accent }}
              target="_blank"
            >
              {t('visit', { name: project.name })}
              <MdOpenInNew aria-hidden />
            </a>
          ) : null}
        </div>
      </motion.article>
    </div>
  )
}

function ProjectCard({ project, index, t }: { project: Project; index: number; t: Translate }) {
  return (
    <motion.article
      className="tile relative flex flex-col gap-4 overflow-hidden rounded-2xl border border-white/10 bg-black/30 p-6 backdrop-blur-sm"
      {...enter(index * 0.08)}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 -z-10 size-48 rounded-full opacity-30 blur-3xl"
        style={{ backgroundColor: project.accent }}
      />
      <div className="flex items-start justify-between gap-3">
        <span
          aria-hidden
          className="grid size-12 place-items-center rounded-xl text-xl font-bold"
          style={{ backgroundColor: `${project.accent}33`, color: project.accent }}
        >
          {project.name[0]}
        </span>
        <span className="rounded-full border border-white/15 px-3 py-1 text-[11px] text-white/70">
          {t('client')}
        </span>
      </div>
      <div className="flex flex-col gap-1">
        <h3 className="text-2xl font-bold">{project.name}</h3>
        <p className="text-sm text-white/70">{t(`items.${project.id}.role`)}</p>
        <p className="text-xs text-white/50">{period(project, t)}</p>
      </div>
      <p className="text-sm leading-relaxed text-white/80">
        {t(`items.${project.id}.description`)}
      </p>
      <div className="mt-auto pt-2">
        <StackList stack={project.stack} />
      </div>
    </motion.article>
  )
}

export default async function ProjectsPage({ params }: Props) {
  const { locale } = (await params) as { locale: Locale }

  setRequestLocale(locale)

  const t = await getTranslations('projects')
  const featured = PROJECTS.filter((project) => project.featured)
  const others = PROJECTS.filter((project) => !project.featured)

  return (
    <main className="mx-4 my-5 flex flex-col gap-14 text-white md:m-[50px] md:gap-20">
      <header className="relative flex flex-col items-center gap-3 rounded-2xl bg-gradient-to-tl from-[#cc2b5e]/30 to-[#753a88]/30 px-14 py-6 text-center shadow-2xl shadow-[#cc2b5e]/30 motion-safe:animate-rise md:p-10">
        <Link
          aria-label={t('back')}
          className="absolute left-2 top-1/2 -translate-y-1/2 text-white/50 transition-colors hover:text-white md:left-4"
          href="/"
        >
          <BsArrowLeft aria-hidden className="h-8 w-12 md:h-16 md:w-24" />
        </Link>
        <h1 className="text-3xl font-bold uppercase md:text-5xl">{t('title')}</h1>
        <p className="max-w-xl text-sm text-white/70 md:text-lg">{t('subtitle')}</p>
      </header>

      <section aria-labelledby="featured" className="flex flex-col gap-8 md:gap-12">
        <SectionTitle id="featured">{t('featured')}</SectionTitle>
        <SpotlightGrid className="flex flex-col gap-8 md:gap-12">
          {featured.map((project, index) => (
            <FeaturedProject key={project.id} project={project} reversed={index % 2 === 1} t={t} />
          ))}
        </SpotlightGrid>
      </section>

      <section aria-labelledby="more" className="flex flex-col gap-8">
        <SectionTitle id="more">{t('more')}</SectionTitle>
        <SpotlightGrid className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {others.map((project, index) => (
            <ProjectCard key={project.id} index={index} project={project} t={t} />
          ))}
        </SpotlightGrid>
      </section>
    </main>
  )
}
