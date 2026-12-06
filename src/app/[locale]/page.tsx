import type { Locale } from '@/i18n/routing'

import { setRequestLocale } from 'next-intl/server'
import * as motion from 'motion/react-client'

import Header from '@/components/Header'
import MeetCard from '@/components/MeetCard'
import CertificateCard from '@/components/CertificateCard'
import SpotifyCard from '@/components/Spotify/SpotifyCard'
import WeatherCard from '@/components/Weather/WeatherCard'
import AboutMe from '@/components/AboutMe'
import LinkedinCard from '@/components/LinkedinCard'
import EmailCard from '@/components/EmailCard'
import GitHubCard from '@/components/GitHubCard'
import ProjectsCard from '@/components/ProjectsCard'
import ThemesCard from '@/components/ThemesCard'
import LanguageCard from '@/components/LanguageCard'
import SkillsCard from '@/components/SkillsCard'
import FootballCard from '@/components/FootballCard'
import ExperienceCard from '@/components/ExperienceCard'
import PositionCard from '@/components/PositionCard'
import { SpotlightGrid } from '@/components/motion/SpotlightGrid'
import { enter } from '@/components/motion/tile'

// La página se regenera en segundo plano como mucho una vez por minuto (Spotify).
// El clima y el fútbol tienen su propia caché más larga.
export const revalidate = 60

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = (await params) as { locale: Locale }

  setRequestLocale(locale)

  return (
    <main className="relative mx-4 my-5 flex flex-col gap-20 sm:mx-5 xl:m-[50px]">
      <p className="absolute right-0 top-0 text-xs text-white/50 md:text-sm">BETA</p>
      <Header />
      {/*
        Mobile: 2 columnas · Tablet: 3 columnas · Escritorio (xl): grilla 4x5 con posiciones fijas.
        El orden del HTML es el orden en mobile; en xl cada tarjeta se ubica con col-start/row-start.
      */}
      <SpotlightGrid
        className="grid w-full scroll-mt-5 grid-flow-row-dense grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4 xl:grid-rows-5 xl:gap-8"
        id="about"
      >
        <motion.div
          data-reveal
          className="col-span-2 flex items-end justify-center xl:col-start-2 xl:row-start-1"
          {...enter(0.06)}
        >
          <SpotifyCard />
        </motion.div>
        <ThemesCard />
        <LanguageCard />
        <AboutMe />
        <LinkedinCard />
        <GitHubCard />
        {/* En xl el mail y la reunión van apilados en una misma celda; en mobile son dos tarjetas */}
        <div className="contents xl:col-start-2 xl:row-start-3 xl:grid xl:max-h-[333px] xl:grid-rows-2 xl:gap-5">
          <EmailCard />
          <MeetCard />
        </div>
        <ProjectsCard />
        <WeatherCard locale={locale} />
        <ExperienceCard />
        <PositionCard />
        <SkillsCard />
        <FootballCard locale={locale} />
        <CertificateCard />
      </SpotlightGrid>
    </main>
  )
}
