import { useTranslations } from 'next-intl'
import { MdOpenInNew } from 'react-icons/md'

import GmailIcon from '@/assets/svgs/GmailIcon'

function EmailCard() {
  const t = useTranslations('social')

  return (
    <a
      aria-label={t('email')}
      className="relative flex flex-col items-center justify-center gap-3 rounded-2xl bg-gradient-to-br from-[#C62828]/80 to-[#C62828]/30 p-4 shadow-2xl shadow-[#C62828]/30 transition duration-300 ease-in-out hover:scale-[103%] hover:shadow-[#C62828]/50 max-xl:aspect-square md:p-5"
      href="mailto:estaniolmedo@gmail.com"
      title="estaniolmedo@gmail.com"
    >
      <GmailIcon className="size-full max-w-[293px] xl:h-[293px]" />
      <MdOpenInNew
        aria-hidden
        className="absolute right-2 top-2 size-4 text-white/50 md:right-5 md:top-5 md:size-6"
      />
    </a>
  )
}

export default EmailCard
