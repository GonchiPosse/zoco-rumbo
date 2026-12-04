import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, LazyMotion, useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'
import { Link } from 'react-router-dom'
import { photo } from './catalog'
import type { DestinationPhoto } from './destinationPhotos'
import { Icon } from './components'
import { useInView } from './useInView'
import s from './DestinationGallery.module.css'

const intervalMs = 5500
const loadMotion = () => import('./galleryMotion').then((module) => module.default)

export function DestinationGallery({ photos, label }: {
  photos: DestinationPhoto[]
  label: string
}) {
  const frame = useRef<HTMLDivElement>(null)
  const inView = useInView(frame)
  const reducedMotion = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [playback, setPlayback] = useState<boolean | null>(null)
  const [hovered, setHovered] = useState(false)
  const [linkFocused, setLinkFocused] = useState(false)
  const active = photos[index]
  const nextPhoto = photos[(index + 1) % photos.length].image
  const playing = playback ?? !reducedMotion
  const rotating = playing && inView && !hovered && !linkFocused

  useEffect(() => {
    const image = new Image()
    image.src = photo(nextPhoto)
  }, [nextPhoto])

  useEffect(() => {
    if (!rotating) return
    const timer = window.setTimeout(() => {
      setIndex((current) => (current + 1) % photos.length)
    }, intervalMs)
    return () => window.clearTimeout(timer)
  }, [index, photos.length, rotating])

  function select(next: number) {
    setPlayback(false)
    setIndex((next + photos.length) % photos.length)
  }

  const caption = (
    <span className={s.caption} aria-live={playing ? 'off' : 'polite'}>
      <strong>{active.location}</strong>
      <span>{active.detail}</span>
    </span>
  )

  return (
    <section
      className={s.gallery}
      aria-label={label}
      aria-roledescription="carrusel"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className={s.frame} ref={frame}>
        <div className={s.images} role="img" aria-label={`${active.detail}, ${active.location}`}>
          <LazyMotion features={loadMotion}>
            <AnimatePresence initial={false}>
              <m.img
                className={s.image}
                key={active.image}
                src={photo(active.image)}
                alt=""
                fetchPriority={index === 0 ? 'high' : 'auto'}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reducedMotion ? 0 : 0.55, ease: 'easeInOut' }}
              />
            </AnimatePresence>
          </LazyMotion>
        </div>
        <Link
          className={s.photoLink}
          to={active.to}
          aria-label={'Ver la guía de ' + active.location}
          onFocus={() => setLinkFocused(true)}
          onBlur={() => setLinkFocused(false)}
        >
          {caption}
        </Link>
      </div>
      <div className={s.controls} role="group" aria-label="Controles de la portada">
        <button type="button" aria-label="Foto anterior" onClick={() => select(index - 1)}>
          <Icon name="back" />
        </button>
        <button
          type="button"
          aria-label={playing ? 'Pausar fotos' : 'Reproducir fotos'}
          onClick={() => setPlayback(!playing)}
        >
          <Icon name={playing ? 'pause' : 'play'} />
        </button>
        <button type="button" aria-label="Foto siguiente" onClick={() => select(index + 1)}>
          <Icon name="forward" />
        </button>
      </div>
    </section>
  )
}
