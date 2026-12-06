/**
 * Arma `src/data/cordoba-map.json`, el mapa de la tarjeta de ViajáYa: las calles reales del centro
 * de Córdoba (Centro, Nueva Córdoba y Güemes) sacadas de OpenStreetMap.
 *
 *   node scripts/build-cordoba-map.mjs              # descarga la zona de la API de OpenStreetMap
 *   node scripts/build-cordoba-map.mjs zona.osm     # o usa un archivo ya descargado
 *
 * Guarda solo lo que usa la tarjeta:
 * - `nodes`: las esquinas, en coordenadas de un lienzo de `width` × `height`.
 * - `edges`: cada cuadra, de esquina a esquina: [desde, hasta, sentido, avenida, ...puntos x,y].
 *   `sentido` es 0 si es doble mano y 1 si solo se puede ir de `desde` a `hasta`. `desde` y `hasta`
 *   son -1 en las cuadras que solo se dibujan (las que salen del recuadro o no conectan con el
 *   resto): los autos andan solo por la red donde se puede ir de cualquier esquina a cualquier otra.
 *
 * Datos © OpenStreetMap contributors, con licencia ODbL: la tarjeta muestra la atribución.
 */
import { readFileSync, writeFileSync } from 'node:fs'

// Recuadro: oeste, sur, este, norte
const BBOX = [-64.198, -31.4262, -64.176, -31.4168]
const WIDTH = 1000
const OUT = new URL('../src/data/cordoba-map.json', import.meta.url)

// Calles por donde andan autos; las avenidas se dibujan más gruesas
const DRIVABLE = /^(primary|secondary|tertiary|residential|unclassified|living_street)(_link)?$/
const MAIN = /^(primary|secondary|tertiary)(_link)?$/

const xml = process.argv[2]
  ? readFileSync(process.argv[2], 'utf8')
  : await (
      await fetch(`https://api.openstreetmap.org/api/0.6/map?bbox=${BBOX.join(',')}`, {
        headers: { 'User-Agent': 'portfolio-map-build/1.0' },
      })
    ).text()

// El XML de OpenStreetMap es muy regular: alcanza con expresiones regulares
const attr = (tag, name) => tag.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1]

const coords = new Map()

for (const [tag] of xml.matchAll(/<node\b[^>]*>/g)) {
  coords.set(attr(tag, 'id'), [Number(attr(tag, 'lon')), Number(attr(tag, 'lat'))])
}

const ways = []

for (const [, body] of xml.matchAll(/<way\b[^>]*>([\s\S]*?)<\/way>/g)) {
  const tags = Object.fromEntries(
    [...body.matchAll(/<tag\b[^>]*\/>/g)].map(([tag]) => [attr(tag, 'k'), attr(tag, 'v')]),
  )

  if (!DRIVABLE.test(tags.highway ?? '')) continue
  const refs = [...body.matchAll(/<nd ref="(\d+)"/g)].map((match) => match[1])
  let oneway = tags.oneway === 'yes' || tags.junction === 'roundabout' ? 1 : 0

  // `oneway=-1`: se circula al revés del orden de los puntos
  if (tags.oneway === '-1') {
    refs.reverse()
    oneway = 1
  }
  ways.push({ refs, oneway, main: MAIN.test(tags.highway) ? 1 : 0 })
}

// Proyección: el lienzo mide WIDTH de ancho y mantiene las proporciones reales
const [west, south, east, north] = BBOX
const cos = Math.cos((((south + north) / 2) * Math.PI) / 180)
const scale = WIDTH / ((east - west) * cos)
const HEIGHT = Math.round((north - south) * scale)
const project = ([lon, lat]) => [
  Math.round((lon - west) * cos * scale),
  Math.round((north - lat) * scale),
]
const inside = ([x, y]) => x >= 0 && x <= WIDTH && y >= 0 && y <= HEIGHT

// Esquinas: puntos que comparten dos o más calles, más las puntas de cada calle
const uses = new Map()

for (const { refs } of ways) {
  for (const ref of refs) uses.set(ref, (uses.get(ref) ?? 0) + 1)
}

const segments = []

for (const { refs, oneway, main } of ways) {
  let start = 0

  for (let i = 1; i < refs.length; i++) {
    if (i === refs.length - 1 || uses.get(refs[i]) > 1) {
      const points = refs.slice(start, i + 1).map((ref) => project(coords.get(ref)))

      // Solo las cuadras que asoman en el recuadro
      if (points.some(inside)) segments.push({ a: refs[start], b: refs[i], oneway, main, points })
      start = i
    }
  }
}

// Red para los autos: cuadras enteras dentro del recuadro, quedándose con la parte más grande en la
// que se puede ir de cualquier esquina a cualquier otra (respetando las manos)
const routable = segments.filter(
  (segment) => segment.points.every(inside) && segment.a !== segment.b,
)
const next = new Map()
const prev = new Map()
const link = (map, from, to) => map.set(from, [...(map.get(from) ?? []), to])

for (const { a, b, oneway } of routable) {
  link(next, a, b)
  link(prev, b, a)
  if (!oneway) {
    link(next, b, a)
    link(prev, a, b)
  }
}

// Componentes fuertemente conexas (Kosaraju, sin recursión)
const order = []
const seen = new Set()

for (const start of next.keys()) {
  if (seen.has(start)) continue
  const stack = [[start, 0]]

  seen.add(start)
  while (stack.length) {
    const top = stack[stack.length - 1]
    const out = next.get(top[0]) ?? []

    if (top[1] < out.length) {
      const to = out[top[1]++]

      if (!seen.has(to)) {
        seen.add(to)
        stack.push([to, 0])
      }
    } else {
      order.push(stack.pop()[0])
    }
  }
}

const component = new Map()

for (const start of order.reverse()) {
  if (component.has(start)) continue
  const stack = [start]

  component.set(start, start)
  while (stack.length) {
    for (const from of prev.get(stack.pop()) ?? []) {
      if (!component.has(from)) {
        component.set(from, start)
        stack.push(from)
      }
    }
  }
}

const sizes = new Map()

for (const root of component.values()) sizes.set(root, (sizes.get(root) ?? 0) + 1)
const biggest = [...sizes].sort((x, y) => y[1] - x[1])[0][0]

// Índices compactos para las esquinas de la red
const index = new Map()
const nodes = []
const nodeOf = (ref) => {
  if (!index.has(ref)) {
    index.set(ref, nodes.length)
    nodes.push(project(coords.get(ref)))
  }

  return index.get(ref)
}

const routableSet = new Set(routable)
const edges = segments.map((segment) => {
  const { a, b, oneway, main, points } = segment
  const drives =
    routableSet.has(segment) && component.get(a) === biggest && component.get(b) === biggest
  // Sin puntos repetidos seguidos (dos nodos de OSM pueden caer en el mismo punto redondeado)
  const flat = points
    .filter((point, i) => i === 0 || point[0] !== points[i - 1][0] || point[1] !== points[i - 1][1])
    .flat()

  return [drives ? nodeOf(a) : -1, drives ? nodeOf(b) : -1, oneway, main, ...flat]
})

writeFileSync(
  OUT,
  `${JSON.stringify({
    attribution: '© OpenStreetMap contributors',
    width: WIDTH,
    height: HEIGHT,
    nodes,
    edges,
  })}\n`,
)

// eslint-disable-next-line no-console
console.log(
  `${nodes.length} esquinas, ${edges.filter((edge) => edge[0] >= 0).length} cuadras con autos, ${edges.length} cuadras en total → ${OUT.pathname}`,
)
