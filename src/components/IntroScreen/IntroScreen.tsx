import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { wedding } from '../../config/wedding'
import { gsap, prefersReducedMotion } from '../../lib/gsap'
import { EASE, drawPaths, inkWrite } from '../../lib/motion'
import { music } from '../../audio/musicController'
import { Particles } from '../common/Particles'
import { ScriptName } from '../common/ScriptName'
import { BellCluster, CornerFlourish, Divider, FrameCrest, GaneshMark, TempleArch } from '../illustrations/Architecture'
import { FloralCorner } from '../illustrations/Botanicals'

interface Props {
  /** True once the rest of the page has mounted — the intro starts then, so it never stutters. */
  canStart: boolean
  /** Called the moment the doors begin to part (hero starts revealing underneath). */
  onOpen: () => void
  /** Called when the cover has fully left the screen. */
  onDone: () => void
}

/**
 * SECTION 01 — the invitation cover.
 * An ivory card that composes itself (frame → bells → Ganesha → calligraphy),
 * then parts like temple doors when the guest opens the invitation.
 */
export function IntroScreen({ canStart, onOpen, onDone }: Props) {
  const root = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const [ready, setReady] = useState(false)
  const opening = useRef(false)
  const { bride, groom } = wedding.couple

  const [fontsReady, setFontsReady] = useState(false)

  // Hide everything on the very first paint (only the ivory doors show).
  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    const ctx = gsap.context(() => {
      gsap.set('.intro-content, .intro-frame, .intro-florals, .intro-bells', { autoAlpha: 0 })
    }, el)
    let cancelled = false
    // Fonts are self-hosted, so this is quick; never wait longer than 1.2s.
    Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1200))]).then(() => !cancelled && setFontsReady(true))
    return () => {
      cancelled = true
      ctx.revert()
    }
  }, [])

  // Entrance sequence — about 2.5s to the button. Starts once fonts are in and
  // the rest of the page has mounted (or after 2.5s at most on very slow phones).
  const [timedOut, setTimedOut] = useState(false)
  useEffect(() => {
    const id = window.setTimeout(() => setTimedOut(true), 2500)
    return () => window.clearTimeout(id)
  }, [])
  const go = fontsReady && (canStart || timedOut)
  const started = useRef(false)
  useEffect(() => {
    const el = root.current
    if (!go || !el || started.current) return
    started.current = true
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) {
        gsap.set('.intro-content, .intro-frame, .intro-florals, .intro-bells', { autoAlpha: 1 })
        setReady(true)
        return
      }
      const tl = gsap.timeline({ defaults: { ease: EASE.silk }, onComplete: () => setReady(true) })
      tl.set('.intro-content, .intro-frame, .intro-florals, .intro-bells', { autoAlpha: 1 })
        .from('.intro-glow', { opacity: 0, duration: 1.6, ease: 'power1.out' }, 0)
        .fromTo('.intro-arch', { opacity: 0, scale: 1.1 }, { opacity: 1, scale: 1, duration: 4.5, ease: 'power2.out' }, 0)
        .from('.intro-line-h', { scaleX: 0, duration: 1.3, ease: EASE.cinematic, stagger: 0.06 }, 0)
        .from('.intro-line-v', { scaleY: 0, duration: 1.3, ease: EASE.cinematic, stagger: 0.06 }, 0)
        .add(drawPaths('.intro-frame path[pathLength]', { duration: 1.4 }), 0.2)
        .from('.intro-floral', { opacity: 0, scale: 0.88, duration: 1.6, stagger: 0.08 }, 0.2)
        .from('.intro-bells > *', { yPercent: -40, opacity: 0, duration: 1.4, stagger: 0.1 }, 0.3)
        .fromTo('.intro-inner', { scale: 1.04 }, { scale: 1, duration: 4, ease: 'power2.out' }, 0.2)
        .from('.intro-ganesh', { opacity: 0, scale: 0.88, duration: 1.2 }, 0.3)
        .add(drawPaths('.intro-ganesh path[pathLength]:not(.ganesh-halo)', { duration: 1.4, stagger: 0.02 }), 0.3)
        .from('.intro-halo-glow', { opacity: 0, scale: 0.6, duration: 1.6 }, 0.5)
        .from('.intro-fade-1', { y: 16, opacity: 0, duration: 0.9, stagger: 0.1 }, 0.6)
        .add(drawPaths('.intro-divider-1 path', { duration: 1.1 }), 0.7)
        .add(inkWrite('.intro-name-1 .script-text', 1.6), 0.9)
        .from('.intro-with', { opacity: 0, y: 8, duration: 0.8 }, 1.4)
        .add(inkWrite('.intro-name-2 .script-text', 1.6), 1.4)
        .add(drawPaths('.intro-divider-2 path', { duration: 1.1 }), 1.9)
        .from('.intro-date', { y: 12, opacity: 0, letterSpacing: '0.55em', duration: 1.1 }, 1.9)
        .from('.intro-cta', { y: 16, opacity: 0, duration: 0.9 }, 2.0)
    }, el)
    return () => ctx.revert()
  }, [go])

  useEffect(() => {
    if (ready) button.current?.focus({ preventScroll: true })
  }, [ready])

  const open = () => {
    if (opening.current) return
    opening.current = true
    // Music starts only now — inside the guest's own click.
    if (!music.prefersMuted) music.play(false)

    const el = root.current!
    if (prefersReducedMotion()) {
      onOpen()
      gsap.to(el, { opacity: 0, duration: 0.4, onComplete: onDone })
      return
    }
    gsap.context(() => {
      const tl = gsap.timeline({ onComplete: onDone })
      tl.to('.intro-cta', { scale: 0.96, opacity: 0, duration: 0.4, ease: 'power2.in' }, 0)
        .to('.intro-inner > *', { y: -20, opacity: 0, duration: 0.6, stagger: 0.025, ease: 'power2.in' }, 0)
        .to('.intro-frame, .intro-bells, .intro-arch, .intro-particles', { opacity: 0, duration: 0.6, ease: 'power1.in' }, 0.15)
        .to('.intro-floral', { opacity: 0, scale: 1.06, duration: 0.7, ease: 'power1.in' }, 0.15)
        .fromTo('.intro-seam', { scaleY: 0, opacity: 1 }, { scaleY: 1, duration: 0.55, ease: EASE.cinematic }, 0.35)
        .add(() => onOpen(), 0.7)
        .to('.intro-door-l', { xPercent: -101, duration: 1.45, ease: EASE.cinematic }, 0.7)
        .to('.intro-door-r', { xPercent: 101, duration: 1.45, ease: EASE.cinematic }, 0.7)
        .to('.intro-seam', { opacity: 0, scaleX: 8, duration: 0.9, ease: 'power2.out' }, 0.8)
        .to('.intro-glow', { opacity: 0, duration: 1 }, 0.8)
    }, el)
  }

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[70] overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label={`Wedding invitation of ${bride.firstName} and ${groom.firstName}`}
    >
      {/* Temple doors — the card itself */}
      <div className="absolute inset-0 flex" aria-hidden="true">
        <div className="intro-door-l paper-grain relative h-full w-1/2 bg-ivory" />
        <div className="intro-door-r paper-grain relative h-full w-1/2 bg-ivory" />
      </div>
      <div className="intro-seam pointer-events-none absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 origin-center bg-gradient-to-b from-transparent via-[#f6e3b0] to-transparent opacity-0 shadow-[0_0_40px_10px_rgba(246,227,176,0.6)]" />

      <div className="intro-glow pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_45%,rgba(214,183,121,0.22),transparent_70%)]" />

      <div className="intro-arch pointer-events-none absolute left-1/2 top-1/2 h-[118svh] -translate-x-1/2 -translate-y-1/2 opacity-0" aria-hidden="true">
        <TempleArch className="h-full w-auto opacity-[0.16]" />
      </div>

      <div className="intro-particles absolute inset-0">
        <Particles variant="gold" density={3.5} />
      </div>

      {/* Ornamental frame */}
      <div className="intro-frame pointer-events-none absolute inset-3 sm:inset-5 lg:inset-7" aria-hidden="true">
        <div className="intro-line-h absolute left-14 right-14 top-0 h-px origin-center bg-champagne sm:left-20 sm:right-20" />
        <div className="intro-line-h absolute bottom-0 left-14 right-14 h-px origin-center bg-champagne sm:left-20 sm:right-20" />
        <div className="intro-line-v absolute bottom-14 left-0 top-14 w-px origin-center bg-champagne sm:bottom-20 sm:top-20" />
        <div className="intro-line-v absolute bottom-14 right-0 top-14 w-px origin-center bg-champagne sm:bottom-20 sm:top-20" />
        <div className="intro-line-h absolute left-16 right-16 top-2 h-px origin-center bg-champagne/40 sm:left-24 sm:right-24" />
        <div className="intro-line-h absolute bottom-2 left-16 right-16 h-px origin-center bg-champagne/40 sm:left-24 sm:right-24" />
        <CornerFlourish className="absolute left-0 top-0 w-16 sm:w-24" />
        <CornerFlourish className="absolute right-0 top-0 w-16 sm:w-24" style={{ transform: 'scaleX(-1)' }} />
        <CornerFlourish className="absolute bottom-0 left-0 w-16 sm:w-24" style={{ transform: 'scaleY(-1)' }} />
        <CornerFlourish className="absolute bottom-0 right-0 w-16 sm:w-24" style={{ transform: 'scale(-1,-1)' }} />
        <FrameCrest className="absolute -top-[22px] left-1/2 w-40 -translate-x-1/2 bg-transparent sm:w-56" />
        <FrameCrest className="absolute -bottom-[22px] left-1/2 w-40 -translate-x-1/2 rotate-180 sm:w-56" />
      </div>

      {/* Florals */}
      <div className="intro-florals pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="intro-floral absolute -left-6 -top-6 w-[34vw] max-w-[280px] min-w-[130px]">
          <div className="sway origin-top-left" style={{ ['--sway-duration' as string]: '9s' }}>
            <FloralCorner className="w-full" />
          </div>
        </div>
        <div className="intro-floral absolute -right-6 -top-6 w-[34vw] max-w-[280px] min-w-[130px]">
          <div style={{ transform: 'scaleX(-1)' }}>
            <div className="sway origin-top-left" style={{ ['--sway-duration' as string]: '10s', ['--sway-delay' as string]: '-3s' }}>
              <FloralCorner className="w-full" />
            </div>
          </div>
        </div>
        <div className="intro-floral absolute -bottom-6 -left-6 w-[30vw] max-w-[240px] min-w-[110px]">
          <div style={{ transform: 'scaleY(-1)' }}>
            <FloralCorner className="w-full" variant="blush" />
          </div>
        </div>
        <div className="intro-floral absolute -bottom-6 -right-6 w-[30vw] max-w-[240px] min-w-[110px]">
          <div style={{ transform: 'scale(-1,-1)' }}>
            <FloralCorner className="w-full" variant="blush" />
          </div>
        </div>
      </div>

      {/* Hanging bells */}
      <div className="intro-bells pointer-events-none absolute inset-x-0 top-3 sm:top-5 lg:top-7" aria-hidden="true">
        <BellCluster chains={[90, 150, 115]} className="absolute left-[24%] w-[16vw] max-w-[120px] min-w-[60px] -translate-x-1/2 sm:left-[22%]" />
        <BellCluster chains={[115, 150, 90]} className="absolute right-[24%] w-[16vw] max-w-[120px] min-w-[60px] translate-x-1/2 sm:right-[22%]" />
      </div>

      {/* Content */}
      <div className="intro-content relative z-10 flex h-full items-center justify-center px-8">
        <div className="intro-inner flex max-w-[34rem] flex-col items-center text-center">
          <div className="intro-ganesh relative mb-[1.6svh]">
            <div className="intro-halo-glow absolute left-1/2 top-1/2 h-[180%] w-[180%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(241,220,164,0.55),transparent)]" />
            <GaneshMark className="relative w-[clamp(52px,9svh,88px)]" />
          </div>
          <p className="intro-fade-1 eyebrow text-[0.62rem] tracking-[0.42em] text-gold-deep sm:text-xs">|| Shree Ganeshaya Namah ||</p>
          <Divider className="intro-divider-1 my-[1.4svh] w-36 sm:w-48" />
          <p className="intro-fade-1 font-display text-[clamp(1.05rem,2.4svh,1.45rem)] italic text-ink/75">Together with their families</p>
          <div className="intro-name-1 mt-[0.6svh]">
            <ScriptName text={bride.firstName} className="h-[clamp(64px,12.5svh,140px)] w-auto" />
          </div>
          <span className="intro-with eyebrow -my-[0.4svh] text-gold">with</span>
          <div className="intro-name-2">
            <ScriptName text={groom.firstName} className="h-[clamp(64px,12.5svh,140px)] w-auto" />
          </div>
          <Divider className="intro-divider-2 my-[1.4svh] w-36 sm:w-48" />
          <p className="intro-date font-display text-[clamp(1rem,2.3svh,1.35rem)] font-medium uppercase tracking-[0.32em] text-navy">{wedding.weddingDate.display}</p>

          <div className="intro-cta mt-[3.2svh]">
            <button
              ref={button}
              type="button"
              onClick={open}
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-gold/60 bg-floral/70 px-7 py-3.5 font-sans text-[0.72rem] font-medium uppercase tracking-[0.32em] text-navy shadow-[0_10px_40px_-12px_rgba(185,154,91,0.55)] backdrop-blur-sm transition-[transform,box-shadow,border-color] duration-500 ease-[var(--ease-silk)] hover:-translate-y-0.5 hover:border-gold hover:shadow-[0_18px_50px_-14px_rgba(185,154,91,0.75)] sm:px-9 sm:py-4 sm:text-xs"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#f6e3b0]/60 to-transparent transition-transform duration-1000 ease-[var(--ease-silk)] group-hover:translate-x-full" />
              <span className="relative h-1.5 w-1.5 rotate-45 bg-gold" aria-hidden="true" />
              <span className="relative">Open Invitation</span>
              <span className="relative h-1.5 w-1.5 rotate-45 bg-gold" aria-hidden="true" />
            </button>
            <p className="mt-3 font-sans text-[0.62rem] uppercase tracking-[0.28em] text-ink/40">Best experienced with sound</p>
          </div>
        </div>
      </div>
    </div>
  )
}
