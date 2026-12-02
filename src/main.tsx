import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { I18nProvider } from 'react-aria-components'
import {
  BrowserRouter,
  Link,
  NavLink,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom'
import '@fontsource/montserrat/latin-400.css'
import '@fontsource/montserrat/latin-500.css'
import '@fontsource/montserrat/latin-600.css'
import '@fontsource/montserrat/latin-700.css'
import { Icon } from './components'
import {
  ActivityPage,
  Guide,
  GuideDetail,
  Home,
  Missing,
  SearchPage,
} from './Explore'
import { BookingPage, Favorites, StayPage, Trips } from './Reservations'
import s from './App.module.css'

function Shell() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const heading = document.querySelector('main h1')?.textContent
    document.title =
      pathname === '/' || !heading ? 'Zoco Rumbo' : heading + ' | Zoco Rumbo'
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])
  const navClass = ({ isActive }: { isActive: boolean }) =>
    isActive ? s.active : undefined
  return (
    <>
      <a href="#contenido" className={s.skip}>
        Saltar al contenido
      </a>
      <header className={s.header}>
        <div className={s.headerInner}>
          <Link className={s.brand} aria-label="Zoco Rumbo, inicio" to="/">
            <img src="/marca/zoco.png" alt="ZOCO" />
            <span>Rumbo</span>
          </Link>
          <nav aria-label="Principal">
            <NavLink className={navClass} to="/" end>
              Inicio
            </NavLink>
            <NavLink className={navClass} to="/alojamientos">
              Alojamientos
            </NavLink>
            <NavLink className={navClass} to="/guia">
              Guía turística
            </NavLink>
          </nav>
          <nav aria-label="Personal">
            <NavLink className={navClass} to="/favoritos">
              <Icon name="heart" />
              Favoritos
            </NavLink>
            <NavLink className={navClass} to="/mis-viajes">
              <Icon name="trip" />
              Mis viajes
            </NavLink>
          </nav>
        </div>
      </header>
      <main id="contenido" className={s.main}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/alojamientos" element={<SearchPage />} />
          <Route path="/alojamientos/:id" element={<StayPage />} />
          <Route path="/guia" element={<Guide />} />
          <Route path="/guia/:id" element={<GuideDetail />} />
          <Route
            path="/guia/:id/actividades/:activityId"
            element={<ActivityPage />}
          />
          <Route path="/favoritos" element={<Favorites />} />
          <Route path="/mis-viajes" element={<Trips />} />
          <Route path="/mis-viajes/:id" element={<BookingPage />} />
          <Route
            path="/confirmacion/:id"
            element={<BookingPage confirmation />}
          />
          <Route path="*" element={<Missing />} />
        </Routes>
      </main>
      <footer className={s.footer}>
        <span>Zoco Rumbo</span>
        <a href="/fotos/creditos.txt">Créditos de fotografía</a>
      </footer>
    </>
  )
}
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <I18nProvider locale="es-AR">
      <BrowserRouter>
        <Shell />
      </BrowserRouter>
    </I18nProvider>
  </StrictMode>,
)
