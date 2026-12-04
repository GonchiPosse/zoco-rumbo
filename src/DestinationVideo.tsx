import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import type { Destination } from './catalog'
import { useInView } from './useInView'
import s from './DestinationGallery.module.css'

export function DestinationVideo({ destination }: { destination: Destination }) {
  const player = useRef<HTMLVideoElement>(null)
  const reducedMotion = useReducedMotion()
  const visible = useInView(player)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const video = player.current
    if (!video || failed) return
    if (!reducedMotion && visible) void video.play().catch(() => {})
    else if (!video.paused) video.pause()
  }, [failed, reducedMotion, visible])

  return (
    <section className={s.videoPlayer} aria-label={'Vista panorámica de ' + destination.name}>
      <video
        ref={player}
        className={s.video}
        src={'/videos/' + destination.id + '.mp4'}
        poster={'/videos/' + destination.id + '.webp'}
        preload="metadata"
        playsInline
        muted
        loop
        aria-label={'Video panorámico de ' + destination.name}
        onError={() => setFailed(true)}
      />
      {failed && (
        <p className={s.videoMessage} role="status">El video no está disponible.</p>
      )}
    </section>
  )
}
