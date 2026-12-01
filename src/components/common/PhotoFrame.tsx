import { useState } from 'react'
import type { Photo } from '../../config/wedding'
import { Lotus } from '../illustrations/Botanicals'

type Shape = 'arch' | 'rect' | 'oval'

interface Props {
  photo: Photo
  shape?: Shape
  /** CSS aspect-ratio, e.g. '4 / 5'. Reserves space so nothing shifts while loading. */
  aspect?: string
  className?: string
  /** Caption shown on the placeholder. */
  label?: string
  sizes?: string
  priority?: boolean
}

const radius: Record<Shape, string> = {
  arch: 'rounded-t-[999px] rounded-b-[6px]',
  rect: 'rounded-[6px]',
  oval: 'rounded-[999px]',
}

/**
 * Photograph slot. Shows the configured image (lazy-loaded, fades in) or, until
 * one is provided in src/config/wedding.ts, an elegant ivory-and-gold placeholder.
 */
export function PhotoFrame({ photo, shape = 'rect', aspect = '4 / 5', className = '', label, sizes = '(min-width: 1024px) 40vw, 90vw', priority }: Props) {
  const [loaded, setLoaded] = useState(false)
  const r = radius[shape]

  return (
    <div className={`photo-frame relative overflow-hidden ${r} ${className}`} style={{ aspectRatio: aspect }}>
      {photo.src ? (
        <img
          src={photo.src}
          alt={photo.alt}
          sizes={sizes}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setLoaded(true)}
          className={`photo-img absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        />
      ) : (
        <div
          role="img"
          aria-label={`Photograph coming soon: ${photo.alt}`}
          className="photo-img absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[radial-gradient(120%_90%_at_50%_30%,#fffdf8_0%,#f3eadb_55%,#e8ddcc_100%)] text-center"
        >
          <div className={`pointer-events-none absolute inset-2.5 border border-champagne/60 sm:inset-3.5 ${r}`} />
          <div className={`pointer-events-none absolute inset-4 border border-champagne/25 sm:inset-5.5 ${r}`} />
          <Lotus className="w-12 opacity-80 sm:w-16" strokeWidth={1.2} />
          <span className="eyebrow text-[0.55rem] tracking-[0.26em] text-gold sm:text-[0.7rem] sm:tracking-[0.38em]">Photograph</span>
          {label && <span className="max-w-[80%] font-display text-base italic leading-snug text-ink/60 sm:text-lg">{label}</span>}
        </div>
      )}
    </div>
  )
}
