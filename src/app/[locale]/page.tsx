import type { Locale } from '@/i18n/routing'

import { getTranslations, setRequestLocale } from 'next-intl/server'

import AboutTile from '@/components/bento/AboutTile'
import BookflowTile from '@/components/bento/BookflowTile'
import CertificateTile from '@/components/bento/CertificateTile'
import ContactTile from '@/components/bento/ContactTile'
import ExperienceTile from '@/components/bento/ExperienceTile'
import { JsonLd, person } from '@/components/JsonLd'
import IntroTile from '@/components/bento/IntroTile'
import ProjectTile from '@/components/bento/ProjectTile'
import { RideMap } from '@/components/bento/RideMap'
import SettingsTile from '@/components/bento/SettingsTile'
import SpotifyTile from '@/components/bento/SpotifyTile'
import StackTile from '@/components/bento/StackTile'
import WeatherTile from '@/components/bento/WeatherTile'
import { SpotlightGrid } from '@/components/motion/SpotlightGrid'
import { PROJECTS } from '@/data/projects'
import { SITE_URL } from '@/lib/site'

// La página se regenera en segundo plano como mucho una vez por minuto (Spotify).
// El clima y el fútbol tienen su propia caché más larga.
export const revalidate = 60

/*
  Tamaño y lugar de cada tarjeta. El orden del HTML es el orden en mobile (2 columnas);
  desde lg la grilla es de 4 columnas x 5 filas y cada tarjeta tiene su posición fija:

    ┌─────────────┬─────────────┐
    │ intro       │ viajaya     │
    │             ├──────┬──────┤
    │             │ exp  │ wayla│
    ├──────┬──────┼──────┤      │
    │ about│ stack│ cont.│      │
    │      │      ├──────┴──────┤
    │      │      │ spotify     │
    ├──────┼──────┼──────┬──────┤
    │ tall.│ henry│ clima│ pref.│
    └──────┴──────┴──────┴──────┘

  Spotify va a dos columnas: en una sola no entran la portada, el disco y los controles.
*/
const LAYOUT = {
  intro: 'col-span-2 min-h-[26rem] lg:min-h-0 lg:col-start-1 lg:row-start-1 lg:row-span-2',
  viajaya:
    'col-span-2 aspect-[16/11] sm:aspect-[16/8] lg:aspect-auto lg:col-start-3 lg:row-start-1',
  experience: 'aspect-square lg:aspect-auto lg:col-start-3 lg:row-start-2',
  wayla: 'row-span-2 lg:col-start-4 lg:row-start-2',
  contact: 'aspect-square lg:aspect-auto lg:col-start-3 lg:row-start-3',
  about: 'col-span-2 lg:col-span-1 lg:col-start-1 lg:row-start-3 lg:row-span-2',
  stack:
    'col-span-2 h-[22rem] sm:h-[23rem] lg:h-auto lg:col-span-1 lg:col-start-2 lg:row-start-3 lg:row-span-2',
  spotify: 'col-span-2 lg:col-start-3 lg:row-start-4',
  weather: 'aspect-square lg:aspect-auto lg:col-start-3 lg:row-start-5',
  settings: 'aspect-square lg:aspect-auto lg:col-start-4 lg:row-start-5',
  bookflow: 'col-span-2 min-h-56 lg:min-h-0 lg:col-span-1 lg:col-start-1 lg:row-start-5',
  certificate: 'col-span-2 min-h-48 lg:min-h-0 lg:col-span-1 lg:col-start-2 lg:row-start-5',
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = (await params) as { locale: Locale }

  setRequestLocale(locale)

  const [viajaya, wayla] = PROJECTS.filter((project) => project.featured)
  const t = await getTranslations('header')
  const structuredData = {
    '@graph': [
      person(t('position')),
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: 'Estanislao Olmedo',
        url: SITE_URL,
        inLanguage: ['es', 'en', 'pt'],
      },
    ],
  }

  return (
    <main className="relative mx-auto w-full max-w-[1400px] px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
      <JsonLd data={structuredData} />
      <p className="absolute right-5 top-1 text-[10px] text-white/40 sm:right-7 lg:right-9 lg:top-3">
        BETA
      </p>
      <SpotlightGrid
        className="grid grid-flow-row-dense grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:grid-rows-[repeat(5,200px)] xl:grid-rows-[repeat(5,224px)]"
        id="about"
      >
        <IntroTile className={LAYOUT.intro} />
        <ProjectTile
          className={LAYOUT.viajaya}
          delay={0.08}
          project={viajaya}
          variant="wide"
          visual={<RideMap accent={viajaya.accent} />}
        />
        <ExperienceTile className={LAYOUT.experience} delay={0.16} />
        <ProjectTile className={LAYOUT.wayla} delay={0.24} project={wayla} variant="tall" />
        <ContactTile className={LAYOUT.contact} delay={0.12} />
        <AboutTile className={LAYOUT.about} />
        <StackTile className={LAYOUT.stack} delay={0.06} />
        <SpotifyTile className={LAYOUT.spotify} delay={0.12} />
        <WeatherTile className={LAYOUT.weather} delay={0.06} locale={locale} />
        <SettingsTile className={LAYOUT.settings} delay={0.18} />
        <BookflowTile className={LAYOUT.bookflow} />
        <CertificateTile className={LAYOUT.certificate} delay={0.12} />
      </SpotlightGrid>
    </main>
  )
}
