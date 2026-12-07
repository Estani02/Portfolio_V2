import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import type { IconType } from 'react-icons'
import type { Locale } from '@/i18n/routing'

import { getTranslations, setRequestLocale } from 'next-intl/server'
import { BsArrowLeft, BsArrowRight } from 'react-icons/bs'
import {
  LuCalendarCheck,
  LuLayoutDashboard,
  LuMessageCircle,
  LuPackage,
  LuPlug,
  LuPlus,
  LuRadio,
  LuReceipt,
  LuSmartphone,
  LuStore,
  LuUnplug,
} from 'react-icons/lu'
import { MdOutlineRoute } from 'react-icons/md'

import { ADDRESS, JsonLd, person, PERSON_ID } from '@/components/JsonLd'
import { BookflowRegister } from '@/components/bento/BookflowRegister'
import { RideMap } from '@/components/bento/RideMap'
import { Tile, TileLabel } from '@/components/bento/Tile'
import { SpotlightGrid } from '@/components/motion/SpotlightGrid'
import { PROJECTS } from '@/data/projects'
import { Link } from '@/i18n/navigation'
import { careerYears, EMAIL, MEETING_URL, OG_IMAGE, SITE_URL } from '@/lib/site'

/*
  Página para ofrecer desarrollo a medida a comercios y empresas. Le habla al cliente (qué le
  resuelvo, cómo trabajo, cuánto tarda) y no al reclutador como el inicio: por eso va aparte y no
  muestra el stack. Las demos son las mismas piezas interactivas del inicio.
*/

type Props = { params: Promise<{ locale: string }> }
type Translate = Awaited<ReturnType<typeof getTranslations<'services'>>>

const PATHS = { es: '/servicios', en: '/en/servicios', pt: '/pt/servicios' }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale }
  const t = await getTranslations({ locale, namespace: 'services' })
  const title = `${t('meta_title')} | Estanislao Olmedo`

  return {
    title,
    description: t('meta_description'),
    alternates: { canonical: PATHS[locale], languages: { ...PATHS, 'x-default': PATHS.es } },
    // Propio de esta página: si no, al compartir el link se vería el título del portfolio
    openGraph: {
      title,
      description: t('meta_description'),
      url: PATHS[locale],
      siteName: 'Estanislao Olmedo',
      locale,
      type: 'website',
      images: [{ url: OG_IMAGE }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: t('meta_description'),
      images: [OG_IMAGE],
    },
  }
}

const PROBLEMS: [key: 'stock' | 'sales' | 'orders' | 'tools', icon: IconType][] = [
  ['stock', LuPackage],
  ['sales', LuReceipt],
  ['orders', LuMessageCircle],
  ['tools', LuUnplug],
]

const SERVICES: [
  key: 'management' | 'pos' | 'bookings' | 'apps' | 'realtime' | 'integrations',
  icon: IconType,
  color: string,
][] = [
  ['management', LuLayoutDashboard, '#a78bfa'],
  ['pos', LuStore, '#fcd34d'],
  ['bookings', LuCalendarCheck, '#34d399'],
  ['apps', LuSmartphone, '#60a5fa'],
  ['realtime', MdOutlineRoute, '#7c8bff'],
  ['integrations', LuPlug, '#f472b6'],
]

const STEPS = ['talk', 'proposal', 'build', 'launch'] as const

const FAQ = ['price', 'time', 'owner', 'after', 'existing', 'remote'] as const

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="text-balance text-center text-3xl font-bold tracking-tight sm:text-4xl">
      {children}
    </h2>
  )
}

/** Agenda y mail; `location` dice desde dónde se hizo el click (para Analytics) */
function ContactButtons({ t, location }: { t: Translate; location: string }) {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      <a
        className="group flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-black shadow-lg shadow-white/20 transition hover:shadow-white/40 active:scale-95"
        data-track="contact_click"
        data-track-location={location}
        data-track-method="meet"
        href={MEETING_URL}
        rel="noopener noreferrer"
        target="_blank"
      >
        {t('cta_meet')}
        <BsArrowRight
          aria-hidden
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      </a>
      <a
        className="flex items-center rounded-full border border-white/30 bg-white/5 px-6 py-3 font-bold transition-colors hover:bg-white/15 active:scale-95"
        data-track="contact_click"
        data-track-location={location}
        data-track-method="email"
        href={`mailto:${EMAIL}?subject=${encodeURIComponent(t('email_subject'))}`}
      >
        {t('cta_email')}
      </a>
    </div>
  )
}

