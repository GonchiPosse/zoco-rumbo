import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { stays } from './catalog'
import { BookingPage, Favorites, StayPage } from './Reservations'
import { Favorite } from './components'
import { ActivityPage, GuideDetail } from './Explore'
import { reviewAverage } from './reviews'
import { book } from './storage'
import { dateError, filterStays, nights, readSearch, results, setSearch } from './travel'

const dates = { arrival: '2092-02-28', departure: '2092-03-01', guests: 2 }
beforeEach(() => localStorage.clear())
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
describe('fechas y búsqueda', () => {
  it('cuenta noches de calendario en un cambio de mes bisiesto', () =>
    expect(nights(dates)).toBe(2))
  it('rechaza fechas inválidas, fechas pasadas y estadías de cero noches', () => {
    for (const arrival of ['2092-02-30', '2000-01-01', dates.departure]) {
      expect(dateError({ ...dates, arrival }, true)).toBeTruthy()
    }
  })
  it('permite explorar sin fechas y requiere las dos al reservar', () => {
    const open = { ...dates, arrival: '', departure: '' }
    expect(dateError(open)).toBe('')
    expect(dateError(open, true)).toBeTruthy()
  })
  it('combina destino, presupuesto, capacidad, tipo, servicios y calificación', () => {
    const params = new URLSearchParams(
      'destino=bariloche&precio=100000&huespedes=4&tipo=Cabaña&servicio=Wi-Fi&servicio=Cocina&puntaje=9',
    )
    expect(results(params, []).map((s) => s.id)).toEqual(['refugio-arrayanes'])
    params.set('precio', '90000')
    expect(results(params, [])).toHaveLength(0)
  })
  it('ordena por precio, calificación y popularidad', () => {
    expect(results(new URLSearchParams('orden=precio'), [])[0].price).toBe(
      76000,
    )
    const best = results(new URLSearchParams('orden=puntaje'), [])[0]
    expect(reviewAverage(best.reviews)).toBe(9.6)
    expect(results(new URLSearchParams('orden=precio-desc'), [])[0].price).toBe(
      146000,
    )
    const lowest = results(new URLSearchParams('orden=puntaje-asc'), [])[0]
    expect(reviewAverage(lowest.reviews)).toBe(8.9)
    expect(results(new URLSearchParams(), [])[0].id).toBe('patio-de-cuyo')
  })
  it('restringe los filtros a los alojamientos de la localidad', () => {
    const local = stays.filter((stay) => stay.destination === 'bariloche')
    const params = new URLSearchParams('precio=85000&servicio=Cocina')
    expect(filterStays(local, params).map((stay) => stay.id)).toEqual([
      'mirador-del-lago',
    ])
  })
  it('combina habitaciones mínimas con huéspedes y permite quitar el filtro', () => {
    const query = new URLSearchParams('destino=mendoza&huespedes=4')
    const search = readSearch(query)
    const withBedrooms = setSearch(query, { ...search, bedrooms: 3 })
    expect(readSearch(withBedrooms).bedrooms).toBe(3)
    expect(results(withBedrooms, []).map((stay) => stay.id)).toEqual(['casa-del-vinedo'])
    expect(setSearch(withBedrooms, search).has('habitaciones')).toBe(false)
    withBedrooms.set('huespedes', '7')
    expect(results(withBedrooms, [])).toHaveLength(0)
  })
})

