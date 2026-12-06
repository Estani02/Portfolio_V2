'use client'

import type { AnimationEvent } from 'react'

import { useTranslations } from 'next-intl'
import { useState } from 'react'
import { LuCoffee, LuCookie, LuCroissant, LuCupSoda, LuX } from 'react-icons/lu'

// Papel térmico de la impresora de tickets
const PAPER = '#f3efe4'

const DIVIDER = 'my-1.5 border-t border-dashed border-black/25'

interface Line {
  name: string
  price: number
  qty?: number
}

interface Ticket {
  number: number
  lines: Line[]
  // Lo pidió el visitante: queda más tiempo y dice "¡Gracias!"
  yours: boolean
}

// Lo que imprime la caja sola mientras nadie compra: ventas cualquiera de un comercio argentino, en
// pesos. Los nombres son cortos porque el ticket es angosto (entran unos 15 caracteres por renglón)
const SALES: Line[][] = [
  [
    { name: 'Yerba', price: 4500 },
    { name: 'Alfajor', price: 1200 },
    { name: 'Café', price: 2300 },
  ],
  [
    { name: 'Pan', price: 2100 },
    { name: 'Leche', price: 1500 },
    { name: 'Facturas', price: 3600 },
  ],
  [
    { name: 'Fernet', price: 12500 },
    { name: 'Gaseosa', price: 3800 },
    { name: 'Hielo', price: 1700 },
  ],
  [
    { name: 'Agua', price: 1300 },
    { name: 'Chicles', price: 900 },
  ],
  [
    { name: 'Mate', price: 9000 },
    { name: 'Bombilla', price: 4200 },
    { name: 'Yerba', price: 4500 },
  ],
]

// Lo que puede comprar el visitante. Con la cantidad adelante ("9 GASEOSA 34.200") el renglón
// sigue entrando en el ticket, por eso el tope de 9 por producto
const PRODUCTS = [
  { id: 'cafe', name: 'Café', price: 2300, icon: LuCoffee },
  { id: 'factura', name: 'Factura', price: 900, icon: LuCroissant },
  { id: 'alfajor', name: 'Alfajor', price: 1200, icon: LuCookie },
  { id: 'gaseosa', name: 'Gaseosa', price: 3800, icon: LuCupSoda },
]
const MAX_QTY = 9

// Número del primer ticket; cada ticket nuevo suma uno
const FIRST_NUMBER = 42

// Separador de miles con punto, a mano: así el servidor y el navegador muestran lo mismo
const pesos = (value: number) => `$${String(value).replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`
const subtotal = (line: Line) => line.price * (line.qty ?? 1)
const sum = (lines: Line[]) => lines.reduce((total, line) => total + subtotal(line), 0)