export default async function ServicesPage({ params }: Props) {
  const { locale } = (await params) as { locale: Locale }

  setRequestLocale(locale)

  const t = await getTranslations('services')
  const years = careerYears()
  const viajaya = PROJECTS.find((project) => project.id === 'viajaya')!
  const url = `${SITE_URL}${PATHS[locale]}`

  // Para Google: un servicio profesional en Córdoba con lo que ofrece, y las preguntas frecuentes
  const structuredData = {
    '@graph': [
      {
        '@type': 'ProfessionalService',
        '@id': `${url}#service`,
        name: `${t('meta_title')} | Estanislao Olmedo`,
        description: t('meta_description'),
        url,
        image: OG_IMAGE,
        email: `mailto:${EMAIL}`,
        inLanguage: locale,
        address: ADDRESS,
        areaServed: { '@type': 'Country', name: 'Argentina' },
        founder: { '@id': PERSON_ID },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: t('services_title'),
          itemListElement: SERVICES.map(([key]) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: t(`items.${key}.title`),
              description: t(`items.${key}.text`),
            },
          })),
        },
      },
      person('Software Engineer'),
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: FAQ.map((key) => ({
          '@type': 'Question',
          name: t(`faq.${key}.q`),
          acceptedAnswer: { '@type': 'Answer', text: t(`faq.${key}.a`) },
        })),
      },
    ],
  }

  return (
    <main className="relative mx-auto flex w-full max-w-[1100px] flex-col gap-20 px-4 pb-16 pt-6 sm:px-6 md:gap-28 lg:px-8 lg:pt-8">
      <JsonLd data={structuredData} />
      <nav className="flex items-center justify-between gap-4">
        <Link
          className="group flex items-center gap-2 text-sm font-bold text-white/70 transition-colors hover:text-white"
          href="/"
          title={t('back')}
        >
          <BsArrowLeft
            aria-hidden
            className="size-4 transition-transform duration-300 group-hover:-translate-x-1"
          />
          Estanislao Olmedo
        </Link>
        <a
          className="rounded-full bg-white/10 px-4 py-2 text-sm font-bold ring-1 ring-inset ring-white/20 transition-colors hover:bg-white/20"
          data-track="contact_click"
          data-track-location="services_nav"
          data-track-method="meet"
          href={MEETING_URL}
          rel="noopener noreferrer"
          target="_blank"
        >
          {t('cta_meet')}
        </a>
      </nav>

      <header className="relative flex flex-col items-center gap-6 text-center motion-safe:animate-rise">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-72 w-[36rem] max-w-full -translate-x-1/2 rounded-full bg-[#7f00ff]/25 blur-3xl"
        />
        <p className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-bold sm:text-sm">
          <span aria-hidden className="relative flex size-2">
            <span className="absolute inline-flex size-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
          </span>
          {t('eyebrow')}
        </p>
        <h1 className="max-w-3xl text-balance text-[2.6rem] font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
          {t.rich('title', {
            mark: (chunks) => (
              <span className="bg-gradient-to-r from-amber-200 via-fuchsia-300 to-cyan-300 bg-clip-text text-transparent">
                {chunks}
              </span>
            ),
          })}
        </h1>
        <p className="max-w-2xl text-balance text-white/75 sm:text-lg">{t('subtitle')}</p>
        <ContactButtons location="services_hero" t={t} />
        <p className="text-xs text-white/55 sm:text-sm">{t('cta_note')}</p>
      </header>

      <section aria-labelledby="problems" className="flex flex-col gap-8">
        <div id="problems">
          <SectionTitle>{t('problems_title')}</SectionTitle>
        </div>
        <SpotlightGrid className="grid gap-3 sm:grid-cols-2 sm:gap-4">
          {PROBLEMS.map(([key, Icon], i) => (
            <Tile key={key} className="flex items-start gap-4 p-5" delay={i * 0.06}>
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/10 text-white/80">
                <Icon aria-hidden className="size-5" />
              </span>
              <p className="pt-2 text-white/85">{t(`problems.${key}`)}</p>
            </Tile>
          ))}
        </SpotlightGrid>
      </section>

      <section aria-labelledby="services" className="flex flex-col gap-8">
        <div id="services">
          <SectionTitle>{t('services_title')}</SectionTitle>
        </div>
        <SpotlightGrid className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {SERVICES.map(([key, Icon, color], i) => (
            <Tile key={key} className="flex flex-col gap-3 p-6" delay={(i % 3) * 0.06}>
              <div
                aria-hidden
                className="pointer-events-none absolute -right-12 -top-12 -z-10 size-40 rounded-full opacity-25 blur-3xl"
                style={{ backgroundColor: color }}
              />
              <Icon aria-hidden className="size-7" style={{ color }} />
              <h3 className="text-xl font-bold">{t(`items.${key}.title`)}</h3>
              <p className="text-sm leading-relaxed text-white/75">{t(`items.${key}.text`)}</p>
            </Tile>
          ))}
        </SpotlightGrid>
      </section>

      <section aria-labelledby="demos" className="flex flex-col gap-8">
        <div id="demos">
          <SectionTitle>{t('demos_title')}</SectionTitle>
        </div>
        <SpotlightGrid className="grid gap-3 sm:gap-4 lg:grid-cols-2">
          <Tile className="flex h-72 flex-col justify-between p-5 sm:h-80">
            {/* El mismo fondo de plano que la tarjeta de Bookflow del inicio */}
            <div className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:18px_18px] [mask-image:radial-gradient(circle_at_80%_10%,#000,transparent_75%)]" />
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_85%_0%,rgba(251,191,36,0.16),transparent_55%)]" />
            <TileLabel icon={LuStore} iconClassName="text-amber-300">
              {t('demo_pos.label')}
            </TileLabel>
            <BookflowRegister alwaysVisible />
            <div className="pr-28">
              <h3 className="text-2xl font-bold leading-tight">{t('demo_pos.title')}</h3>
              <p className="mt-1 text-sm text-white/70">{t('demo_pos.text')}</p>
            </div>
          </Tile>

          <Tile className="h-72 p-5 sm:h-80">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-20 -top-20 -z-10 size-72 rounded-full opacity-30 blur-3xl"
              style={{ backgroundColor: viajaya.accent }}
            />
            <RideMap accent={viajaya.accent} />
            <div className="relative z-10 flex max-w-[55%] flex-col gap-1.5">
              <TileLabel icon={LuRadio} iconClassName="text-[#7c8bff]">
                {t('demo_map.label')}
              </TileLabel>
              <h3 className="text-2xl font-bold leading-tight">{t('demo_map.title')}</h3>
              <p className="text-sm text-white/70">{t('demo_map.text')}</p>
            </div>
          </Tile>
        </SpotlightGrid>
      </section>

      <section aria-labelledby="about">
        <Tile className="grid items-center gap-6 p-6 sm:p-8 md:grid-cols-[auto_1fr] md:gap-10">
          <div
            aria-hidden
            className="pointer-events-none absolute -left-24 -top-24 -z-10 size-72 rounded-full bg-[#7f00ff]/25 blur-3xl"
          />
          <div className="flex flex-col">
            <span className="text-6xl font-bold tracking-tight sm:text-7xl">+{years}</span>
            <span className="text-sm text-white/70">{t('about_years', { years })}</span>
          </div>
          <div className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold sm:text-3xl" id="about">
              {t('about_title')}
            </h2>
            <p className="text-white/80 sm:text-lg">{t('about_text', { years })}</p>
            <Link
              className="group flex w-fit items-center gap-2 font-bold text-white/80 transition-colors hover:text-white"
              href="/"
            >
              {t('about_link')}
              <BsArrowRight
                aria-hidden
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </Tile>
      </section>

      <section aria-labelledby="process" className="flex flex-col gap-8">
        <div id="process">
          <SectionTitle>{t('process_title')}</SectionTitle>
        </div>
        <SpotlightGrid className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {STEPS.map((key, i) => (
            <Tile key={key} className="flex flex-col gap-3 p-6" delay={i * 0.08}>
              <span className="font-mono text-sm font-bold text-white/50">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="text-xl font-bold">{t(`steps.${key}.title`)}</h3>
              <p className="text-sm leading-relaxed text-white/75">{t(`steps.${key}.text`)}</p>
            </Tile>
          ))}
        </SpotlightGrid>
      </section>

      <section aria-labelledby="faq" className="mx-auto flex w-full max-w-3xl flex-col gap-8">
        <div id="faq">
          <SectionTitle>{t('faq_title')}</SectionTitle>
        </div>
        <div className="flex flex-col gap-3">
          {FAQ.map((key) => (
            <details
              key={key}
              className="card accordion group px-5 py-4 [&_summary::-webkit-details-marker]:hidden"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold">
                {t(`faq.${key}.q`)}
                <LuPlus
                  aria-hidden
                  className="size-5 shrink-0 text-white/60 transition-transform duration-300 group-open:rotate-45"
                />
              </summary>
              <p className="pt-3 text-white/75">{t(`faq.${key}.a`)}</p>
            </details>
          ))}
        </div>
      </section>

      <section aria-labelledby="contact">
        <Tile className="flex flex-col items-center gap-6 px-6 py-12 text-center sm:py-16">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-tl from-[#cc2b5e]/30 to-[#753a88]/30"
          />
          <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-5xl" id="contact">
            {t('final_title')}
          </h2>
          <p className="max-w-xl text-balance text-white/80 sm:text-lg">{t('final_text')}</p>
          <ContactButtons location="services_final" t={t} />
        </Tile>
      </section>
    </main>
  )
}
