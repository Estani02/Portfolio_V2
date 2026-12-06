'use client'

import type { CSSProperties } from 'react'

import { useTranslations } from 'next-intl'
import { useEffect, useRef, useState } from 'react'

import map from '@/data/cordoba-map.json'

/*
  Mapa en vivo de la tarjeta de ViajáYa: calles reales del centro de Córdoba (ver
  scripts/build-cordoba-map.mjs) con autos que circulan respetando las manos. Cada tanto entra un
  pedido: se asigna el auto más cercano por recorrido, va a buscar al pasajero y lo lleva a destino.
  Es una simulación, pero el ciclo es el mismo que resuelve ViajáYa en tiempo real.
*/

type Point = [number, number]

interface Edge {
  from: number
  to: number
  points: Point[]
  length: number
}

/** Recorrido de un auto: los puntos y la distancia acumulada hasta cada uno */
interface Track {
  points: Point[]
  cum: number[]
  total: number
}

interface Car {
  track: Track
  dist: number
  // Esquina a la que llega al terminar `track`, y la anterior (para no pegar la vuelta en U)
  node: number
  from: number
  busy: boolean
}

type Phase = 'waiting' | 'request' | 'pickup' | 'boarding' | 'trip' | 'done'

type Status = Exclude<Phase, 'waiting' | 'boarding'>

interface Scene {
  phase: Phase
  // Lo que dice el estado de abajo; al terminar un viaje queda el último mientras se desvanece
  label: Status
  pickup?: Point
  dropoff?: Point
  route?: string
}

const { width: W, height: H } = map
const NODES = map.nodes as Point[]

const pairs = (flat: number[]) => {
  const points: Point[] = []

  for (let i = 0; i < flat.length; i += 2) points.push([flat[i], flat[i + 1]])

  return points
}

const toPath = (points: Point[]) =>
  points.map(([x, y], i) => `${i ? 'L' : 'M'}${Math.round(x)} ${Math.round(y)}`).join('')

const measure = (points: Point[]) => {
  let total = 0

  for (let i = 1; i < points.length; i++) {
    total += Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1])
  }

  return total
}

// Calles (para dibujar) y red de esquinas (para los autos), armadas una sola vez
const OUT: Edge[][] = NODES.map(() => [])
let mainStreets = ''
let localStreets = ''

for (const [from, to, oneway, main, ...flat] of map.edges) {
  const points = pairs(flat)

  if (main) mainStreets += toPath(points)
  else localStreets += toPath(points)
  if (from < 0) continue
  const length = measure(points)

  OUT[from].push({ from, to, points, length })
  if (!oneway) OUT[to].push({ from: to, to: from, points: [...points].reverse(), length })
}

// Velocidades en unidades del mapa por segundo (el mapa mide 1000 de ancho, unos 2 km)
const CRUISE = 38
const DISPATCHED = 75
const CARS = 7

const random = <T,>(items: T[]) => items[Math.floor(Math.random() * items.length)]

const track = (points: Point[]): Track => {
  const cum = [0]

  for (let i = 1; i < points.length; i++) {
    cum.push(
      cum[i - 1] + Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]),
    )
  }

  return { points, cum, total: cum[cum.length - 1] }
}