// Sin animaciones no llegan los eventos de fin, así que los cambios se hacen en el momento
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function Paper({
  ticket,
  tearing,
  onDone,
}: {
  ticket: Ticket
  tearing: boolean
  onDone: () => void
}) {
  const animation = tearing
    ? 'motion-safe:animate-tear'
    : ticket.yours
      ? 'motion-safe:animate-print-yours'
      : 'motion-safe:animate-print'

  return (
    <div
      className={`origin-top-right will-change-transform ${animation}`}
      // El número cambia con cada ticket: el elemento es otro y la animación arranca de cero
      onAnimationEnd={(event: AnimationEvent) => {
        if (event.target === event.currentTarget) onDone()
      }}
    >
      <div
        className="px-2 pb-2.5 pt-3 font-mono text-[7px] font-medium uppercase leading-[10px] text-black/60"
        style={{ backgroundColor: PAPER }}
      >
        <p className="text-center text-[9px] font-bold leading-3 tracking-[0.2em] text-black/85">
          Bookflow
        </p>
        <p className="text-center text-black/40">
          Caja 1 · #{String(ticket.number).padStart(4, '0')}
        </p>
        <div className={DIVIDER} />
        {ticket.lines.map((line) => (
          <p key={line.name} className="flex justify-between">
            <span>
              {line.qty && line.qty > 1 ? `${line.qty} ` : ''}
              {line.name}
            </span>
            <span>{pesos(subtotal(line)).slice(1)}</span>
          </p>
        ))}
        <div className={DIVIDER} />
        <p className="flex justify-between font-bold text-black/85">
          <span>Total</span>
          <span>{pesos(sum(ticket.lines))}</span>
        </p>
        {ticket.yours ? <p className="mt-1.5 text-center text-black/85">¡Gracias!</p> : null}
        {/* Código de barras */}
        <div className="mx-auto mt-2 h-4 w-4/5 bg-[repeating-linear-gradient(90deg,#000_0_1px,transparent_1px_3px,#000_3px_5px,transparent_5px_6px,#000_6px_7px,transparent_7px_9px)] opacity-60" />
      </div>
      {/* Borde cortado en zigzag */}
      <div
        className="h-1.5 bg-[length:8px_6px] bg-repeat-x"
        style={{
          backgroundImage: `linear-gradient(135deg, ${PAPER} 50%, transparent 50%), linear-gradient(225deg, ${PAPER} 50%, transparent 50%)`,
        }}
      />
    </div>
  )
}

/**
 * La caja de Bookflow. Mientras nadie compra, la impresora saca tickets de ventas de ejemplo, uno
 * detrás de otro. Si el visitante toca un producto, el ticket que cuelga se corta y la impresora
 * espera; al cobrar, imprime el ticket con su compra y después vuelve a lo de antes.
 *
 * En el bento, entre lg y xl la tarjeta es una celda angosta y no entran ni el ticket ni el
 * teclado, así que ahí no van. Con `alwaysVisible` se muestran en todos los tamaños (para tarjetas
 * que siempre son anchas).
 */
