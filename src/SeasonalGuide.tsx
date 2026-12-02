import s from './App.module.css'

type Climate = {
  landscape: string
  station: string
  period: string
  means: [number, number, number, number]
}
// Media aritmética de las tres temperaturas medias mensuales de cada estación (SMN).
const guides: Record<string, Climate> = {
  bariloche: {
    station: 'Bariloche Aero',
    period: '1991–2020',
    means: [14.6, 8.5, 2.7, 8],
    landscape:
      'En las orillas del Nahuel Huapi se encuentran las playas de piedra y los bosques andinos. Desde el Cerro Campanario se distingue cómo los brazos del lago se internan entre las montañas. En invierno, la nieve cambia el paisaje de las cumbres.',
  },
  mendoza: {
    station: 'Mendoza Observatorio',
    period: '1991–2020',
    means: [23.5, 15.7, 8.6, 17.2],
    landscape:
      'Las acequias llevan agua a las calles arboladas de la ciudad. Hacia Maipú, las hileras de viñas se abren sobre un paisaje seco con la cordillera de los Andes al fondo. En otoño, las hojas del viñedo toman tonos dorados y rojizos.',
  },
  ushuaia: {
    station: 'Ushuaia Aero',
    period: '1997–2020',
    means: [9.2, 6.3, 2.6, 6],
    landscape:
      'La ciudad se extiende entre el canal Beagle y los Andes fueguinos. Desde la costa se ven islas y montañas. En el parque nacional, los senderos atraviesan bosques de lenga hasta bahías protegidas. Incluso en verano conviene llevar abrigo para navegar.',
  },
  salta: {
    station: 'Salta Aero',
    period: '1991–2020',
    means: [21.3, 16.5, 11.3, 18.6],
    landscape:
      'Desde el cerro San Bernardo se ve cómo las calles del casco histórico se abren hacia el valle de Lerma, rodeado de laderas verdes. Las lluvias se concentran en verano. En invierno suelen alternarse mañanas frescas y tardes soleadas.',
  },
  iguazu: {
    station: 'Iguazú Aero',
    period: '1991–2020',
    means: [25.4, 21.2, 16.8, 22],
    landscape:
      'La selva misionera envuelve las pasarelas de las cataratas. Entre salto y salto aparecen paredones de roca, vegetación densa y nubes de agua pulverizada. En la ciudad, el Hito Tres Fronteras ofrece otra vista del paisaje: la unión del Iguazú y el Paraná.',
  },
  calafate: {
    station: 'El Calafate Aero',
    period: '2001–2020',
    means: [13.4, 7.1, 1.2, 8],
    landscape:
      'La estepa se abre hacia las aguas del lago Argentino. Cerca del pueblo, la reserva Laguna Nimez reúne juncales y aves acuáticas. Hacia el oeste, el camino al glaciar Perito Moreno pasa de la estepa al bosque andino. El viento puede sentirse incluso en los días templados.',
  },
}
const seasons = [
  ['Verano', 'dic–feb'],
  ['Otoño', 'mar–may'],
  ['Invierno', 'jun–ago'],
  ['Primavera', 'sep–nov'],
]
export function SeasonalGuide({ destination }: { destination: string }) {
  const guide = guides[destination]
  if (!guide) return null
  return (
    <div className={s.stack}>
      <p>{guide.landscape}</p>
      <section>
        <h3>Temperatura media por estación</h3>
        <dl className={s.seasons}>
          {seasons.map(([name, months], index) => (
            <div key={name}>
              <dt>
                {name} <small>{months}</small>
              </dt>
              <dd>
                {guide.means[index].toLocaleString('es-AR', {
                  minimumFractionDigits: 1,
                })}{' '}
                °C
              </dd>
            </div>
          ))}
        </dl>
        <p className={s.meta}>
          Promedios históricos de {guide.station}, {guide.period}.{' '}
          <a href="https://repositorio.smn.gob.ar/handle/20.500.12160/2506">
            Fuente: Servicio Meteorológico Nacional
          </a>
        </p>
      </section>
    </div>
  )
}
