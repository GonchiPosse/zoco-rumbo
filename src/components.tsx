import { useState, type FormEvent, type ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  destinations,
  destinationFor,
  money,
  photo,
  type Stay,
  type Destination,
} from './catalog'
import { dateError, readSearch, setSearch, today, type Dates } from './travel'
import { toggleFavorite, useSaved } from './storage'
import { DateField, SelectField } from './Fields'
import s from './App.module.css'

export function Icon({
  name,
}: {
  name: 'heart' | 'search' | 'pin' | 'trip' | 'mountain' | 'check' | 'tune' | 'back'
}) {
  const shapes = {
    back: <path d="M20 12H4m7-7-7 7 7 7" />,
    heart: (
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
    ),
    search: (
      <>
        <circle cx="10" cy="10" r="6.5" />
        <path d="m15 15 5 5" />
      </>
    ),
    pin: (
      <>
        <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
        <circle cx="12" cy="10" r="2.2" />
      </>
    ),
    trip: (
      <>
        <rect x="3" y="7" width="18" height="14" rx="2" />
        <path d="M8 7V4h8v3M8 10v8m8-8v8" />
      </>
    ),
    mountain: (
      <>
        <path d="m2 19 7-12 4 6 3-8 6 14ZM6 13l3 1 2-2" />
      </>
    ),
    check: <path d="m4 12 5 5L20 6" />,
    tune: (
      <>
        <path d="M3 7h8m4 0h6M3 17h3m4 0h11" />
        <circle cx="13" cy="7" r="2" />
        <circle cx="8" cy="17" r="2" />
      </>
    ),
  }
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {shapes[name]}
    </svg>
  )
}
export function Favorite({ id, name }: { id: string; name: string }) {
  const active = useSaved().favorites.includes(id)
  const [error, setError] = useState('')
  return (
    <>
      <button
        type="button"
        className={s.favorite}
        aria-pressed={active}
        aria-label={
          (active ? 'Quitar de favoritos: ' : 'Guardar en favoritos: ') + name
        }
        onClick={() => {
          setError('')
          void toggleFavorite(id).catch((e) => setError(e.message))
        }}
      >
        <Icon name="heart" />
      </button>
      {error && (
        <span className={s.error} role="alert">
          {error}
        </span>
      )}
    </>
  )
}
export function Section({
  title,
  to,
  children,
}: {
  title: string
  to?: string
  children: ReactNode
}) {
  return (
    <section className={s.section}>
      <div className={s.sectionTitle}>
        <h2>{title}</h2>
        {to && (
          <Link className={s.textLink} to={to}>
            Ver todos
          </Link>
        )}
      </div>
      {children}
    </section>
  )
}
export function DestinationCard({ dest }: { dest: Destination }) {
  return (
    <article className={s.destCard}>
      <Link to={'/guia/' + dest.id}>
        <span className={s.photoFrame}>
          <img src={photo(dest.image)} alt="" loading="lazy" />
        </span>
        <div>
          <span className={s.meta}>{dest.province}</span>
          <h3>{dest.name}</h3>
          <p>{dest.description}</p>
        </div>
      </Link>
      <Favorite id={'destino:' + dest.id} name={dest.name} />
    </article>
  )
}
export function StayCard({ stay, query = '' }: { stay: Stay; query?: string }) {
  return (
    <article className={s.stayCard}>
      <Link to={'/alojamientos/' + stay.id + query}>
        <span className={s.photoFrame}>
          <img src={photo(stay.image)} alt="" loading="lazy" />
        </span>
        <div className={s.cardCopy}>
          <span className={s.meta}>
            {stay.kind} · {destinationFor(stay.destination).name}
          </span>
          <h3>{stay.name}</h3>
          <p>{stay.description}</p>
          <div className={s.score}>
            <b>{stay.rating.toFixed(1).replace('.', ',')}</b> {stay.reviews}{' '}
            opiniones
          </div>
          <div className={s.price}>
            <strong>{money(stay.price)}</strong> por noche
          </div>
        </div>
      </Link>
      <Favorite id={'alojamiento:' + stay.id} name={stay.name} />
    </article>
  )
}
export function DateFields({
  value,
  onChange,
}: {
  value: Dates
  onChange: (v: Dates) => void
}) {
  return (
    <>
      <DateField
        label="Entrada"
        value={value.arrival}
        minimum={today()}
        onChange={(arrival) => onChange({ ...value, arrival })}
      />
      <DateField
        label="Salida"
        value={value.departure}
        minimum={value.arrival >= today() ? value.arrival : today()}
        afterMinimum={value.arrival >= today()}
        onChange={(departure) => onChange({ ...value, departure })}
      />
      <SelectField
        label="Huéspedes"
        value={String(value.guests)}
        choices={[1, 2, 3, 4, 5, 6].map((n) => ({
          value: String(n),
          label: n + (n === 1 ? ' persona' : ' personas'),
        }))}
        onChange={(guests) => onChange({ ...value, guests: Number(guests) })}
      />
    </>
  )
}
export function TripSearch({
  params = new URLSearchParams(),
}: {
  params?: URLSearchParams
}) {
  const [value, setValue] = useState(() => readSearch(params))
  const [error, setError] = useState('')
  const navigate = useNavigate()
  function submit(e: FormEvent) {
    e.preventDefault()
    const issue = dateError(value)
    setError(issue)
    if (!issue) navigate('/alojamientos?' + setSearch(params, value))
  }
  return (
    <form
      className={s.search}
      aria-label="Buscar alojamiento"
      onSubmit={submit}
    >
      <SelectField
        label="Destino"
        value={value.destination}
        choices={[
          { value: '', label: 'Todos los destinos' },
          ...destinations.map((d) => ({ value: d.id, label: d.name })),
        ]}
        onChange={(destination) => setValue({ ...value, destination })}
      />
      <DateFields
        value={value}
        onChange={(dates) => setValue({ ...value, ...dates })}
      />
      <button className={s.primary}>
        <Icon name="search" />
        Buscar
      </button>
      {error && (
        <p className={s.error} role="alert">
          {error}
        </p>
      )}
    </form>
  )
}
export function Empty({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <div className={s.empty}>
      <h3>{title}</h3>
      {children}
    </div>
  )
}
