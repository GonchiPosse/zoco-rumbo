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
import { results } from './travel'
import s from './App.module.css'

export function Home() {
  return (
    <>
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
      <TripSearch />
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
              to={'/guia/' + d.id + '#lugares'}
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
  const [params, setParams] = useSearchParams()
  const { bookings } = useSaved()
  const list = results(params, bookings)
  function filter(key: string, value: string) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true, preventScrollReset: true })
  }
  function service(value: string) {
    const next = new URLSearchParams(params)
    if (next.getAll('servicio').includes(value)) next.delete('servicio', value)
    else next.append('servicio', value)
    setParams(next, { replace: true })
  }
  function reset() {
    const next = new URLSearchParams(params)
    for (const key of ['tipo', 'precio', 'puntaje', 'servicio', 'orden'])
      next.delete(key)
    setParams(next, { replace: true })
  }
  const formKey = ['destino', 'entrada', 'salida', 'huespedes']
    .map((k) => params.get(k))
    .join('/')
  return (
    <>
      <h1>Alojamientos</h1>
      <TripSearch key={formKey} params={params} />
      <details className={s.filters}>
        <summary>
          <Icon name="tune" />
          Filtros
        </summary>
        <div className={s.filterRow}>
          <label>
            Precio máximo por noche
            <select
              value={params.get('precio') || ''}
              onChange={(e) => filter('precio', e.target.value)}
            >
              <option value="">Cualquier precio</option>
              <option value="85000">$ 85.000</option>
              <option value="105000">$ 105.000</option>
              <option value="125000">$ 125.000</option>
            </select>
          </label>
          <label>
            Calificación mínima
            <select
              value={params.get('puntaje') || ''}
              onChange={(e) => filter('puntaje', e.target.value)}
            >
              <option value="">Todas</option>
              <option value="9">9 o más</option>
              <option value="9.5">9,5 o más</option>
            </select>
          </label>
          <label>
            Tipo de alojamiento
            <select
              value={params.get('tipo') || ''}
              onChange={(e) => filter('tipo', e.target.value)}
            >
              <option value="">Todos</option>
              {[...new Set(stays.map((x) => x.kind))].map((k) => (
                <option key={k}>{k}</option>
              ))}
            </select>
          </label>
          <fieldset>
            <legend>Servicios</legend>
            {['Wi-Fi', 'Cocina', 'Desayuno', 'Estacionamiento'].map((k) => (
              <label className={s.checkbox} key={k}>
                <input
                  type="checkbox"
                  checked={params.getAll('servicio').includes(k)}
                  onChange={() => service(k)}
                />
                {k}
              </label>
            ))}
          </fieldset>
        </div>
        <button className={s.secondary} onClick={reset}>
          Limpiar filtros
        </button>
      </details>
      <div className={s.sectionTitle}>
        <h2 aria-live="polite">
          {list.length} {list.length === 1 ? 'alojamiento' : 'alojamientos'}
        </h2>
        <label>
          Ordenar por
          <select
            value={params.get('orden') || ''}
            onChange={(e) => filter('orden', e.target.value)}
          >
            <option value="">Popularidad</option>
            <option value="precio">Menor precio</option>
            <option value="puntaje">Mejor calificación</option>
          </select>
        </label>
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
    coords?: string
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
      props: 'descriptions|claims',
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
        const coord = entity.claims?.P625?.[0]?.mainsnak?.datavalue?.value
        const coords =
          coord && [coord.latitude, coord.longitude].every(Number.isFinite)
            ? [coord.latitude, coord.longitude]
                .map((n: number) => n.toFixed(3).replace('.', ',') + '°')
                .join(' / ')
            : undefined
        if (active) setState({ text, coords })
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
            <p>
              {state.text}
              {state.coords && ' · Coordenadas: ' + state.coords}
            </p>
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
      <Link className={s.textLink} to="/guia">
        Volver a la guía
      </Link>
      <div className={s.intro}>
        <img src={photo(dest.image)} alt={'Paisaje de ' + dest.name} />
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
            <article key={p.id} className={s.place}>
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              <Favorite id={'lugar:' + p.id} name={p.name} />
            </article>
          ))}
        </div>
      </section>
      <Section title={'Dónde alojarse en ' + dest.name}>
        <div className={s.grid}>
          {stays
            .filter((stay) => stay.destination === dest.id)
            .map((stay) => (
              <StayCard key={stay.id} stay={stay} />
            ))}
        </div>
      </Section>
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
