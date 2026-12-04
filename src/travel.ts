import { stays, type Stay } from './catalog'
import { reviewAverage } from './reviews'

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
export type Search = Dates & { destination: string; bedrooms: number }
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
    bedrooms: minimumBedrooms(params),
  }
}
export function setSearch(params: URLSearchParams, s: Search) {
  const next = new URLSearchParams(params)
  for (const [key, value] of Object.entries({
    destino: s.destination,
    entrada: s.arrival,
    salida: s.departure,
    huespedes: String(s.guests),
    habitaciones: s.bedrooms ? String(s.bedrooms) : '',
  })) {
    if (value) next.set(key, value)
    else next.delete(key)
  }
  return next
}
export function results(params: URLSearchParams, bookings: Booking[]) {
  const search = readSearch(params)
  if (dateError(search)) return []
  const availableStays = stays.filter(
    (stay) =>
      (!search.destination || stay.destination === search.destination) &&
      available(stay, search, bookings),
  )
  return filterStays(availableStays, params)
}

export function filterStays(candidates: Stay[], params: URLSearchParams) {
  const kind = params.get('tipo')
  const maxPrice = params.get('precio')
  const minRating = Number(params.get('puntaje') || 0)
  const bedrooms = minimumBedrooms(params)
  const services = params.getAll('servicio')
  const order = params.get('orden')
  const filtered = candidates.filter(
    (stay) =>
      (!kind || stay.kind === kind) &&
      (!maxPrice || stay.price <= Number(maxPrice)) &&
      reviewAverage(stay.reviews) >= minRating &&
      stay.bedrooms >= bedrooms &&
      services.every((service) => stay.amenities.includes(service)),
  )
  return filtered.sort((a, b) => {
    if (order === 'precio') return a.price - b.price
    if (order === 'precio-desc') return b.price - a.price
    if (order === 'puntaje' || order === 'puntaje-asc') {
      if (!a.reviews.length || !b.reviews.length) return Number(!a.reviews.length) - Number(!b.reviews.length)
      const difference = reviewAverage(a.reviews) - reviewAverage(b.reviews)
      return order === 'puntaje' ? -difference : difference
    }
    return b.popularity - a.popularity
  })
}
function minimumBedrooms(params: URLSearchParams) {
  const count = Number(params.get('habitaciones'))
  return Number.isSafeInteger(count) && count > 0 ? count : 0
}
export const displayDate = (date: string) =>
  new Intl.DateTimeFormat('es-AR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(date + 'T00:00:00Z'))
