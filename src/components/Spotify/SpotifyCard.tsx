import Image from 'next/image'
import { getTranslations } from 'next-intl/server'
import { FaSpotify } from 'react-icons/fa'

import noise from '@/assets/images/loading.gif'
import { getRecentTrack } from '@/lib/spotify'

import { Marquee } from '../Marquee/Marquee'

import { PreviewSong } from './PreviewSong'

export default async function SpotifyCard() {
  const [track, t] = await Promise.all([getRecentTrack(), getTranslations('spotify')])
  const cover = track?.cover ?? noise
  const alt = track ? t('cover_alt', { name: track.name }) : ''

  return (
    <section className="tile relative isolate flex h-fit w-full max-w-md justify-center overflow-hidden rounded-2xl text-white/50 shadow-2xl shadow-white/30 backdrop-blur-sm md:max-w-lg md:flex-col">
      <Image
        fill
        alt=""
        className="-z-10 object-cover brightness-[.40] dark:brightness-[.20]"
        draggable={false}
        sizes="512px"
        src={cover}
        unoptimized={!track}
      />
      <div className="flex w-full gap-3 p-3 md:p-4 md:pb-6">
        <Image
          alt={alt}
          className="size-20 shrink-0 object-cover md:size-[150px]"
          draggable={false}
          height={150}
          src={cover}
          unoptimized={!track}
          width={150}
        />
        <div className="flex min-w-0 flex-1 flex-col">
          <p className="flex items-center gap-2 text-xs font-bold md:text-lg">
            <FaSpotify aria-hidden className="size-4 shrink-0 text-[#1ed760] md:size-5" />
            {t('recently')}
          </p>
          {track ? (
            <>
              <Marquee link={track.url} text={track.name} />
              <p className="truncate text-xs md:text-sm">{track.artist}</p>
              <PreviewSong
                labels={{ play: t('play'), pause: t('pause') }}
                song={track.previewUrl}
              />
            </>
          ) : (
            <p className="py-3 text-sm md:text-base">{t('unavailable')}</p>
          )}
        </div>
      </div>
    </section>
  )
}
