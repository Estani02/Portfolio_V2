import Image from 'next/image'
import { BsArrowRight } from 'react-icons/bs'
import { useTranslations } from 'next-intl'

import bg_gif from '@/assets/images/proyect.gif'
import { Link } from '@/i18n/navigation'

function ProjectsCard() {
  const t = useTranslations('projects')

  return (
    <Link
      className="relative col-span-2 min-h-56 w-full cursor-pointer overflow-hidden rounded-2xl text-white shadow-2xl shadow-white/30 transition duration-300 ease-in-out hover:scale-[103%] hover:shadow-white/50 md:col-span-1 md:row-span-2 xl:col-start-4 xl:row-span-2 xl:row-start-2"
      href="/projects"
    >
      <Image
        fill
        unoptimized
        alt={t('card_alt')}
        className="rounded-2xl object-cover brightness-[0.42]"
        sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 100vw"
        src={bg_gif}
      />
      <div className="relative flex h-full flex-col p-4 md:p-3 xl:p-5">
        <div className="flex-1" />
        <div className="flex flex-1 flex-col justify-end gap-4">
          <div className="flex w-full items-center justify-between">
            <p className="text-2xl font-bold capitalize xl:text-3xl">{t('title')}</p>
            <BsArrowRight aria-hidden className="size-5 text-white/50 md:size-6" />
          </div>
          <div className="text-sm xl:text-base">
            <p>{t('p_1')}</p>
            <p>{t('p_2')}</p>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default ProjectsCard
