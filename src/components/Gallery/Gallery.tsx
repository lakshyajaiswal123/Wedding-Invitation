import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { wedding } from '../../config/wedding'
import { useGsap } from '../../hooks/useGsap'
import { useLenis } from '../../hooks/useLenis'
import { gsap } from '../../lib/gsap'
import { EASE, desktopParallax, promote, revealLines } from '../../lib/motion'
import { PhotoFrame } from '../common/PhotoFrame'

const LAYOUT = [
  { aspect: '4 / 5', shape: 'arch' as const, grid: 'lg:col-span-5 lg:col-start-1', speed: 6 },
  { aspect: '3 / 2', shape: 'rect' as const, grid: 'lg:col-span-6 lg:col-start-7 lg:mt-40', speed: 14 },
  { aspect: '3 / 4', shape: 'rect' as const, grid: 'lg:col-span-4 lg:col-start-2', speed: 10 },
  { aspect: '3 / 2', shape: 'rect' as const, grid: 'lg:col-span-6 lg:col-start-6 lg:mt-28', speed: 4 },
  { aspect: '4 / 5', shape: 'oval' as const, grid: 'lg:col-span-4 lg:col-start-2', speed: 12 },
  { aspect: '4 / 5', shape: 'arch' as const, grid: 'lg:col-span-4 lg:col-start-8 lg:mt-32', speed: 6 },
]
const NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII']

/** Editorial gallery: a staggered layout with depth on desktop, one large photo per row on phones. Never pins. */
export function Gallery() {
  const root = useRef<HTMLElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const [open, setOpen] = useState<number | null>(null)
  const photos = wedding.photos.gallery

  useGsap(root, ({ reduced }) => {
    if (reduced) return
    revealLines(heading.current)
    gsap.utils.toArray<HTMLElement>('.gallery-item').forEach((item) =>
      gsap.from(item, { y: 60, opacity: 0, duration: 1.4, ease: EASE.silk, scrollTrigger: { trigger: item, start: 'top 90%', once: true } }),
    )
    // Desktop: each frame drifts at its own depth while you scroll — nothing pins.
    desktopParallax(() => {
      promote('.gallery-drift')
      gsap.utils.toArray<HTMLElement>('.gallery-drift').forEach((el) => {
        const speed = Number(el.dataset.speed || 8)
        gsap.fromTo(el, { yPercent: speed }, { yPercent: -speed, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } })
      })
    })
  })

  return (
    <section ref={root} id="gallery" data-theme="light" aria-labelledby="gallery-title" className="relative bg-ivory px-5 py-24 sm:px-8 lg:py-36">
      <div className="mx-auto max-w-2xl text-center">
        <p className="eyebrow mb-5 text-gold-deep">The Gallery</p>
        <h2 id="gallery-title" ref={heading} className="font-display text-[clamp(2.6rem,5.5vw,5rem)] font-light leading-[1] text-navy">
          Our Story <em className="text-gold-deep">in Frames</em>
        </h2>
        <p className="mt-6 font-display text-lg italic leading-relaxed text-ink/60">Moments we hold close — gathered here for you, one frame at a time.</p>
      </div>

      <ul className="mx-auto mt-16 grid w-full max-w-xl grid-cols-1 gap-12 lg:mt-24 lg:max-w-6xl lg:grid-cols-12 lg:gap-x-10 lg:gap-y-24">
        {photos.map((photo, i) => {
          const l = LAYOUT[i % LAYOUT.length]
          return (
            <li key={i} className={`gallery-item ${l.grid}`}>
              <div className="gallery-drift" data-speed={l.speed}>
                <button type="button" onClick={() => setOpen(i)} className="group block w-full text-left" aria-label={`Open photograph ${i + 1} of ${photos.length}`}>
                  <div className="overflow-hidden transition-transform duration-[1200ms] ease-[var(--ease-silk)] group-hover:-translate-y-1.5">
                    <div className="transition-transform duration-[1600ms] ease-[var(--ease-silk)] group-hover:scale-[1.03]">
                      <PhotoFrame photo={photo} shape={l.shape} aspect={l.aspect} label={`Moment ${NUMERALS[i] ?? i + 1}`} sizes="(min-width: 1024px) 45vw, 90vw" />
                    </div>
                  </div>
                  <span className="mt-3 flex items-center gap-3 font-sans text-[0.62rem] uppercase tracking-[0.3em] text-gold-deep">
                    <span className="font-display text-base normal-case italic tracking-normal">{NUMERALS[i] ?? i + 1}</span>
                    <span className="h-px w-8 bg-gold/50 transition-[width] duration-700 group-hover:w-14" />
                  </span>
                </button>
              </div>
            </li>
          )
        })}
      </ul>
      {open !== null && <Lightbox index={open} onClose={() => setOpen(null)} onIndex={setOpen} />}
    </section>
  )
}

