'use client'

import { useRef, useState } from 'react'
import { BsPauseFill, BsPlayFill } from 'react-icons/bs'

import { SongWaves } from './SongWaves/SongWaves'

export function PreviewSong({
  song,
  labels,
}: {
  song: string | null
  labels: { play: string; pause: string }
}) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)

  const togglePlay = async () => {
    const audio = audioRef.current

    if (!audio) return

    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)

      return
    }

    try {
      await audio.play()
      setIsPlaying(true)
    } catch {
      // El navegador bloqueó la reproducción o el archivo no está disponible
      setIsPlaying(false)
    }
  }

  return (
    <div className="flex w-fit flex-row items-center pt-1 md:py-4">
      {song ? (
        <audio
          ref={audioRef}
          preload="none"
          src={song}
          onEnded={() => setIsPlaying(false)}
          onPause={() => setIsPlaying(false)}
        />
      ) : null}
      <button
        aria-label={isPlaying ? labels.pause : labels.play}
        className="flex size-[30px] items-center justify-center rounded-full bg-[#1ed760] transition active:scale-90 disabled:cursor-not-allowed disabled:opacity-40 md:size-10"
        disabled={!song}
        type="button"
        onClick={() => void togglePlay()}
      >
        {isPlaying ? (
          <BsPauseFill aria-hidden className="size-4 text-black md:size-6" />
        ) : (
          <BsPlayFill aria-hidden className="size-4 text-black md:size-6" />
        )}
      </button>
      <SongWaves playing={isPlaying} />
    </div>
  )
}
