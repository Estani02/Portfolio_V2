import { useTranslations } from 'next-intl'

function ExperienceCard() {
  const t = useTranslations('exp')

  return (
    <div className="flex aspect-square flex-col items-center justify-center rounded-2xl bg-gradient-to-tl from-[#a81cb4]/80 to-[#5d1563]/30 p-2 text-center text-[4rem] font-bold uppercase leading-none shadow-2xl shadow-[#5d1563]/30 dark:text-white md:aspect-auto md:text-[5rem] xl:col-start-2 xl:row-start-4 xl:aspect-square xl:text-[6rem]">
      <p>+2</p>
      <p className="mt-2 text-[0.8rem] leading-tight md:text-[1rem] xl:text-[1.25rem]">
        {t('title')}
      </p>
    </div>
  )
}

export default ExperienceCard