export function BookflowRegister({ alwaysVisible = false }: { alwaysVisible?: boolean }) {
  const t = useTranslations('bookflow')
  // Ticket colgando de la impresora (null: la impresora espera que el visitante cobre)
  const [ticket, setTicket] = useState<Ticket | null>({
    number: FIRST_NUMBER,
    lines: SALES[0],
    yours: false,
  })
  const [tearing, setTearing] = useState(false)
  // El ticket del visitante, mientras se corta el que estaba colgando
  const [queued, setQueued] = useState<Ticket | null>(null)
  const [nextNumber, setNextNumber] = useState(FIRST_NUMBER + 1)
  const [nextSale, setNextSale] = useState(1)
  // Cantidad por producto, en el orden en que se agregaron
  const [cart, setCart] = useState<Record<string, number>>({})
  // Para los lectores de pantalla: el ticket es solo un dibujo
  const [status, setStatus] = useState('')

  const lines: Line[] = Object.entries(cart).map(([id, qty]) => {
    const product = PRODUCTS.find((item) => item.id === id)!

    return { name: product.name, price: product.price, qty }
  })
  const total = sum(lines)
  const empty = lines.length === 0

  const show = (next: Ticket | null) => {
    setTearing(false)
    setTicket(next)
  }

  const printSample = () => {
    show({ number: nextNumber, lines: SALES[nextSale % SALES.length], yours: false })
    setNextNumber(nextNumber + 1)
    setNextSale(nextSale + 1)
  }

  // Termina de caer un ticket (o de cortarse antes de tiempo)
  const onDone = () => {
    if (queued) {
      show(queued)
      setQueued(null)
    } else if (tearing || !empty) {
      // El visitante está armando su compra: la impresora espera
      show(null)
    } else {
      printSample()
    }
  }

  // Corta el ticket que cuelga; al terminar de caer, `onDone` decide qué sigue
  const tear = (then: Ticket | null) => {
    if (!ticket || reducedMotion()) {
      show(then)
    } else {
      setQueued(then)
      setTearing(true)
    }
  }

  const add = (id: string) => {
    if ((cart[id] ?? 0) >= MAX_QTY) return
    setCart({ ...cart, [id]: (cart[id] ?? 0) + 1 })
    // La primera vez, la impresora queda libre para esta compra
    if (empty && !tearing) tear(null)
  }

  const charge = () => {
    if (empty) return
    const yours = { number: nextNumber, lines, yours: true }

    setNextNumber(nextNumber + 1)
    setCart({})
    setStatus(t('printed', { total: pesos(total) }))
    if (ticket && !tearing && !reducedMotion()) tear(yours)
    else if (tearing) setQueued(yours)
    else show(yours)
  }

  const clear = () => {
    setCart({})
    if (!ticket && !queued) printSample()
  }

  return (
    <>
      <div
        aria-hidden
        className={`pointer-events-none absolute right-4 top-0 h-[70%] w-24 sm:right-5 ${alwaysVisible ? '' : 'lg:hidden xl:block'}`}
      >
        {/* La ranura de la impresora */}
        <div className="relative z-10 h-2 rounded-b-md bg-black/70 shadow-md shadow-black/40" />
        <div className="-mt-1 h-full overflow-hidden px-1.5 [mask-image:linear-gradient(to_bottom,#000_78%,transparent)]">
          {ticket ? (
            <Paper key={ticket.number} tearing={tearing} ticket={ticket} onDone={onDone} />
          ) : null}
        </div>
      </div>

      {/* Teclado de la caja: deja libre la columna del ticket */}
      <div
        className={`flex flex-wrap items-center gap-1.5 pr-28 ${alwaysVisible ? '' : 'lg:hidden xl:flex'}`}
      >
        {PRODUCTS.map(({ id, name, price, icon: Icon }) => {
          const qty = cart[id] ?? 0

          return (
            <button
              key={id}
              aria-label={t('add', { name, price: pesos(price) })}
              className="relative grid size-8 place-items-center rounded-lg bg-white/[0.06] text-white/70 ring-1 ring-inset ring-white/10 transition hover:bg-white/10 hover:text-white active:scale-90 disabled:cursor-not-allowed disabled:opacity-40"
              disabled={qty >= MAX_QTY}
              title={`${name} · ${pesos(price)}`}
              type="button"
              onClick={() => add(id)}
            >
              <Icon aria-hidden className="size-4" />
              {qty ? (
                <span
                  key={qty}
                  aria-hidden
                  className="absolute -right-1 -top-1 grid size-3.5 place-items-center rounded-full bg-amber-300 text-[9px] font-bold leading-none text-black motion-safe:animate-pop"
                >
                  {qty}
                </span>
              ) : null}
            </button>
          )
        })}

        <div className="flex items-center gap-1">
          <button
            className={`h-8 whitespace-nowrap rounded-lg px-3 text-xs font-bold transition ${
              empty
                ? 'cursor-default text-white/75 ring-1 ring-inset ring-white/25 dark:text-white/40 dark:ring-white/10'
                : 'bg-amber-300 text-black hover:brightness-110 active:scale-95'
            }`}
            data-track="bookflow_charge"
            data-track-items={String(lines.reduce((units, line) => units + (line.qty ?? 1), 0))}
            disabled={empty}
            type="button"
            onClick={charge}
          >
            {empty ? t('hint') : `${t('charge')} ${pesos(total)}`}
          </button>
          {empty ? null : (
            <button
              aria-label={t('clear')}
              className="grid size-8 place-items-center rounded-lg text-white/50 transition hover:bg-white/10 hover:text-white"
              title={t('clear')}
              type="button"
              onClick={clear}
            >
              <LuX aria-hidden className="size-4" />
            </button>
          )}
        </div>

        <span className="sr-only" role="status">
          {status}
        </span>
      </div>
    </>
  )
}
