import { useTranslations } from 'next-intl'

import Reveal from './Reveal/Reveal'

function AboutMe() {
  const t = useTranslations('about')

  return (
    <div className="col-span-2 flex h-fit flex-col gap-5 py-2 text-base md:col-span-3 md:gap-8 md:text-xl lg:text-2xl xl:col-start-1 xl:row-start-2 xl:py-0">
      <Reveal content={t('products')} />
      <Reveal content={t('realtime')} />
      <Reveal content={t('architecture')} />
      <Reveal content={t('leadership')} />
      <Reveal content={t('ai')} />
    </div>
  )
}

export default AboutMe
