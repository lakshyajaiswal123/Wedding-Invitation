import { useEffect, useState } from 'react'
import { music } from '../../audio/musicController'

/**
 * Floating, always-available music control. Animated bars while playing,
 * a quiet note icon when muted. The choice is remembered between visits.
 */
export function MusicPlayer({ visible }: { visible: boolean }) {
  const [playing, setPlaying] = useState(music.isPlaying)
  useEffect(() => music.subscribe(setPlaying), [])

  return (
    <button
      type="button"
      onClick={() => music.toggle()}
      aria-pressed={playing}
      aria-label={playing ? 'Mute background music' : 'Play background music'}
      title={playing ? 'Mute music' : 'Play music'}
      inert={!visible}
      className={`group fixed bottom-5 right-5 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 bg-floral/75 text-gold-deep shadow-[0_12px_40px_-14px_rgba(17,27,54,0.45)] backdrop-blur-md transition-[opacity,transform,border-color] duration-700 ease-[var(--ease-silk)] hover:border-gold sm:bottom-7 sm:right-7 sm:h-14 sm:w-14 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
      }`}
    >
      <span className="absolute inset-1 rounded-full border border-champagne/30" aria-hidden="true" />
      {playing ? (
        <span className="flex h-4 items-end gap-[3px]" aria-hidden="true">
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className="music-bar block w-[2px] rounded-full bg-gold-deep"
              style={{ animation: `music-bar 1.${2 + i}s ease-in-out ${i * 0.15}s infinite alternate` }}
            />
          ))}
        </span>
      ) : (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 18V5l11-2v13" />
          <circle cx="6" cy="18" r="3" />
          <circle cx="17" cy="16" r="3" />
          <path d="M3 3l18 18" className="opacity-70" />
        </svg>
      )}
    </button>
  )
}
