import { useEffect, useState, type RefObject } from 'react'

export function useInView(ref: RefObject<HTMLElement | null>) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element || typeof IntersectionObserver === 'undefined') return
    const threshold = 0.35
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.intersectionRatio >= threshold)
    }, { threshold })
    observer.observe(element)
    return () => observer.disconnect()
  }, [ref])

  return visible
}
