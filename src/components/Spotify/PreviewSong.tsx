'use client'

import { useRef, useState } from 'react'
import { BsPauseFill, BsPlayFill } from 'react-icons/bs'

/**
 * Botón para escuchar los 30 segundos de vista previa. Expone `data-playing` para que la tarjeta
 * haga girar el disco mientras suena (con `group-has-[[data-playing=true]]`).
 */
export function PreviewSong({
  song,
  labels,
}: {
  song: string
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
    <>
      <audio
        ref={audioRef}
        preload="none"
        src={song}
        onEnded={() => setIsPlaying(false)}
        onPause={() => setIsPlaying(false)}
      />
      <button
        aria-label={isPlaying ? labels.pause : labels.play}
        aria-pressed={isPlaying}
        className="relative z-10 grid size-9 shrink-0 place-items-center rounded-full bg-[#1ed760] text-black shadow-lg shadow-[#1ed760]/25 transition hover:scale-105 active:scale-95"
        data-playing={isPlaying}
        data-track="spotify_preview"
        data-track-action={isPlaying ? 'pause' : 'play'}
        type="button"
        onClick={() => void togglePlay()}
      >
        {isPlaying ? (
          <BsPauseFill aria-hidden className="size-5" />
        ) : (
          <BsPlayFill aria-hidden className="size-5 translate-x-px" />
        )}
      </button>
    </>
  )
}
