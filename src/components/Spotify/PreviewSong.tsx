'use client'

import type { CSSProperties } from 'react'

import { useCallback, useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { BsPauseFill, BsPlayFill } from 'react-icons/bs'
import { LuLoaderCircle, LuVolumeX } from 'react-icons/lu'

type Status = 'idle' | 'loading' | 'playing' | 'error'

interface Graph {
  context: AudioContext
  analyser: AnalyserNode
  data: Uint8Array<ArrayBuffer>
}

const BARS = 12
// Con fftSize 128 hay 64 bandas de ~345 Hz; las barras toman de la 1 a la 48 (hasta ~16 kHz)
const FFT_SIZE = 128
const FIRST_BIN = 1
const LAST_BIN = 48
// Reparto logarítmico: el oído distingue mucho más en los graves, así cada barra "se mueve" parecido
const BANDS = Array.from({ length: BARS }, (_, i) => {
  const at = (step: number) => Math.floor(FIRST_BIN * (LAST_BIN / FIRST_BIN) ** (step / BARS))
  const start = at(i)

  return [start, Math.max(start + 1, at(i + 1))] as const
})
// Los graves van al centro y los agudos hacia los costados, alternando: así se lee como una onda
// y no como una escalera que baja de izquierda a derecha
const ORDER = Array.from({ length: BARS }, (_, position) => {
  const fromCenter = position - (BARS - 1) / 2

  return Math.round(Math.abs(fromCenter) * 2 - (fromCenter < 0 ? 0 : 1))
})
// Alturas de reposo (y de las barras quietas con movimiento reducido): una onda, no una pared
const REST = BANDS.map((_, i) => 0.35 + 0.3 * Math.sin((i / (BARS - 1)) * Math.PI))
// Apagadas, las barras quedan como una línea
const FLAT = 0.12
// Cuánto tardan en crecer al darle play
const RAMP_MS = 450

/**
 * Ondas de la vista previa. Si el navegador deja leer el audio, cada barra sigue una banda de
 * frecuencias de verdad; si no, se mueven con una animación CSS que solo lo imita.
 *
 * No aparecen de golpe: al darle play se abre su lugar (empujando el link de al lado) y las barras
 * crecen desde una línea; al pausar bajan y el lugar se cierra.
 */
function Waves({ graph, on }: { graph: Graph | null; on: boolean }) {
  const barsRef = useRef<(HTMLSpanElement | null)[]>([])
  const reduceMotion = useReducedMotion()
  // Con el audio real, el movimiento lo maneja cada frame y la transición CSS solo estorbaría
  const live = on && Boolean(graph) && !reduceMotion

  useEffect(() => {
    const bars = barsRef.current

    if (!live || !graph) {
      // Encendidas pero sin audio real: quedan en reposo (o las anima el CSS); apagadas, a la línea
      bars.forEach((bar, i) => {
        if (bar) bar.style.transform = `scaleY(${on ? REST[i] : FLAT})`
      })

      return
    }

    const startedAt = performance.now()
    let frame = 0

    const draw = (now: number) => {
      // Entrada suave (ease-out) desde la línea hasta el nivel real
      const ramp = 1 - (1 - Math.min(1, (now - startedAt) / RAMP_MS)) ** 3

      graph.analyser.getByteFrequencyData(graph.data)

      BANDS.forEach(([start, end], i) => {
        let sum = 0

        for (let bin = start; bin < end; bin++) sum += graph.data[bin] ?? 0
        // La curva hace que los golpes resalten sobre el resto; los agudos traen menos energía y
        // se compensan un poco para que no queden siempre abajo
        const level = Math.min(1, (sum / (end - start) / 255) ** 1.6 * (1 + (i / BARS) * 0.6))
        const bar = bars[ORDER.indexOf(i)]

        if (bar) bar.style.transform = `scaleY(${FLAT + level * (1 - FLAT) * ramp})`
      })
      frame = requestAnimationFrame(draw)
    }

    frame = requestAnimationFrame(draw)

    return () => cancelAnimationFrame(frame)
  }, [graph, live, on])

  return (
    <span
      aria-hidden
      // 12 barras de 3px con 3px entre ellas = 69px. Cerrada, el margen negativo se come el `gap`
      // de la fila para que no quede un hueco
      className={`flex h-7 shrink-0 items-center gap-[3px] overflow-hidden transition-[width,margin,opacity] duration-500 ease-out motion-reduce:transition-none ${
        on ? 'w-[69px] opacity-100' : '-ml-3 w-0 opacity-0'
      }`}
    >
      {REST.map((_, i) => (
        <span
          key={i}
          ref={(element) => {
            barsRef.current[i] = element
          }}
          className={`h-full w-[3px] shrink-0 rounded-full bg-[#1ed760] ${
            live ? '' : 'transition-transform duration-500 ease-out'
          } ${
            on && !graph
              ? 'motion-safe:animate-[eq_var(--eq-speed)_ease-in-out_infinite_alternate]'
              : ''
          }`}
          style={
            {
              transform: `scaleY(${FLAT})`,
              '--eq-speed': `${0.35 + (i % 4) * 0.12}s`,
              animationDelay: `${-i * 0.17}s`,
            } as CSSProperties
          }
        />
      ))}
    </span>
  )
}

/**
 * Botón para escuchar los 30 segundos de vista previa, con las ondas mientras suena.
 *
 * Expone `data-playing` y `data-status` para que la tarjeta reaccione con
 * `group-has-[[data-playing=true]]`: el disco gira, la hora se esconde y aparecen las ondas.
 */
export function PreviewSong({
  song,
  labels,
}: {
  song: string
  labels: { play: string; pause: string; loading: string; error: string }
}) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [status, setStatus] = useState<Status>('idle')
  const [graph, setGraph] = useState<Graph | null>(null)

  // El audio pasa por Web Audio para poder leer sus frecuencias. Se arma en el primer play porque
  // el navegador solo deja crear el AudioContext después de un click.
  const connect = useCallback(
    (audio: HTMLAudioElement) => {
      if (graph) return graph
      const AudioContextClass =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext

      if (!AudioContextClass) return null

      try {
        const context = new AudioContextClass()
        const analyser = context.createAnalyser()

        analyser.fftSize = FFT_SIZE
        analyser.smoothingTimeConstant = 0.78
        // Rango más amplio que el de fábrica (-100 a -30 dB): si no, con música comprimida las barras
        // quedan casi siempre al máximo y se ven como una pared
        analyser.minDecibels = -80
        analyser.maxDecibels = -12
        context.createMediaElementSource(audio).connect(analyser)
        analyser.connect(context.destination)

        const created = { context, analyser, data: new Uint8Array(analyser.frequencyBinCount) }

        setGraph(created)

        return created
      } catch {
        // Sin Web Audio el audio suena igual; las ondas usan la animación CSS
        return null
      }
    },
    [graph],
  )

  useEffect(() => () => void graph?.context.close(), [graph])

  const toggle = async () => {
    const audio = audioRef.current

    if (!audio || status === 'error' || status === 'loading') return

    if (status === 'playing') {
      audio.pause()

      return
    }

    setStatus('loading')
    // El contexto arranca suspendido en Safari y Chrome: si no se reanuda, el audio no se escucha
    await connect(audio)?.context.resume()

    try {
      await audio.play()
      setStatus('playing')
    } catch (error) {
      // NotAllowedError/AbortError: el navegador frenó el play o se pausó enseguida; no es un error
      const blocked = error instanceof DOMException && error.name !== 'NotSupportedError'

      setStatus(blocked ? 'idle' : 'error')
    }
  }

  const label = {
    idle: labels.play,
    loading: labels.loading,
    playing: labels.pause,
    error: labels.error,
  }[status]

  return (
    <>
      <audio
        ref={audioRef}
        // Deezer responde con CORS abierto: así el navegador deja leer las frecuencias del audio
        crossOrigin="anonymous"
        preload="none"
        src={song}
        onEnded={() => setStatus('idle')}
        onError={() => setStatus('error')}
        onPause={() => setStatus((current) => (current === 'error' ? current : 'idle'))}
      />
      <button
        aria-label={label}
        aria-pressed={status === 'playing'}
        className={`relative z-10 grid size-9 shrink-0 place-items-center rounded-full transition ${
          status === 'error'
            ? 'cursor-not-allowed border border-white/15 text-white/40'
            : 'bg-[#1ed760] text-black shadow-lg shadow-[#1ed760]/25 hover:scale-105 active:scale-95'
        }`}
        data-playing={status === 'playing'}
        data-status={status}
        data-track="spotify_preview"
        data-track-action={status === 'playing' ? 'pause' : 'play'}
        disabled={status === 'error'}
        title={label}
        type="button"
        onClick={() => void toggle()}
      >
        {status === 'playing' ? <BsPauseFill aria-hidden className="size-5" /> : null}
        {status === 'idle' ? <BsPlayFill aria-hidden className="size-5 translate-x-px" /> : null}
        {status === 'loading' ? (
          <LuLoaderCircle aria-hidden className="size-4 motion-safe:animate-spin" />
        ) : null}
        {status === 'error' ? <LuVolumeX aria-hidden className="size-4" /> : null}
      </button>

      {status === 'error' ? null : <Waves graph={graph} on={status === 'playing'} />}
      {status === 'error' ? (
        <span className="text-xs text-white/50 motion-safe:animate-fade-in" role="status">
          {labels.error}
        </span>
      ) : null}
    </>
  )
}