function Lightbox({ index, onClose, onIndex }: { index: number; onClose: () => void; onIndex: (i: number) => void }) {
  const photos = wedding.photos.gallery
  const ref = useRef<HTMLDivElement>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)
  const { stop, start } = useLenis()
  const returnFocus = useRef<Element | null>(null)

  const next = useCallback(() => onIndex((index + 1) % photos.length), [index, onIndex, photos.length])
  const prev = useCallback(() => onIndex((index - 1 + photos.length) % photos.length), [index, onIndex, photos.length])

  useEffect(() => {
    returnFocus.current = document.activeElement
    stop()
    closeBtn.current?.focus()
    gsap.fromTo(ref.current, { opacity: 0 }, { opacity: 1, duration: 0.6, ease: 'power2.out' })
    return () => {
      start()
      ;(returnFocus.current as HTMLElement | null)?.focus?.({ preventScroll: true })
    }
  }, [start, stop])

  useEffect(() => {
    gsap.fromTo('.lightbox-figure', { opacity: 0, scale: 0.97 }, { opacity: 1, scale: 1, duration: 0.8, ease: EASE.silk })
  }, [index])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'Tab' && ref.current) {
        const f = ref.current.querySelectorAll<HTMLElement>('button')
        const first = f[0]
        const last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [next, prev, onClose])

  const photo = photos[index]
  const btn =
    'flex h-12 w-12 items-center justify-center rounded-full border border-champagne/40 text-champagne transition-colors duration-500 hover:border-champagne hover:bg-champagne/10'

  return (
    <div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label={`Photograph ${index + 1} of ${photos.length}`}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-midnight/92 p-4 backdrop-blur-md sm:p-10"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <button ref={closeBtn} type="button" onClick={onClose} className={`${btn} absolute right-4 top-4 sm:right-8 sm:top-8`} aria-label="Close gallery">
        <X size={18} strokeWidth={1.4} />
      </button>
      <button type="button" onClick={prev} className={`${btn} absolute left-3 top-1/2 -translate-y-1/2 sm:left-8`} aria-label="Previous photograph">
        <ChevronLeft size={20} strokeWidth={1.4} />
      </button>
      <figure className="lightbox-figure w-full max-w-[min(88vw,980px)]">
        {photo.src ? (
          <img
            src={photo.src}
            alt={photo.alt}
            decoding="async"
            className="mx-auto block max-h-[78svh] w-auto max-w-full rounded-[6px] object-contain shadow-[0_40px_120px_-30px_rgba(0,0,0,0.8)]"
          />
        ) : (
          <PhotoFrame photo={photo} shape="rect" aspect="3 / 2" label={`Moment ${NUMERALS[index] ?? index + 1}`} sizes="90vw" priority />
        )}
        <figcaption className="mt-4 text-center font-display text-lg italic text-champagne/80">
          {NUMERALS[index] ?? index + 1} <span className="mx-2 text-champagne/40">/</span> {photos.length}
        </figcaption>
      </figure>
      <button type="button" onClick={next} className={`${btn} absolute right-3 top-1/2 -translate-y-1/2 sm:right-8`} aria-label="Next photograph">
        <ChevronRight size={20} strokeWidth={1.4} />
      </button>
    </div>
  )
}