describe('opiniones', () => {
  it('permite leer todas las opiniones detrás del promedio del alojamiento', () => {
    render(
      <MemoryRouter initialEntries={['/alojamientos/refugio-arrayanes']}>
        <Routes><Route path="/alojamientos/:id" element={<StayPage />} /></Routes>
      </MemoryRouter>,
    )
    const opinions = within(screen.getByRole('region', { name: 'Opiniones' }))
    expect(opinions.getByText('9,4')).toBeTruthy()
    expect(opinions.getByText('3 opiniones')).toBeTruthy()
    expect(opinions.getAllByRole('listitem')).toHaveLength(1)
    fireEvent.click(opinions.getByRole('button', { name: 'Ver todas las opiniones' }))
    expect(opinions.getAllByRole('listitem')).toHaveLength(3)
    for (const review of stays[0].reviews) expect(opinions.getByText(review.text)).toBeTruthy()
  })

  it('muestra el promedio de la actividad y deja recorrer sus opiniones', () => {
    render(
      <MemoryRouter initialEntries={['/guia/bariloche/actividades/campanario']}>
        <Routes>
          <Route path="/guia/:id/actividades/:activityId" element={<ActivityPage />} />
        </Routes>
      </MemoryRouter>,
    )
    const opinions = within(screen.getByRole('region', { name: 'Opiniones' }))
    expect(opinions.getByText('9,5')).toBeTruthy()
    expect(opinions.getByText('1 de 3')).toBeTruthy()
    expect(opinions.getByRole('article').textContent).toContain('9,7 de 10')
    fireEvent.click(opinions.getByRole('button', { name: 'Opinión siguiente' }))
    expect(opinions.getByText('2 de 3')).toBeTruthy()
    expect(opinions.getByRole('article').textContent).toContain('9,2 de 10')
  })
})
describe('reservas y favoritos', () => {
  it('rechaza superposiciones y permite entrar el día de la salida anterior', async () => {
    await book(stays[0], dates, 'Luz Gómez')
    await expect(book(stays[0], dates, 'Ana Díaz')).rejects.toThrow(
      'disponible',
    )
    await expect(
      book(
        stays[0],
        { ...dates, arrival: dates.departure, departure: '2092-03-03' },
        'Ana Díaz',
      ),
    ).resolves.toBeTruthy()
  })
  it('rechaza superar la capacidad y avisa si falla la escritura', async () => {
    await expect(
      book(stays[0], { ...dates, guests: 6 }, 'Ana'),
    ).rejects.toThrow('disponible')
    const write = vi
      .spyOn(Storage.prototype, 'setItem')
      .mockImplementation(() => {
        throw Error()
      })
    try {
      await expect(book(stays[0], dates, 'Ana')).rejects.toThrow(
        'almacenamiento',
      )
    } finally {
      write.mockRestore()
    }
  })
  it('confirma desde la ficha y recupera el importe pactado', async () => {
    render(
      <MemoryRouter
        initialEntries={[
          '/alojamientos/refugio-arrayanes?entrada=2092-02-28&salida=2092-03-01&huespedes=2',
        ]}
      >
        <Routes>
          <Route path="/alojamientos/:id" element={<StayPage />} />
          <Route
            path="/confirmacion/:id"
            element={<BookingPage confirmation />}
          />
        </Routes>
      </MemoryRouter>,
    )
    fireEvent.change(screen.getByLabelText('Nombre y apellido'), {
      target: { value: 'Luz Gómez' },
    })
    fireEvent.change(screen.getByLabelText('Correo electrónico'), {
      target: { value: 'luz@example.org' },
    })
    fireEvent.click(screen.getByText('Revisar reserva'))
    expect(screen.getByText('Revisá tu reserva')).toBeTruthy()
    fireEvent.click(screen.getByText('Confirmar reserva'))
    await screen.findByText('Reserva confirmada')
    const saved = JSON.parse(localStorage.getItem('zoco-rumbo:v1')!)
    expect(saved.bookings[0]).toMatchObject({
      total: 196000,
      rate: 98000,
      name: 'Luz Gómez',
    })
  })
  it('guarda y elimina un lugar turístico tras volver a montar la interfaz', async () => {
    const first = render(<Favorite id="lugar:beagle" name="Canal Beagle" />)
    fireEvent.click(screen.getByRole('button'))
    await waitFor(() =>
      expect(screen.getByRole('button').getAttribute('aria-pressed')).toBe(
        'true',
      ),
    )
    first.unmount()
    render(
      <MemoryRouter>
        <Favorites />
      </MemoryRouter>,
    )
    expect(screen.getByText('Canal Beagle')).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: /Quitar/ }))
    await screen.findByText('Todavía no guardaste favoritos')
  })
  it('permite reintentar Wikidata conservando el acceso al alojamiento', async () => {
    const request = vi
      .fn()
      .mockRejectedValueOnce(new Error())
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          entities: {
            Q47772: { descriptions: { es: { value: 'Ciudad de prueba' } } },
          },
        }),
      })
    vi.stubGlobal('fetch', request)
    render(
      <MemoryRouter initialEntries={['/guia/bariloche']}>
        <Routes>
          <Route path="/guia/:id" element={<GuideDetail />} />
        </Routes>
      </MemoryRouter>,
    )
    fireEvent.click(await screen.findByText('Reintentar'))
    await screen.findByText('Ciudad de prueba')
    expect(
      screen.getByText('Buscar alojamiento').getAttribute('href'),
    ).toContain('destino=bariloche')
  })
})
