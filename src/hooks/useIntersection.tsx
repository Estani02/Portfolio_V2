import { useEffect, useRef, useState } from 'react'

/**
 * Devuelve `isIntersecting` cuando el elemento entra en pantalla.
 * Con `once` deja de observar después de la primera vez.
 */
export default function useIntersection<T extends Element = HTMLSpanElement>(
  threshold = 0.5,
  once = false,
) {
  const [isIntersecting, setIsIntersecting] = useState(false)
  const elementRef = useRef<T>(null)

  useEffect(() => {
    const element = elementRef.current

    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return
        setIsIntersecting(entry.isIntersecting)
        if (once && entry.isIntersecting) observer.disconnect()
      },
      { threshold },
    )

    observer.observe(element)

    return () => observer.disconnect()
  }, [threshold, once])

  return { elementRef, isIntersecting }
}
