import { useEffect, useRef } from 'react'

type Variant = 'gold' | 'petals' | 'stars' | 'embers' | 'marigold' | 'bokeh'

interface Props {
  variant: Variant
  /** Particles per 100,000 px² of screen (scaled down automatically on phones). */
  density?: number
  className?: string
}

interface P {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  phase: number
  speed: number
  rot: number
  vr: number
  sprite: number
}

const PETAL_COLORS: Record<string, [string, string][]> = {
  petals: [
    ['#fdeee8', '#e9b9ab'],
    ['#fffaf2', '#ead7c0'],
    ['#f8dcd3', '#d69b8c'],
  ],
  marigold: [
    ['#ffd86b', '#e88a1a'],
    ['#fff0a8', '#e9b52a'],
    ['#ffe08a', '#f0a030'],
  ],
}

function glowSprite(rgb: string, size: number) {
  const c = document.createElement('canvas')
  c.width = c.height = size
  const g = c.getContext('2d')!
  const grd = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  grd.addColorStop(0, `rgba(${rgb},1)`)
  grd.addColorStop(0.25, `rgba(${rgb},0.55)`)
  grd.addColorStop(1, `rgba(${rgb},0)`)
  g.fillStyle = grd
  g.fillRect(0, 0, size, size)
  return c
}

function petalSprite(light: string, dark: string) {
  const w = 28
  const h = 40
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const g = c.getContext('2d')!
  const grd = g.createLinearGradient(0, 0, w, h)
  grd.addColorStop(0, light)
  grd.addColorStop(1, dark)
  g.fillStyle = grd
  g.beginPath()
  g.moveTo(w / 2, 1)
  g.bezierCurveTo(w, h * 0.25, w * 0.95, h * 0.85, w / 2, h - 1)
  g.bezierCurveTo(w * 0.05, h * 0.85, 0, h * 0.25, w / 2, 1)
  g.fill()
  return c
}

const SPRITES: Record<Variant, () => HTMLCanvasElement[]> = {
  petals: () => PETAL_COLORS.petals.map(([a, b]) => petalSprite(a, b)),
  marigold: () => PETAL_COLORS.marigold.map(([a, b]) => petalSprite(a, b)),
  stars: () => [glowSprite('255,244,214', 32), glowSprite('214,183,121', 32)],
  embers: () => [glowSprite('255,196,102', 32), glowSprite('255,226,160', 32)],
  gold: () => [glowSprite('226,196,128', 32), glowSprite('255,236,190', 32)],
  bokeh: () => [glowSprite('255,214,140', 48), glowSprite('255,170,200', 48), glowSprite('255,236,190', 48)],
}

/**
 * Ambient particles. Performance notes:
 *  - The canvas is only one screen tall and travels with the reader through its
 *    section, so each frame clears/draws a viewport — not a 2,000px section.
 *  - Rendered at 1× pixel density (soft glows don't need retina sharpness).
 *  - Animates only while its section is on screen and the tab is visible.
 *  - Reduced motion: falling petals are dropped; glows render one still frame.
 */
export function Particles({ variant, density = 3, className = '' }: Props) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const host = canvas?.parentElement
    if (!canvas || !host) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isPetal = variant === 'petals' || variant === 'marigold'
    if (reduced && (isPetal || variant === 'embers')) return

    const sprites = SPRITES[variant]()
    let w = 0
    let h = 0
    let hostH = 0
    let particles: P[] = []
    let raf = 0
    let running = false
    let visible = false
    let last = performance.now()

    const spawn = (anywhere: boolean): P => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : isPetal ? -30 : h + 20,
      vx: isPetal ? 6 + Math.random() * 14 : (Math.random() - 0.5) * 6,
      vy: isPetal ? 22 + Math.random() * 24 : variant === 'embers' ? -(14 + Math.random() * 20) : variant === 'stars' ? 0 : -(4 + Math.random() * 9),
      size:
        variant === 'stars' ? 2 + Math.random() * 5 : variant === 'bokeh' ? 8 + Math.random() * 22 : isPetal ? 7 + Math.random() * 9 : 3 + Math.random() * 6,
      phase: Math.random() * Math.PI * 2,
      speed: 0.4 + Math.random() * 0.9,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 1.2,
      sprite: Math.floor(Math.random() * sprites.length),
    })

    // keep the one-screen canvas inside the visible part of its section
    const follow = () => {
      const r = host.getBoundingClientRect()
      const offset = Math.max(0, Math.min(-r.top, hostH - h))
      canvas.style.transform = `translate3d(0,${offset}px,0)`
    }

    const resize = () => {
      w = Math.max(1, host.clientWidth)
      hostH = host.clientHeight
      h = Math.max(1, Math.min(hostH, window.innerHeight))
      canvas.width = Math.round(w)
      canvas.height = Math.round(h)
      canvas.style.height = `${h}px`
      const phone = w < 768 ? 0.55 : 1
      const count = Math.round(((w * h) / 100000) * density * phone)
      particles = Array.from({ length: Math.min(count, isPetal ? 26 : 90) }, () => spawn(true))
      follow()
      if (!running) draw(0)
    }

    const draw = (dt: number) => {
      ctx.clearRect(0, 0, w, h)
      const t = performance.now() / 1000
      for (const p of particles) {
        if (dt > 0) {
          p.x += (p.vx + Math.sin(t * p.speed + p.phase) * (isPetal ? 14 : 5)) * dt
          p.y += p.vy * dt
          p.rot += p.vr * dt
          const out = isPetal ? p.y > h + 40 : variant === 'stars' ? false : p.y < -30
          if (out || p.x > w + 40 || p.x < -40) Object.assign(p, spawn(false))
        }
        const sprite = sprites[p.sprite]
        if (isPetal) {
          const flip = Math.cos(t * p.speed * 1.6 + p.phase)
          ctx.setTransform(Math.cos(p.rot), Math.sin(p.rot), -Math.sin(p.rot) * (0.35 + Math.abs(flip) * 0.65), Math.cos(p.rot) * (0.35 + Math.abs(flip) * 0.65), p.x, p.y)
          ctx.globalAlpha = 0.85
          ctx.drawImage(sprite, -p.size / 2, -p.size * 0.7, p.size, p.size * 1.4)
        } else {
          const tw = variant === 'stars' ? 0.25 + 0.75 * Math.abs(Math.sin(t * p.speed + p.phase)) : 0.3 + 0.5 * Math.abs(Math.sin(t * p.speed * 0.8 + p.phase))
          ctx.globalAlpha = reduced ? 0.6 : variant === 'bokeh' ? tw * 0.55 : tw
          const s = p.size * 2.4
          ctx.drawImage(sprite, p.x - s / 2, p.y - s / 2, s, s)
        }
      }
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.globalAlpha = 1
    }

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      follow()
      draw(dt)
      raf = requestAnimationFrame(loop)
    }

    const setRunning = () => {
      const should = visible && !document.hidden && !reduced
      if (should && !running) {
        running = true
        last = performance.now()
        raf = requestAnimationFrame(loop)
      } else if (!should && running) {
        running = false
        cancelAnimationFrame(raf)
      }
    }

    const ro = new ResizeObserver(resize)
    ro.observe(host)
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        if (reduced && visible) follow()
        setRunning()
      },
      { rootMargin: '50px' },
    )
    io.observe(host)
    document.addEventListener('visibilitychange', setRunning)
    resize()

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      document.removeEventListener('visibilitychange', setRunning)
    }
  }, [variant, density])

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute left-0 top-0 w-full will-change-transform ${className}`} />
}
