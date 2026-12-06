import type { Metadata } from 'next'
import type { Locale } from '@/i18n/routing'
import type { Project } from '@/lib/projects'

import { AiFillGithub } from 'react-icons/ai'
import { BsArrowLeft } from 'react-icons/bs'
import { MdOpenInNew } from 'react-icons/md'
import { getTranslations, setRequestLocale } from 'next-intl/server'

import { ProjectImage } from '@/components/Projects/ProjectImage'
import { Link } from '@/i18n/navigation'
import { getProjects } from '@/lib/projects'

// Los proyectos se vuelven a leer de Firestore como mucho una vez por hora
export const revalidate = 3600

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale }
  const t = await getTranslations({ locale, namespace: 'projects' })

  return {
    title: `${t('title')} | Estanislao Olmedo`,
    alternates: {
      canonical: locale === 'es' ? '/projects' : `/${locale}/projects`,
      languages: { es: '/projects', en: '/en/projects', pt: '/pt/projects' },
    },
  }
}

function ProjectDetails({ project, locale }: { project: Project; locale: Locale }) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-sm">{project.description[locale] || project.description.es}</p>
      <ul className="flex flex-wrap justify-center gap-2 text-xs">
        {project.technologies.map((tech) => (
          <li key={tech} className="rounded-3xl bg-[#818181] px-3 py-1">
            {tech}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default async function ProjectsPage({ params }: Props) {
  const { locale } = (await params) as { locale: Locale }

  setRequestLocale(locale)

  const [projects, t] = await Promise.all([getProjects(), getTranslations('projects')])

  return (
    <main className="mx-4 my-5 flex flex-col items-center justify-center gap-12 text-white motion-safe:animate-fade-in md:m-[50px] md:gap-20">
      <header className="relative flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-tl from-[#cc2b5e]/30 to-[#753a88]/30 p-6 shadow-2xl shadow-[#cc2b5e]/30 md:p-10">
        <Link aria-label={t('back')} className="absolute left-2 md:left-4" href="/">
          <BsArrowLeft
            aria-hidden
            className="inline-block h-8 w-12 text-white/50 transition-colors hover:text-white md:h-16 md:w-24"
          />
        </Link>
        <h1 className="text-2xl font-bold uppercase md:text-4xl">{t('title')}</h1>
      </header>

      {projects && projects.length > 0 ? (
        <div className="grid w-full grid-cols-1 justify-items-center gap-10 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <article
              key={project.id}
              className="group relative flex w-full max-w-[400px] flex-col rounded-2xl motion-safe:animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative h-[250px] w-full overflow-hidden rounded-2xl">
                {/* Fondo que late mientras carga la imagen */}
                <div className="absolute inset-0 bg-black/60 motion-safe:animate-pulse" />
                <ProjectImage
                  alt={t('image_alt', { name: project.name })}
                  name={project.name}
                  priority={index < 3}
                  src={project.img}
                />
                {/* Con mouse: la descripción aparece desde abajo al pasar por encima */}
                <div className="absolute inset-0 hidden translate-y-full overflow-y-auto rounded-2xl bg-black/75 p-5 transition-transform duration-300 group-focus-within:translate-y-0 group-hover:translate-y-0 can-hover:block">
                  <ProjectDetails locale={locale} project={project} />
                </div>
              </div>

              <div className="mt-4 flex w-full items-center justify-between gap-2 text-center font-bold capitalize">
                {project.github ? (
                  <a
                    aria-label={t('github', { name: project.name })}
                    className="text-white/50 transition duration-300 hover:scale-125 hover:text-white"
                    href={project.github}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <AiFillGithub aria-hidden className="size-8" />
                  </a>
                ) : (
                  <span className="size-8" />
                )}
                <h2 className="text-lg">{project.name}</h2>
                {project.url ? (
                  <a
                    aria-label={t('demo', { name: project.name })}
                    className="text-white/50 transition duration-300 hover:scale-125 hover:text-white"
                    href={project.url}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <MdOpenInNew aria-hidden className="size-8" />
                  </a>
                ) : (
                  <span className="size-8" />
                )}
              </div>

              {/* En pantallas táctiles no hay hover: la descripción se muestra debajo */}
              <div className="mt-3 rounded-2xl bg-black/40 p-4 can-hover:hidden">
                <ProjectDetails locale={locale} project={project} />
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="max-w-md text-center text-white/70">{t('empty')}</p>
      )}
    </main>
  )
}