/** Posición y rumbo (en grados) a `dist` del comienzo del recorrido */
const at = ({ points, cum }: Track, dist: number): [number, number, number] => {
  let i = 1

  while (i < points.length - 1 && cum[i] < dist) i++
  const [x0, y0] = points[i - 1]
  const [x1, y1] = points[i] ?? points[i - 1]
  const span = cum[i] - cum[i - 1] || 1
  const k = Math.min(1, Math.max(0, (dist - cum[i - 1]) / span))

  return [x0 + (x1 - x0) * k, y0 + (y1 - y0) * k, (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI]
}

/** Lo que le falta recorrer: desde donde está hasta el final */
const remaining = (t: Track, dist: number): Point[] => {
  const [x, y] = at(t, dist)
  let i = 1

  while (i < t.points.length && t.cum[i] <= dist) i++

  return [[x, y], ...t.points.slice(i)]
}

/** Camino más corto (Dijkstra) desde una esquina a todas las demás */
const shortest = (from: number) => {
  const dist = new Float64Array(NODES.length).fill(Infinity)
  const via: (Edge | null)[] = NODES.map(() => null)
  const done = new Uint8Array(NODES.length)

  dist[from] = 0
  for (;;) {
    let u = -1

    for (let i = 0; i < NODES.length; i++) if (!done[i] && (u < 0 || dist[i] < dist[u])) u = i
    if (u < 0 || dist[u] === Infinity) break
    done[u] = 1
    for (const edge of OUT[u]) {
      if (dist[u] + edge.length < dist[edge.to]) {
        dist[edge.to] = dist[u] + edge.length
        via[edge.to] = edge
      }
    }
  }

  return { dist, via }
}

/** Los puntos del camino más corto entre dos esquinas (sin la primera, que ya es donde está) */
const route = (from: number, to: number) => {
  const { via } = shortest(from)
  const edges: Edge[] = []

  for (let edge = via[to]; edge; edge = via[edge.from]) edges.unshift(edge)

  return {
    points: edges.flatMap((edge) => edge.points.slice(1)),
    last: edges.length ? edges[edges.length - 1].from : from,
  }
}

/** Sigue por la cuadra que toque al llegar a una esquina, sin volver por donde vino */
const wander = (car: Car) => {
  while (car.dist >= car.track.total) {
    const options = OUT[car.node]
    const ahead = options.filter((edge) => edge.to !== car.from)
    const edge = random(ahead.length ? ahead : options)

    car.dist -= car.track.total
    car.track = track(edge.points)
    car.from = edge.from
    car.node = edge.to
  }
}

/** Parte del mapa que se ve (el SVG recorta lo que sobra, como `object-fit: cover`) */
interface View {
  x: number
  y: number
  w: number
  h: number
  // Unidades del mapa por píxel de pantalla, para que autos y pines midan siempre lo mismo
  unit: number
}

/**
 * Esquinas donde puede aparecer un pedido o un destino: a la vista, en la parte clara del mapa (a
 * la izquierda se apaga detrás del texto) y lejos de la flecha (arriba a la derecha) y del estado
 * (abajo a la izquierda). Los pedidos, todavía más a la derecha, para que el viaje cruce el mapa.
 */
const visibleNodes = ({ x, y, w, h }: View, area: 'pickup' | 'dropoff') =>
  NODES.flatMap(([nx, ny], i) => {
    const px = (nx - x) / w
    const py = (ny - y) / h
    const ok =
      px > 0.06 &&
      px < 0.94 &&
      py > 0.1 &&
      py < 0.9 &&
      OUT[i].length > 0 &&
      !(px > 0.85 && py < 0.25) &&
      !(px < 0.45 && py > 0.75) &&
      (area === 'pickup' ? px > 0.55 : px > 0.42)

    return ok ? [i] : []
  })

/** Mapa decorativo que llena la tarjeta; `accent` es el color de la marca */
export function RideMap({ accent }: { accent: string }) {
  const t = useTranslations('ride_map')
  const svgRef = useRef<SVGSVGElement>(null)
  const carRefs = useRef<(SVGGElement | null)[]>([])
  const routeRef = useRef<SVGPathElement>(null)
  const [view, setView] = useState<View | null>(null)
  const [scene, setScene] = useState<Scene>({ phase: 'waiting', label: 'request' })

  // Qué parte del mapa se ve, según el tamaño de la tarjeta
  useEffect(() => {
    const svg = svgRef.current

    if (!svg) return
    const update = () => {
      const { width, height } = svg.getBoundingClientRect()

      if (!width || !height) return
      const scale = Math.max(width / W, height / H)
      const w = width / scale
      const h = height / scale

      setView({ x: (W - w) / 2, y: (H - h) / 2, w, h, unit: 1 / scale })
    }
    const observer = new ResizeObserver(update)

    update()
    observer.observe(svg)

    return () => observer.disconnect()
  }, [])

  const viewRef = useRef(view)

  useEffect(() => {
    viewRef.current = view
  }, [view])
  const ready = view !== null

  // La simulación: corre en cada cuadro y solo vuelve a React cuando cambia la etapa del viaje
  useEffect(() => {
    if (!ready) return
    const svg = svgRef.current!
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const cars: Car[] = Array.from({ length: CARS }, () => {
      const edge = random(OUT.flat())

      return {
        track: track(edge.points),
        dist: Math.random() * edge.length,
        node: edge.to,
        from: edge.from,
        busy: false,
      }
    })

    let phase: Phase = 'waiting'
    let timer = 1.2
    let active = -1
    let pickup = -1
    let dropoff = -1

    const draw = () => {
      cars.forEach((car, i) => {
        const el = carRefs.current[i]

        if (!el) return
        const [x, y, angle] = at(car.track, car.dist)

        el.setAttribute(
          'transform',
          `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${angle.toFixed(0)})`,
        )
        el.dataset.busy = String(car.busy)
      })
      // El recorrido se va borrando detrás del auto: queda visible solo lo que le falta
      if (routeRef.current && active >= 0) {
        const car = cars[active]

        routeRef.current.style.strokeDasharray = `0 ${car.dist} ${car.track.total + 1}`
      }
    }

    const dispatch = (car: Car, to: number) => {
      const { points, last } = route(car.node, to)

      car.track = track([...remaining(car.track, car.dist), ...points])
      car.dist = 0
      car.node = to
      car.from = last

      return toPath(car.track.points)
    }

    const step = (dt: number) => {
      const current = viewRef.current

      cars.forEach((car, i) => {
        if (i === active && (phase === 'boarding' || phase === 'done')) return
        car.dist += (car.busy ? DISPATCHED : CRUISE) * dt
        if (!car.busy) wander(car)
      })
      timer -= dt

      if (phase === 'waiting' && timer <= 0 && current) {
        const options = visibleNodes(current, 'pickup')

        if (!options.length) return
        pickup = random(options)
        phase = 'request'
        timer = 1.6
        setScene({ phase, label: phase, pickup: NODES[pickup] })
      } else if (phase === 'request' && timer <= 0) {
        // El auto libre más cercano por recorrido (no en línea recta: hay manos y cuadras)
        const toPickup = (car: Car) => car.track.total - car.dist + shortest(car.node).dist[pickup]

        active = cars.reduce((best, car, i) => (toPickup(car) < toPickup(cars[best]) ? i : best), 0)
        cars[active].busy = true
        phase = 'pickup'
        setScene({
          phase,
          label: phase,
          pickup: NODES[pickup],
          route: dispatch(cars[active], pickup),
        })
      } else if (phase === 'pickup' && cars[active].dist >= cars[active].track.total) {
        cars[active].dist = cars[active].track.total
        phase = 'boarding'
        timer = 0.8
      } else if (phase === 'boarding' && timer <= 0 && current) {
        // Un destino ni muy cerca ni muy lejos de donde lo buscó
        const { dist } = shortest(pickup)
        const options = visibleNodes(current, 'dropoff').filter((i) => i !== pickup)
        const fits = options.filter((i) => dist[i] > current.w * 0.3 && dist[i] < current.w * 0.9)

        dropoff = random(fits.length ? fits : options)
        phase = 'trip'
        setScene({
          phase,
          label: phase,
          dropoff: NODES[dropoff],
          route: dispatch(cars[active], dropoff),
        })
      } else if (phase === 'trip' && cars[active].dist >= cars[active].track.total) {
        cars[active].dist = cars[active].track.total
        phase = 'done'
        timer = 1.4
        setScene({ phase, label: phase, dropoff: NODES[dropoff] })
      } else if (phase === 'done' && timer <= 0) {
        // Queda libre y sigue circulando desde donde dejó al pasajero
        const car = cars[active]

        car.busy = false
        car.track = track([NODES[dropoff], NODES[dropoff]])
        car.dist = 0
        active = -1
        phase = 'waiting'
        timer = 1.5
        setScene((previous) => ({ phase: 'waiting', label: previous.label }))
      }
    }

    draw()
    if (reduced) return

    let frame = 0
    let last = 0
    let visible = true
    const loop = (now: number) => {
      // Tope por si la pestaña estuvo en segundo plano: que no salten de golpe
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0

      last = now
      step(dt)
      draw()
      frame = requestAnimationFrame(loop)
    }
    // Fuera de pantalla no hace falta calcular nada
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !visible) {
        visible = true
        last = 0
        frame = requestAnimationFrame(loop)
      } else if (!entry.isIntersecting && visible) {
        visible = false
        cancelAnimationFrame(frame)
      }
    })

    frame = requestAnimationFrame(loop)
    observer.observe(svg)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [ready])

  const u = view?.unit ?? 1.5
  const { phase, label, pickup, dropoff, route: routePath } = scene

  return (
    <div
      aria-hidden
      // `--ride` pinta el viaje: el color de la marca en el tema oscuro; en el claro, la tarjeta ya es
      // de ese mismo azul y no se distinguiría, así que va un índigo oscuro
      className="pointer-events-none absolute inset-0 [--ride:#1e1b4b] dark:[--ride:var(--accent)]"
      style={{ '--accent': accent } as CSSProperties}
    >
      <svg
        ref={svgRef}
        // Detrás del texto de la tarjeta el mapa se apaga, para que se lea bien
        className="size-full [mask-image:linear-gradient(105deg,rgba(0,0,0,0.3)_25%,#000_60%)]"
        preserveAspectRatio="xMidYMid slice"
        viewBox={`0 0 ${W} ${H}`}
      >
        <path
          className="stroke-white/[0.09]"
          d={localStreets}
          fill="none"
          strokeLinecap="round"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
        <path
          className="stroke-white/[0.16]"
          d={mainStreets}
          fill="none"
          strokeLinecap="round"
          strokeWidth={2}
          vectorEffect="non-scaling-stroke"
        />

        {routePath && (phase === 'pickup' || phase === 'trip') ? (
          <path
            key={routePath}
            ref={routeRef}
            className={`stroke-[var(--ride)] ${phase === 'pickup' ? 'opacity-50' : ''}`}
            d={routePath}
            fill="none"
            // Con punta redonda, el tramo vacío del principio se vería como un punto suelto
            strokeLinecap="butt"
            strokeLinejoin="round"
            // Grosor en unidades del mapa (sin `non-scaling-stroke`): así el trazo que se borra se
            // mide en las mismas unidades que el recorrido del auto y van sincronizados
            strokeWidth={(phase === 'pickup' ? 1.5 : 2.5) * u}
          />
        ) : null}

        {/* Pasajero esperando: late mientras se busca chofer */}
        {pickup && (phase === 'request' || phase === 'pickup') ? (
          <g transform={`translate(${pickup[0]} ${pickup[1]})`}>
            {phase === 'request' ? (
              <circle
                className="origin-center fill-[var(--ride)] [transform-box:fill-box] motion-safe:animate-ping"
                r={6 * u}
              />
            ) : null}
            <circle
              className="fill-[var(--ride)] stroke-white"
              r={4.5 * u}
              strokeWidth={1.5}
              vectorEffect="non-scaling-stroke"
            />
          </g>
        ) : null}

        {/* Destino: un cuadradito, como la bandera de llegada */}
        {dropoff && (phase === 'trip' || phase === 'done') ? (
          <g transform={`translate(${dropoff[0]} ${dropoff[1]})`}>
            {phase === 'done' ? (
              <circle
                className="origin-center fill-white [transform-box:fill-box] motion-safe:animate-ping"
                r={6 * u}
              />
            ) : null}
            <rect
              className="fill-white stroke-[var(--ride)]"
              height={8 * u}
              rx={1.5 * u}
              strokeWidth={2}
              vectorEffect="non-scaling-stroke"
              width={8 * u}
              x={-4 * u}
              y={-4 * u}
            />
          </g>
        ) : null}

        {/* Los autos: los ubica la simulación en cada cuadro */}
        {view
          ? Array.from({ length: CARS }, (_, i) => (
              <g
                key={i}
                ref={(el) => {
                  carRefs.current[i] = el
                }}
                className="group/car"
                transform="translate(-100 -100)"
              >
                <circle
                  className="fill-[var(--ride)] opacity-0 transition-opacity duration-500 group-data-[busy=true]/car:opacity-30"
                  r={10 * u}
                />
                <rect
                  className="fill-white/75 transition-[fill] duration-500 group-data-[busy=true]/car:fill-[var(--ride)]"
                  height={5.5 * u}
                  rx={2 * u}
                  width={11 * u}
                  x={-5.5 * u}
                  y={-2.75 * u}
                />
              </g>
            ))
          : null}
      </svg>

      {/* Qué está pasando, abajo a la izquierda */}
      <p
        className={`absolute bottom-4 left-5 flex items-center gap-1.5 rounded-full bg-black/40 px-2.5 py-1 text-[11px] font-medium text-white/80 backdrop-blur-sm transition-opacity duration-500 ${
          phase === 'waiting' ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <span className="relative flex size-1.5">
          {label === 'request' ? (
            <span className="absolute inset-0 rounded-full bg-[var(--ride)] motion-safe:animate-ping" />
          ) : null}
          <span
            className={`relative size-1.5 rounded-full ${label === 'done' ? 'bg-emerald-400' : 'bg-[var(--ride)]'}`}
          />
        </span>
        {t(label)}
      </p>

      <p className="absolute bottom-1.5 right-3 text-[9px] text-white/30">{map.attribution}</p>
    </div>
  )
}
