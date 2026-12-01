import { useEffect, useRef } from 'react'
import { wedding } from '../../config/wedding'
import { useGsap } from '../../hooks/useGsap'
import { gsap, prefersReducedMotion } from '../../lib/gsap'
import { EASE, desktopParallax, drawPaths, inkWrite, promote } from '../../lib/motion'
import { Particles } from '../common/Particles'
import { ScriptName } from '../common/ScriptName'
import { BellCluster, Divider, TempleArch } from '../illustrations/Architecture'
import { FloralCorner } from '../illustrations/Botanicals'

/**
 * HOME — the first view once the doors part: the couple's names framed by a
 * temple arch with hanging bells. Scrolling gently pushes the camera through.
 */
export function Hero({ opened }: { opened: boolean }) {
  const root = useRef<HTMLElement>(null)
  const { bride, groom } = wedding.couple

  // Scroll-driven exit: arch pushes in, content lifts away, florals part.
  useGsap(root, ({ reduced }) => {
    gsap.set('.hero-reveal', { autoAlpha: 0 })
    gsap.set('.hero-name .script-text', { fillOpacity: 0, strokeOpacity: 0 })
    if (reduced) return
    desktopParallax(() => {
    promote('.hs-arch, .hs-content, .hs-fl, .hs-fr')
    const tl = gsap.timeline({
      scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 0.6 },
      defaults: { ease: 'none' },
    })
    tl.to('.hs-arch', { scale: 1.22, yPercent: 6 }, 0)
      .to('.hs-content', { yPercent: -18, opacity: 0 }, 0)
      .to('.hs-fl', { xPercent: -30, yPercent: 10 }, 0)
      .to('.hs-fr', { xPercent: 30, yPercent: 10 }, 0)
      .to('.hs-cue', { opacity: 0 }, 0)
    })
  })

  // Entrance — plays as the doors part.
  useEffect(() => {
    if (!opened || !root.current) return
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) {
        gsap.set('.hero-reveal', { autoAlpha: 1 })
        gsap.set('.hero-name .script-text', { fillOpacity: 1 })
        return
      }
      const tl = gsap.timeline({ defaults: { ease: EASE.silk } })
      tl.set('.hero-reveal', { autoAlpha: 1 })
        .fromTo('.hero-stage', { scale: 1.14 }, { scale: 1, duration: 3.2, ease: EASE.reveal }, 0)
        .add(drawPaths('.hero-arch path[pathLength]', { duration: 3, stagger: 0.02 }), 0)
        .from('.hero-bells > *', { yPercent: -30, opacity: 0, duration: 2, stagger: 0.2 }, 0.4)
        .fromTo('.hero-floral-l, .hero-floral-r', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 2.2 }, 0.3)
        .from('.hero-eyebrow', { y: 16, opacity: 0, duration: 1.2 }, 0.9)
        .add(inkWrite('.hero-name-1 .script-text', 2.2), 1.1)
        .from('.hero-amp', { opacity: 0, scale: 0.8, duration: 1.2 }, 1.9)
        .add(inkWrite('.hero-name-2 .script-text', 2.2), 2.1)
        .add(drawPaths('.hero-divider path', { duration: 1.6 }), 3)
        .from('.hero-date', { y: 14, opacity: 0, duration: 1.4 }, 3.2)
        .from('.hero-cue', { opacity: 0, duration: 1.2 }, 3.8)
    }, root)
    return () => ctx.revert()
  }, [opened])

  return (
    <section
      ref={root}
      id="home"
      data-theme="light"
      aria-label="Welcome"
      className="paper-grain relative h-[100svh] min-h-[620px] overflow-hidden bg-[radial-gradient(80%_70%_at_50%_40%,#fffdf8_0%,#f9f5ed_45%,#efe5d3_100%)]"
    >
      <div className="hero-stage absolute inset-0">
        <div className="hs-arch absolute inset-0 origin-bottom">
        <div className="hero-reveal hero-arch absolute bottom-[-2svh] left-1/2 h-[88svh] -translate-x-1/2 sm:h-[94svh]">
          <TempleArch className="h-full w-auto opacity-80" />
          <div className="hero-bells absolute inset-x-0 top-[18.6%]">
            <BellCluster chains={[60, 100]} className="absolute left-[19%] w-[9%] -translate-x-1/2" />
            <BellCluster chains={[100, 60]} className="absolute right-[19%] w-[9%] translate-x-1/2" />
          </div>
        </div>
        </div>
        <Particles variant="gold" density={2.5} />
        <div className="hs-fl pointer-events-none absolute -bottom-10 -left-10 w-[46vw] max-w-[380px]" aria-hidden="true">
        <div className="hero-reveal hero-floral-l">
          <div style={{ transform: 'scaleY(-1)' }}>
            <div className="sway origin-top-left" style={{ ['--sway-duration' as string]: '11s' }}>
              <FloralCorner className="w-full" />
            </div>
          </div>
        </div>
        </div>
        <div className="hs-fr pointer-events-none absolute -bottom-10 -right-10 w-[46vw] max-w-[380px]" aria-hidden="true">
        <div className="hero-reveal hero-floral-r">
          <div style={{ transform: 'scale(-1,-1)' }}>
            <div className="sway origin-top-left" style={{ ['--sway-duration' as string]: '12s', ['--sway-delay' as string]: '-4s' }}>
              <FloralCorner className="w-full" />
            </div>
          </div>
        </div>
        </div>
      </div>

      <div className="hs-content relative z-10 h-full">
      <div className="hero-reveal hero-content flex h-full flex-col items-center justify-center px-6 pt-[20svh] text-center sm:pt-[14svh]">
        <p className="hero-eyebrow eyebrow mb-[1.5svh] max-w-[13rem] leading-loose text-gold-deep sm:max-w-none">The Wedding Celebration of</p>
        <h1 className="flex flex-col items-center">
          <span className="sr-only">
            {bride.fullName} and {groom.fullName}
          </span>
          <span className="hero-name hero-name-1">
            <ScriptName text={bride.firstName} decorative className="h-[clamp(70px,13svh,150px)] w-auto" />
          </span>
          <span className="hero-amp -my-[1svh] font-serif text-[clamp(1.6rem,4svh,2.6rem)] italic text-gold" aria-hidden="true">
            &amp;
          </span>
          <span className="hero-name hero-name-2">
            <ScriptName text={groom.firstName} decorative className="h-[clamp(70px,13svh,150px)] w-auto" />
          </span>
        </h1>
        <Divider className="hero-divider my-[2svh] w-40 sm:w-56" />
        <p className="hero-date flex flex-col items-center gap-1.5 text-navy">
          <span className="eyebrow text-[0.62rem] text-gold-deep">{wedding.weddingDate.parts.weekday}</span>
          <span className="font-display text-[clamp(1.05rem,2.5svh,1.45rem)] font-medium uppercase tracking-[0.3em]">{wedding.weddingDate.display}</span>
        </p>
      </div>
      </div>

      <div className="hs-cue absolute bottom-6 left-1/2 z-10 -translate-x-1/2 sm:bottom-8" aria-hidden="true">
      <div className="hero-reveal hero-cue flex flex-col items-center gap-3">
        <span className="eyebrow text-[0.6rem] text-gold-deep">Scroll</span>
        <span className="relative h-12 w-px overflow-hidden bg-gold/20">
          <span className="absolute inset-x-0 top-0 h-1/2 bg-gold" style={{ animation: 'scroll-cue 2.4s var(--ease-silk) infinite' }} />
        </span>
      </div>
      </div>
    </section>
  )
}
