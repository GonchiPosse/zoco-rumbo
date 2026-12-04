import { useEffect, useId, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { Icon, ReviewSummary } from './components'
import { formatRating, type Review } from './reviews'
import { useInView } from './useInView'
import app from './App.module.css'
import s from './ReviewPanels.module.css'

function ReviewHeader({ title, reviews }: { title: string; reviews: readonly Review[] }) {
  return (
    <header className={s.heading}>
      <h2 id={title}>Opiniones</h2>
      <ReviewSummary reviews={reviews} />
    </header>
  )
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <article className={s.card}>
      <div className={s.byline}>
        <strong>{review.author}</strong>
        <span className={s.rating}>{formatRating(review.score)} de 10</span>
      </div>
      <blockquote>{review.text}</blockquote>
    </article>
  )
}

export function StayReviews({ reviews }: { reviews: readonly Review[] }) {
  const title = useId()
  const list = useId()
  const [expanded, setExpanded] = useState(false)

  return (
    <section className={`${s.panel} ${app.stayReviews}`} aria-labelledby={title} aria-description="Reseñas simuladas">
      <ReviewHeader title={title} reviews={reviews} />
      {reviews.length > 0 && (
        <ul className={s.list} id={list}>
          {(expanded ? reviews : reviews.slice(0, 1)).map((review) => (
            <li key={review.author}><ReviewCard review={review} /></li>
          ))}
        </ul>
      )}
      {reviews.length > 1 && (
        <button
          className={app.secondary}
          type="button"
          aria-expanded={expanded}
          aria-controls={list}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? 'Ver menos opiniones' : 'Ver todas las opiniones'}
        </button>
      )}
    </section>
  )
}

type Slide = { index: number; previous?: number; direction?: 'next' | 'previous' }

function nextSlide(current: number, delta: number, count: number): Slide {
  return {
    index: (current + delta + count) % count,
    previous: current,
    direction: delta > 0 ? 'next' : 'previous',
  }
}

export function PlaceReviews({ reviews }: { reviews: readonly Review[] }) {
  const title = useId()
  const carousel = useRef<HTMLDivElement>(null)
  const visible = useInView(carousel)
  const reducedMotion = useReducedMotion()
  const [slide, setSlide] = useState<Slide>({ index: 0 })
  const [playback, setPlayback] = useState<boolean | null>(null)
  const [hovered, setHovered] = useState(false)
  const playing = playback ?? !reducedMotion
  const rotating = playing && visible && !hovered && reviews.length > 1

  useEffect(() => {
    if (!rotating) return
    const timer = window.setInterval(() => {
      setSlide((current) => nextSlide(current.index, 1, reviews.length))
    }, 6000)
    return () => window.clearInterval(timer)
  }, [reviews.length, rotating])

  function move(delta: number) {
    setPlayback(false)
    setSlide((current) => nextSlide(current.index, delta, reviews.length))
  }

  return (
    <section
      className={s.panel}
      aria-labelledby={title}
      aria-description="Reseñas simuladas"
      aria-roledescription="carrusel"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <ReviewHeader title={title} reviews={reviews} />
      <div
        className={s.slides}
        data-direction={slide.direction}
        ref={carousel}
        aria-live={playing ? 'off' : 'polite'}
      >
        {reviews.map((review, position) => (
          <div
            key={review.author}
            className={s.slide}
            data-current={position === slide.index || undefined}
            data-previous={position === slide.previous || undefined}
            aria-hidden={position !== slide.index}
          >
            <ReviewCard review={review} />
          </div>
        ))}
      </div>
      {reviews.length > 1 && (
        <div className={s.controls} role="group" aria-label="Controles de opiniones">
          <span className={s.position}>{slide.index + 1} de {reviews.length}</span>
          <button className={app.secondary} type="button" aria-label="Opinión anterior" onClick={() => move(-1)}>
            <Icon name="back" />
          </button>
          <button
            className={app.secondary}
            type="button"
            aria-label={playing ? 'Pausar opiniones' : 'Reproducir opiniones'}
            onClick={() => setPlayback(!playing)}
          >
            <Icon name={playing ? 'pause' : 'play'} />
          </button>
          <button className={app.secondary} type="button" aria-label="Opinión siguiente" onClick={() => move(1)}>
            <Icon name="forward" />
          </button>
        </div>
      )}
    </section>
  )
}
