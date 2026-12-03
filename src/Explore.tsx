import { useEffect, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { destinations, photo, stays, type Destination } from './catalog'
import {
  DestinationCard,
  Empty,
  Favorite,
  Icon,
  Section,
  StayCard,
  TripSearch,
} from './components'
import { useSaved } from './storage'
import { filterStays, results } from './travel'
import { SeasonalGuide } from './SeasonalGuide'
import { StayFilters } from './StayFilters'
import s from './App.module.css'

export function Home() {
  return (
    <>
      <TripSearch />
      <div className={s.hero}>
        <div>
          <h1>Encontrá tu próximo destino</h1>
          <p>Descubrí dónde alojarte y qué hacer en Argentina.</p>
          <Link className={s.textLink} to="/guia">
            Explorar la guía turística
          </Link>
        </div>
        <Link
          className={s.heroPhoto}
          to="/guia/bariloche"
          aria-label="Ver la guía de Bariloche"
        >
          <img
            src={photo('portada-bariloche')}
            alt="Hotel Llao Llao visto desde Puerto Pañuelo, Bariloche"
            fetchPriority="high"
          />
          <span>
            <Icon name="pin" />
            Bariloche, Río Negro
          </span>
        </Link>
      </div>
      <Section title="Destinos populares" to="/guia">
        <div className={s.grid}>
          {destinations.map((d) => (
            <DestinationCard dest={d} key={d.id} />
          ))}
        </div>
      </Section>
      <Section title="Alojamientos recomendados" to="/alojamientos">
        <div className={s.grid}>
          {[stays[0], stays[2], stays[4]].map((stay) => (
            <StayCard key={stay.id} stay={stay} />
          ))}
        </div>
      </Section>
      <Section title="Ideas para tu viaje">
        <div className={s.grid}>
          {destinations.map((d) => (
            <Link
              className={s.idea}
              key={d.id}
              to={'/guia/' + d.id + '/actividades/' + d.places[0].id}
            >
              <span className={s.meta}>{d.name}</span>
              <h3>{d.places[0].name}</h3>
              <p>{d.places[0].description}</p>
            </Link>
          ))}
        </div>
      </Section>
    </>
  )
}
export function SearchPage() {
  const [params] = useSearchParams()
  const { bookings } = useSaved()
  const list = results(params, bookings)
  const formKey = ['destino', 'entrada', 'salida', 'huespedes']
    .map((k) => params.get(k))
    .join('/')
  return (
    <>
      <h1>Alojamientos</h1>
      <TripSearch key={formKey} params={params} />
      <div className={s.sectionTitle}>
        <h2 aria-live="polite">
          {list.length} {list.length === 1 ? 'alojamiento' : 'alojamientos'}
        </h2>
        <StayFilters
          candidates={stays}
          countResults={(draft) => results(draft, bookings).length}
        />
      </div>
      {list.length ? (
        <div className={s.grid}>
          {list.map((stay) => (
            <StayCard key={stay.id} stay={stay} query={'?' + params} />
          ))}
        </div>
      ) : (
        <Empty title="No encontramos alojamientos">
          <p>Probá con otras fechas, menos huéspedes o filtros más amplios.</p>
          <Link to="/alojamientos">Ver todos los alojamientos</Link>
        </Empty>
      )}
    </>
  )
}
export function Guide() {
  return (
    <>
      <h1>Guía turística</h1>
      <div className={s.grid}>
        {destinations.map((d) => (
          <DestinationCard key={d.id} dest={d} />
        ))}
      </div>
    </>
  )
}
function DestinationFacts({ dest }: { dest: Destination }) {
  const [attempt, retry] = useState(0)
  const [state, setState] = useState<{
    loading?: boolean
    error?: boolean
    text?: string
  }>({ loading: true })
  const id = dest.wikidataId
  useEffect(() => {
    const ctrl = new AbortController()
    const timeout = window.setTimeout(() => ctrl.abort(), 10000)
    let active = true
    setState({ loading: true })
    const params = new URLSearchParams({
      action: 'wbgetentities',
      ids: id,
      props: 'descriptions',
      languages: 'es',
      format: 'json',
      origin: '*',
    })
    fetch('https://www.wikidata.org/w/api.php?' + params, {
      signal: ctrl.signal,
    })
      .then(async (r) => {
        if (!r.ok) throw new Error()
        const entity = (await r.json()).entities?.[id]
        const text = entity?.descriptions?.es?.value
        if (!text) throw new Error()
        if (active) setState({ text })
      })
      .catch(() => {
        if (active) setState({ error: true })
      })
      .finally(() => clearTimeout(timeout))
    return () => {
      active = false
      clearTimeout(timeout)
      ctrl.abort()
    }
  }, [attempt, id])
  return (
    <section className={s.panel}>
      <h2>Información del destino</h2>
      <SeasonalGuide destination={dest.id} />
      <div aria-live="polite">
        {state.loading ? (
          <p>Consultando Wikidata…</p>
        ) : state.error ? (
          <>
            <p>No se pudo cargar la información de Wikidata.</p>
            <button className={s.secondary} onClick={() => retry((n) => n + 1)}>
              Reintentar
            </button>
          </>
        ) : (
          <>
            <p>{state.text}</p>
            <a
              href={'https://www.wikidata.org/wiki/' + id}
              className={s.textLink}
            >
              Fuente: Wikidata
            </a>
          </>
        )}
      </div>
    </section>
  )
}
export function GuideDetail() {
  const { id } = useParams()
  const dest = destinations.find((d) => d.id === id)
  if (!dest) return <Missing />
  return (
    <>
      <Link className={s.textLink + ' ' + s.backLink} to="/guia">
        <Icon name="back" />
        Volver a la guía
      </Link>
      <div className={s.intro}>
        <span className={s.photoFrame}>
          <img src={photo(dest.image)} alt={'Paisaje de ' + dest.name} />
        </span>
        <div>
          <span className={s.meta}>{dest.province}</span>
          <h1>{dest.name}</h1>
          <p>{dest.description}</p>
          <Favorite id={'destino:' + dest.id} name={dest.name} />
          <Link className={s.primary} to={'/alojamientos?destino=' + dest.id}>
            Buscar alojamiento
          </Link>
        </div>
      </div>
      <DestinationFacts key={dest.id} dest={dest} />
      <section id="lugares" className={s.section}>
        <h2>Lugares y actividades</h2>
        <div className={s.grid}>
          {dest.places.map((p) => (
            <article key={p.id} className={s.destCard}>
              <Link to={'/guia/' + dest.id + '/actividades/' + p.id}>
                <span className={s.photoFrame}>
                  <img src={photo(p.image)} alt="" loading="lazy" />
                </span>
                <div>
                  <h3>{p.name}</h3>
                  <p>{p.description}</p>
                  <span className={s.textLink}>Ver actividad</span>
                </div>
              </Link>
              <Favorite id={'lugar:' + p.id} name={p.name} />
            </article>
          ))}
        </div>
      </section>
      <DestinationStays key={dest.id} dest={dest} />
    </>
  )
}

function DestinationStays({ dest }: { dest: Destination }) {
  const [params] = useSearchParams()
  const candidates = stays.filter((stay) => stay.destination === dest.id)
  const list = filterStays(candidates, params)

  return (
    <section className={s.section}>
      <div className={s.sectionTitle}>
        <div>
          <h2>Dónde alojarse en {dest.name}</h2>
          <p aria-live="polite">
            {list.length} {list.length === 1 ? 'alojamiento' : 'alojamientos'}
          </p>
        </div>
        <StayFilters
          candidates={candidates}
          countResults={(draft) => filterStays(candidates, draft).length}
        />
      </div>
      {list.length ? (
        <div className={s.grid}>
          {list.map((stay) => <StayCard key={stay.id} stay={stay} />)}
        </div>
      ) : (
        <Empty title="No encontramos alojamientos con esos filtros">
          <p>Probá ampliando los filtros para ver más opciones en {dest.name}.</p>
        </Empty>
      )}
    </section>
  )
}
export function ActivityPage() {
  const { id, activityId } = useParams()
  const dest = destinations.find((item) => item.id === id)
  const place = dest?.places.find((item) => item.id === activityId)
  if (!dest || !place) return <Missing />
  return (
    <>
      <Link className={s.textLink} to={'/guia/' + dest.id + '#lugares'}>
        Volver a las actividades de {dest.name}
      </Link>
      <article className={s.activityDetail}>
        <span className={s.photoFrame}>
          <img src={photo(place.image)} alt={place.alt} />
        </span>
        <div className={s.stack}>
          <div>
            <span className={s.meta}>
              {dest.name} · {dest.province}
            </span>
            <div className={s.sectionTitle}>
              <h1>{place.name}</h1>
              <Favorite id={'lugar:' + place.id} name={place.name} />
            </div>
          </div>
          <section>
            <h2>Qué hacer</h2>
            <p>{place.experience}</p>
          </section>
          <section>
            <h2>Para organizar la visita</h2>
            <p>{place.tip}</p>
          </section>
        </div>
      </article>
    </>
  )
}
export function Missing() {
  return (
    <Empty title="No encontramos esta página">
      <Link to="/">Volver al inicio</Link>
    </Empty>
  )
}
