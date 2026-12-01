import { useEffect, useRef, useState } from 'react'
import { useLenis } from '../../hooks/useLenis'
import { gsap, prefersReducedMotion } from '../../lib/gsap'

const ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'families', label: 'Families' },
  { id: 'couple', label: 'Couple' },
  { id: 'celebration', label: 'Celebration' },
  { id: 'mehendi', label: 'Mehendi' },
  { id: 'wedding', label: 'Wedding' },
  { id: 'reception', label: 'Reception' },
] as const

/** Sections that aren't in the menu light up their nearest chapter. */
const ALIAS: Record<string, string> = {
  gallery: 'couple',
  'save-the-date': 'celebration',
  blessings: 'reception',
}

/**
 * Minimal floating navigation: a monogram and small-caps links on desktop,
 * a full-screen menu on mobile. Hides while reading downward, returns on the
 * way up, and switches to gold-on-dark over the midnight Reception.
 */
export function Navigation({ visible }: { visible: boolean }) {
  const { scrollTo, stop, start } = useLenis()
  const [active, setActive] = useState('home')
  const [dark, setDark] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)

  // Active section + theme + hide-on-scroll, all from one rAF-throttled listener.
  useEffect(() => {
    let lastY = window.scrollY
    let ticking = false
    const update = () => {
      ticking = false
      const y = window.scrollY
      const probe = window.innerHeight * 0.45
      let current = 'home'
      let theme = 'light'
      document.querySelectorAll<HTMLElement>('main section[id]').forEach((s) => {
        const r = s.getBoundingClientRect()
        if (r.top <= probe && r.bottom > probe) current = s.id
        if (r.top <= 40 && r.bottom > 40) theme = s.dataset.theme ?? 'light'
      })
      setActive(ALIAS[current] ?? current)
      setDark(theme === 'dark')
      if (Math.abs(y - lastY) > 6) {
        setHidden(y > lastY && y > window.innerHeight * 0.6)
        lastY = y
      }
    }
    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(update)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    update()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Mobile menu animation + scroll lock + Escape to close.
  useEffect(() => {
    const el = menuRef.current
    if (!el) return
    const reduced = prefersReducedMotion()
    if (menuOpen) {
      stop()
      gsap.set(el, { display: 'flex' })
      gsap.fromTo(el, { clipPath: 'circle(0% at 100% 0%)' }, { clipPath: 'circle(150% at 100% 0%)', duration: reduced ? 0 : 1.1, ease: 'expo.inOut' })
      gsap.fromTo(el.querySelectorAll('.menu-link'), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: reduced ? 0 : 1, stagger: 0.06, delay: reduced ? 0 : 0.35, ease: 'power3.out' })
      el.querySelector<HTMLElement>('.menu-link')?.focus({ preventScroll: true })
      const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false)
      window.addEventListener('keydown', onKey)
      return () => window.removeEventListener('keydown', onKey)
    } else if (el.style.display === 'flex') {
      start()
      gsap.to(el, {
        clipPath: 'circle(0% at 100% 0%)',
        duration: reduced ? 0 : 0.8,
        ease: 'expo.inOut',
        onComplete: () => {
          gsap.set(el, { display: 'none' })
        },
      })
      toggleRef.current?.focus({ preventScroll: true })
    }
  }, [menuOpen, start, stop])

  const go = (id: string) => {
    setMenuOpen(false)
    // Let the menu begin closing (and Lenis restart) before travelling.
    window.setTimeout(() => scrollTo(`#${id}`), menuOpen ? 120 : 0)
  }

  const text = dark ? 'text-champagne' : 'text-navy'
  const shown = visible && (!hidden || menuOpen)

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,opacity] duration-700 ease-[var(--ease-silk)] ${shown ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}`}
        inert={!visible}
      >
        <nav aria-label="Invitation sections" className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-4 sm:px-8 lg:py-5">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault()
              go('home')
            }}
            className={`font-script text-[1.9rem] leading-none transition-colors duration-700 ${dark ? 'text-champagne' : 'text-gold-deep'}`}
            aria-label="Srishti and Rishabh — back to top"
          >
            S <span className="font-serif text-base italic">&amp;</span> R
          </a>

          <ul
            className={`hidden items-center gap-1 rounded-full border px-2 py-1.5 backdrop-blur-md transition-colors duration-700 lg:flex ${dark ? 'border-champagne/25 bg-midnight/40' : 'border-gold/25 bg-floral/55'}`}
          >
            {ITEMS.map((item) => {
              const isActive = active === item.id
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? 'true' : undefined}
                    onClick={(e) => {
                      e.preventDefault()
                      go(item.id)
                    }}
                    className={`relative block rounded-full px-3.5 py-2 font-sans text-[0.66rem] font-medium uppercase tracking-[0.22em] transition-colors duration-500 xl:px-4 ${text} ${isActive ? '' : 'opacity-60 hover:opacity-100'}`}
                  >
                    {item.label}
                    <span
                      className={`absolute bottom-1 left-1/2 h-[3px] w-[3px] -translate-x-1/2 rotate-45 bg-gold transition-[opacity,transform] duration-500 ${isActive ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`}
                      aria-hidden="true"
                    />
                  </a>
                </li>
              )
            })}
          </ul>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className={`relative z-[61] flex h-11 items-center gap-3 rounded-full border px-4 font-sans text-[0.66rem] font-medium uppercase tracking-[0.25em] backdrop-blur-md transition-colors duration-700 lg:hidden ${
              menuOpen ? 'border-gold/40 bg-floral text-navy' : dark ? 'border-champagne/30 bg-midnight/40 text-champagne' : 'border-gold/30 bg-floral/60 text-navy'
            }`}
          >
            <span>{menuOpen ? 'Close' : 'Menu'}</span>
            <span className="relative block h-2.5 w-4" aria-hidden="true">
              <span className={`absolute left-0 top-0 h-px w-full bg-current transition-transform duration-500 ${menuOpen ? 'translate-y-[5px] rotate-45' : ''}`} />
              <span className={`absolute bottom-0 left-0 h-px w-full bg-current transition-transform duration-500 ${menuOpen ? '-translate-y-[4px] -rotate-45' : ''}`} />
            </span>
          </button>
        </nav>
      </header>

      <div
        ref={menuRef}
        id="mobile-menu"
        className="paper-grain fixed inset-0 z-[55] hidden flex-col items-center justify-center bg-ivory lg:hidden"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
      >
        <div className="pointer-events-none absolute inset-4 border border-champagne/40" />
        <p className="eyebrow mb-8 text-gold">Srishti &amp; Rishabh</p>
        <ul className="flex flex-col items-center gap-1">
          {ITEMS.map((item, i) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  go(item.id)
                }}
                className={`menu-link group flex items-baseline gap-4 py-1.5 font-display text-[2.4rem] font-light leading-tight sm:text-5xl ${active === item.id ? 'text-gold-deep' : 'text-navy'}`}
              >
                <span className="font-sans text-[0.6rem] tracking-[0.2em] text-gold">{String(i + 1).padStart(2, '0')}</span>
                <span className="italic transition-transform duration-500 group-hover:translate-x-1">{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-10 font-display text-lg italic text-ink/50">11 February 2027</p>
      </div>
    </>
  )
}
