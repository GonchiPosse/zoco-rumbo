import { useSyncExternalStore } from 'react'
import {
  available,
  dateError,
  nights,
  type Booking,
  type Dates,
} from './travel'
import type { Stay } from './catalog'

const key = 'zoco-rumbo:v1'
type Saved = { favorites: string[]; bookings: Booking[] }
const empty: Saved = { favorites: [], bookings: [] }
let previous: string | null | undefined
let cached: Saved = empty
function validBooking(value: unknown): value is Booking {
  if (typeof value !== 'object' || !value) return false
  const b = value as Booking
  return (
    ['id', 'stayId', 'stayName', 'name', 'room', 'created'].every(
      (k) => typeof b[k as keyof Booking] === 'string',
    ) &&
    Number.isFinite(nights(b)) &&
    nights(b) > 0 &&
    Number.isInteger(b.guests) &&
    Number.isFinite(b.total) &&
    Number.isFinite(b.rate)
  )
}
function snapshot(): Saved {
  try {
    const raw = localStorage.getItem(key)
    if (raw === previous) return cached
    const data = raw ? JSON.parse(raw) : empty
    cached = {
      favorites: Array.isArray(data?.favorites)
        ? data.favorites.filter((x: unknown) => typeof x === 'string')
        : [],
      bookings: Array.isArray(data?.bookings)
        ? data.bookings.filter(validBooking)
        : [],
    }
    previous = raw
    return cached
  } catch {
    return empty
  }
}
function subscribe(listener: () => void) {
  window.addEventListener('storage', listener)
  window.addEventListener(key, listener)
  return () => {
    window.removeEventListener('storage', listener)
    window.removeEventListener(key, listener)
  }
}
export const useSaved = () => useSyncExternalStore(subscribe, snapshot)
async function change<T>(edit: (saved: Saved) => [Saved, T]): Promise<T> {
  const commit = () => {
    const [next, result] = edit(snapshot())
    try {
      localStorage.setItem(key, JSON.stringify(next))
    } catch {
      throw new Error(
        'No pudimos guardar en este navegador. Habilitá el almacenamiento local y reintentá.',
      )
    }
    window.dispatchEvent(new Event(key))
    return result
  }
  return navigator.locks ? navigator.locks.request(key, commit) : commit()
}
export function toggleFavorite(id: string) {
  return change<void>((data) => [
    {
      ...data,
      favorites: data.favorites.includes(id)
        ? data.favorites.filter((f) => f !== id)
        : [...data.favorites, id],
    },
    undefined,
  ])
}
export function book(stay: Stay, dates: Dates, name: string) {
  return change<string>((data) => {
    const error = dateError(dates, true)
    if (error) throw new Error(error)
    if (!name.trim()) throw new Error('Ingresá el nombre del huésped.')
    if (!available(stay, dates, data.bookings))
      throw new Error('La habitación no está disponible para esa selección.')
    const booking: Booking = {
      ...dates,
      id: crypto.randomUUID(),
      name: name.trim(),
      created: new Date().toISOString(),
      stayId: stay.id,
      stayName: stay.name,
      room: stay.room,
      rate: stay.price,
      total: nights(dates) * stay.price,
    }
    return [{ ...data, bookings: [booking, ...data.bookings] }, booking.id]
  })
}
