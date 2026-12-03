import { useState, type FormEvent } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import {
  destinationFor,
  destinations,
  money,
  photo,
  stays,
  type Stay,
} from './catalog'
import {
  DateFields,
  DestinationCard,
  Empty,
  Favorite,
  Icon,
  Section,
  StayCard,
} from './components'
import { Missing } from './Explore'
import { book, useSaved } from './storage'
import {
  available,
  dateError,
  displayDate,
  nights,
  readSearch,
  today,
  type Booking,
} from './travel'
import s from './App.module.css'

function ReservationForm({ stay }: { stay: Stay }) {
  const [params] = useSearchParams()
  const [dates, setDates] = useState(() => {
    const { arrival, departure, guests } = readSearch(params)
    return { arrival, departure, guests }
  })
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [review, setReview] = useState(false)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const { bookings } = useSaved()
  const navigate = useNavigate()
  const count = nights(dates)
  const problem =
    dateError(dates, true) ||
    (!available(stay, dates, bookings)
      ? 'No hay disponibilidad para esas fechas o esa cantidad de huéspedes.'
      : '')
  async function submit(e: FormEvent) {
    e.preventDefault()
    if (saving) return
    const issue =
      problem || (!name.trim() ? 'Completá el nombre del huésped.' : '')
    setError(issue)
    if (issue) return
    if (!review) {
      setReview(true)
      return
    }
    setSaving(true)
    try {
      const id = await book(stay, dates, name)
      navigate('/confirmacion/' + id, { replace: true })
    } catch (e) {
      setError(
        e instanceof Error ? e.message : 'No se pudo confirmar la reserva.',
      )
      setSaving(false)
    }
  }
  return (
    <form className={s.booking} onSubmit={submit} id="reservar">
      <div>
        <h2>{review ? 'Revisá tu reserva' : 'Reservá tu estadía'}</h2>
        <p>Reserva simulada · Sin cargo</p>
      </div>
      {review ? (
        <>
          <dl className={s.facts}>
            <dt>Habitación</dt>
            <dd>{stay.room}</dd>
            <dt>Entrada</dt>
            <dd>{displayDate(dates.arrival)}</dd>
            <dt>Salida</dt>
            <dd>{displayDate(dates.departure)}</dd>
            <dt>Huéspedes</dt>
            <dd>{dates.guests}</dd>
            <dt>Titular</dt>
            <dd>{name}</dd>
            <dt>Correo</dt>
            <dd>{email}</dd>
          </dl>
        </>
      ) : (
        <>
          <DateFields
            value={dates}
            onChange={(next) => {
              setDates(next)
              setError('')
            }}
          />
          <label>
            Nombre y apellido
            <input
              autoComplete="name"
              required
              maxLength={100}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
          <label>
            Correo electrónico
            <input
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
        </>
      )}
      {Number.isFinite(count) && count > 0 && (
        <div className={s.total}>
          <span>
            {count} {count === 1 ? 'noche' : 'noches'} × {money(stay.price)}
          </span>
          <strong>Total {money(count * stay.price)}</strong>
        </div>
      )}
      {(error || (dates.arrival && dates.departure && problem)) && (
        <p role="alert" className={s.error}>
          {error || problem}
        </p>
      )}
      {review && (
        <button
          type="button"
          className={s.secondary}
          disabled={saving}
          onClick={() => {
            setReview(false)
            setError('')
          }}
        >
          Editar datos
        </button>
      )}
      <button className={s.primary} disabled={saving}>
        {saving
          ? 'Confirmando…'
          : review
            ? 'Confirmar reserva'
            : 'Revisar reserva'}
      </button>
    </form>
  )
}
function StayDetail({ stay }: { stay: Stay }) {
  const [params] = useSearchParams()
  const [scene, setScene] = useState(0)
  const dest = destinationFor(stay.destination)
  const photos = [
    { file: stay.image, label: 'Interior del alojamiento' },
    { file: dest.image, label: 'Entorno de ' + dest.name },
  ]
  return (
    <>
      <Link className={s.textLink} to={'/alojamientos?' + params}>
        Volver a los resultados
      </Link>
      <div className={s.sectionTitle}>
        <div>
          <span className={s.meta}>
            {stay.kind} · {stay.area}, {dest.name}
          </span>
          <h1>{stay.name}</h1>
        </div>
        <Favorite id={'alojamiento:' + stay.id} name={stay.name} />
      </div>
      <a className={s.mobileReserve} href="#reservar">
        Ver disponibilidad y reservar
      </a>
      <div className={s.columns}>
        <div className={s.stack}>
          <div>
            <span className={s.photoFrame}>
              <img
                className={s.gallery}
                src={photo(photos[scene].file)}
                alt={photos[scene].label}
              />
            </span>
            <div className={s.thumbRow}>
              {photos.map((p, i) => (
                <button
                  key={p.file}
                  aria-pressed={scene === i}
                  type="button"
                  className={s.secondary}
                  onClick={() => setScene(i)}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
          <section>
            <h2>El alojamiento</h2>
            <p>{stay.description}</p>
          </section>
          <section>
            <h2>Habitación y servicios</h2>
            <p>
              {stay.room} · Hasta {stay.capacity} huéspedes ·{' '}
              {money(stay.price)} por noche
            </p>
            <ul className={s.amenities}>
              {stay.amenities.map((a) => (
                <li key={a}>
                  <Icon name="check" />
                  {a}
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2>Opiniones</h2>
            <p className={s.score}>
              <b>{stay.rating.toFixed(1).replace('.', ',')}</b>
              {stay.reviews} opiniones
            </p>
            <blockquote>“{stay.review}”</blockquote>
          </section>
          <Link className={s.textLink} to={'/guia/' + dest.id}>
            Conocé {dest.name}
          </Link>
        </div>
        <ReservationForm stay={stay} />
      </div>
    </>
  )
}
export function StayPage() {
  const { id } = useParams()
  const stay = stays.find((item) => item.id === id)
  return stay ? <StayDetail key={id} stay={stay} /> : <Missing />
}
export function Favorites() {
  const { favorites } = useSaved()
  const savedStays = stays.filter((x) =>
    favorites.includes('alojamiento:' + x.id),
  )
  const savedDest = destinations.filter((x) =>
    favorites.includes('destino:' + x.id),
  )
  const savedPlaces = destinations.flatMap((d) =>
    d.places
      .filter((p) => favorites.includes('lugar:' + p.id))
      .map((p) => ({ p, d })),
  )
  return (
    <>
      <h1>Favoritos</h1>
      {!savedStays.length && !savedDest.length && !savedPlaces.length && (
        <Empty title="Todavía no guardaste favoritos">
          <p>
            Usá el corazón para guardar un destino, un lugar o un alojamiento.
          </p>
          <Link to="/guia">Explorar destinos</Link>
        </Empty>
      )}
      {!!savedStays.length && (
        <Section title="Alojamientos">
          <div className={s.grid}>
            {savedStays.map((stay) => (
              <StayCard key={stay.id} stay={stay} />
            ))}
          </div>
        </Section>
      )}
      {!!savedDest.length && (
        <Section title="Destinos">
          <div className={s.grid}>
            {savedDest.map((dest) => (
              <DestinationCard key={dest.id} dest={dest} />
            ))}
          </div>
        </Section>
      )}
      {!!savedPlaces.length && (
        <Section title="Lugares turísticos">
          <div className={s.grid}>
            {savedPlaces.map(({ p, d }) => (
              <article className={s.place} key={p.id}>
                <Link to={'/guia/' + d.id + '/actividades/' + p.id}>
                  <span className={s.meta}>{d.name}</span>
                  <h3>{p.name}</h3>
                </Link>
                <Favorite id={'lugar:' + p.id} name={p.name} />
              </article>
            ))}
          </div>
        </Section>
      )}
    </>
  )
}
function status(b: Booking) {
  return b.departure <= today()
    ? 'Finalizado'
    : b.arrival <= today()
      ? 'En curso'
      : 'Confirmado'
}
export function Trips() {
  const { bookings } = useSaved()
  return (
    <>
      <h1>Mis viajes</h1>
      {bookings.length ? (
        <div className={s.grid}>
          {bookings.map((b) => (
            <Link key={b.id} className={s.idea} to={'/mis-viajes/' + b.id}>
              <span className={s.meta}>{status(b)}</span>
              <h3>{b.stayName}</h3>
              <p>
                {displayDate(b.arrival)} — {displayDate(b.departure)}
              </p>
              <p>
                {b.guests} {b.guests === 1 ? 'huésped' : 'huéspedes'} · Total{' '}
                {money(b.total)}
              </p>
              <span className={s.textLink}>Ver reserva</span>
            </Link>
          ))}
        </div>
      ) : (
        <Empty title="Todavía no tenés viajes">
          <p>Cuando confirmes una reserva, vas a encontrar sus detalles acá.</p>
          <Link to="/alojamientos">Buscar alojamiento</Link>
        </Empty>
      )}
    </>
  )
}
export function BookingPage({
  confirmation = false,
}: {
  confirmation?: boolean
}) {
  const { id } = useParams()
  const b = useSaved().bookings.find((item) => item.id === id)
  if (!b) return <Missing />
  return (
    <div className={s.receipt}>
      <span className={s.confirmIcon}>
        <Icon name="check" />
      </span>
      <h1>{confirmation ? 'Reserva confirmada' : 'Detalle de tu viaje'}</h1>
      <h2>{b.stayName}</h2>
      <p>{b.room}</p>
      <dl className={s.facts}>
        <dt>Estado</dt>
        <dd>{status(b)}</dd>
        <dt>Titular</dt>
        <dd>{b.name}</dd>
        <dt>Entrada</dt>
        <dd>{displayDate(b.arrival)}</dd>
        <dt>Salida</dt>
        <dd>{displayDate(b.departure)}</dd>
        <dt>Huéspedes</dt>
        <dd>{b.guests}</dd>
        <dt>Precio por noche</dt>
        <dd>{money(b.rate)}</dd>
        <dt>Noches</dt>
        <dd>{nights(b)}</dd>
        <dt>Total</dt>
        <dd>
          <strong>{money(b.total)}</strong>
        </dd>
        <dt>Identificador</dt>
        <dd>{b.id}</dd>
      </dl>
      <Link className={s.primary} to="/mis-viajes">
        Ver mis viajes
      </Link>
    </div>
  )
}
