import { createContext, useContext, useEffect, useMemo, useRef, type ReactNode } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/gsap'

interface LenisApi {
  scrollTo: (target: string | HTMLElement, opts?: { immediate?: boolean; offset?: number }) => void
  start: () => void
  stop: () => void
}

const LenisContext = createContext<LenisApi>({
  scrollTo: () => {},
  start: () => {},
  stop: () => {},
})

/**
 * Smooth scrolling (Lenis) driven by GSAP's ticker so ScrollTrigger and Lenis
 * share one animation frame — no jitter between scroll and scrubbed motion.
 * Touch devices keep native momentum scrolling.
 */
export function LenisProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null)
  const startedRef = useRef(false)

  useEffect(() => {
    const reduced = prefersReducedMotion()
    // Responsive, buttery wheel scrolling: content follows the wheel immediately
    // and settles softly (lerp), instead of a long fixed-duration glide.
    // Phones keep their own native momentum (syncTouch: false) — never hijacked.
    const lenis = new Lenis({
      lerp: 0.12,
      smoothWheel: !reduced,
      syncTouch: false,
      wheelMultiplier: 1,
      touchMultiplier: 1,
    })
    lenisRef.current = lenis
    if (!startedRef.current) lenis.stop()

    lenis.on('scroll', ScrollTrigger.update)
    const raf = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  const api = useMemo<LenisApi>(
    () => ({
      scrollTo: (target, opts) => {
        const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target
        if (!el) return
        const immediate = opts?.immediate ?? prefersReducedMotion()
        if (lenisRef.current) {
          lenisRef.current.scrollTo(el, { offset: opts?.offset ?? 0, immediate, duration: 1.4 })
        } else {
          el.scrollIntoView({ behavior: immediate ? 'auto' : 'smooth' })
        }
      },
      start: () => {
        startedRef.current = true
        lenisRef.current?.start()
      },
      stop: () => {
        startedRef.current = false
        lenisRef.current?.stop()
      },
    }),
    [],
  )

  return <LenisContext.Provider value={api}>{children}</LenisContext.Provider>
}

export const useLenis = () => useContext(LenisContext)
