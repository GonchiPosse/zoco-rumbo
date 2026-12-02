import { stays, type Stay } from './catalog'

export type Dates = { arrival: string; departure: string; guests: number }
export type Booking = Dates & {
  id: string
  stayId: string
  stayName: string
  room: string
  total: number
  rate: number
  name: string
  created: string
}
export type Search = Dates & { destination: string }
export function today() {
  const d = new Date()
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, '0'),
    String(d.getDate()).padStart(2, '0'),
  ].join('-')
}
function calendarDay(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return NaN
  const date = new Date(value + 'T00:00:00Z')
  return Number.isFinite(date.getTime()) && date.toISOString().startsWith(value)
    ? date.getTime() / 86400000
    : NaN
}
export const nights = (dates: Dates) =>
  calendarDay(dates.departure) - calendarDay(dates.arrival)
export function dateError(dates: Dates, required = false) {
  if (!Number.isInteger(dates.guests) || dates.guests < 1)
    return 'Elegí una cantidad válida de huéspedes.'
  if (!required && !dates.arrival && !dates.departure) return ''
  if (!dates.arrival || !dates.departure)
    return 'Completá la entrada y la salida.'
  if (!Number.isFinite(nights(dates))) return 'Revisá las fechas de la estadía.'
  if (dates.arrival < today())
    return 'La entrada debe ser hoy o una fecha futura.'
  if (nights(dates) < 1) return 'La salida debe ser posterior a la entrada.'
  return ''
}
export function available(stay: Stay, dates: Dates, bookings: Booking[]) {
  return (
    dates.guests <= stay.capacity &&
    !bookings.some(
      (b) =>
        b.stayId === stay.id &&
        dates.arrival < b.departure &&
        dates.departure > b.arrival,
    )
  )
}
export function readSearch(params: URLSearchParams): Search {
  return {
    destination: params.get('destino') || '',
    arrival: params.get('entrada') || '',
    departure: params.get('salida') || '',
    guests: Number(params.get('huespedes') ?? 2),
  }
}
export function setSearch(params: URLSearchParams, s: Search) {
  const next = new URLSearchParams(params)
  for (const [key, value] of Object.entries({
    destino: s.destination,
    entrada: s.arrival,
    salida: s.departure,
    huespedes: String(s.guests),
  })) {
    if (value) next.set(key, value)
    else next.delete(key)
  }
  return next
}
export function results(params: URLSearchParams, bookings: Booking[]) {
  const search = readSearch(params)
  if (dateError(search)) return []
  const filtered = stays.filter(
    (stay) =>
      (!search.destination || stay.destination === search.destination) &&
      available(stay, search, bookings) &&
      (!params.get('tipo') || params.get('tipo') === stay.kind) &&
      (!params.get('precio') || stay.price <= Number(params.get('precio'))) &&
      stay.rating >= Number(params.get('puntaje') || 0) &&
      params
        .getAll('servicio')
        .every((service) => stay.amenities.includes(service)),
  )
  return filtered.sort((a, b) => {
    if (params.get('orden') === 'precio') return a.price - b.price
    if (params.get('orden') === 'puntaje') return b.rating - a.rating
    return b.reviews - a.reviews
  })
}
export const displayDate = (date: string) =>
  new Intl.DateTimeFormat('es-AR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(date + 'T00:00:00Z'))
