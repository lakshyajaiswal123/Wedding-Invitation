import { useRef } from 'react'
import { wedding } from '../../config/wedding'
import { useGsap } from '../../hooks/useGsap'
import { gsap, SplitText } from '../../lib/gsap'
import { EASE, desktopParallax, fadeUp, promote } from '../../lib/motion'
import { EventCard } from '../common/EventCard'
import { Particles } from '../common/Particles'
import { Chandelier, Divider, TempleArch } from '../illustrations/Architecture'
import { FloralCorner } from '../illustrations/Botanicals'

/**
 * SECTION 08 — Reception.
 * The warm ivory of the ceremony dissolves into a midnight-blue ballroom:
 * chandeliers, stars and soft gold reflections.
 */
export function ReceptionSection() {
  const root = useRef<HTMLElement>(null)
  const title = useRef<HTMLHeadingElement>(null)

  useGsap(root, ({ reduced }) => {
    if (reduced) return
    gsap.from('.rc-chandelier', {
      yPercent: -35,
      opacity: 0,
      duration: 2.4,
      stagger: 0.2,
      ease: EASE.silk,
      scrollTrigger: { trigger: root.current, start: 'top 45%', once: true },
    })
    SplitText.create(title.current, {
      type: 'chars',
      // each letter carries its own gold foil, since a transformed letter can't inherit the parent's text clip
      charsClass: 'text-gold-foil-light',
      autoSplit: true,
      onSplit(self) {
        return gsap.from(self.chars, {
          opacity: 0,
          yPercent: 60,
          rotateX: -50,
          duration: 1.6,
          stagger: 0.06,
          ease: EASE.reveal,
          scrollTrigger: { trigger: title.current, start: 'top 80%', once: true },
        })
      },
    })
    fadeUp('.rc-fade', '.rc-fade', { stagger: 0.15 }, 'top 85%')
    gsap.from('.rc-card', { y: 50, opacity: 0, duration: 1.6, ease: EASE.silk, scrollTrigger: { trigger: '.rc-card', start: 'top 88%', once: true } })
    desktopParallax(() => {
      promote('.rc-arches')
      gsap.to('.rc-arches', { yPercent: -10, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } })
    })
  })

  return (
    <section ref={root} id="reception" data-theme="dark" aria-labelledby="reception-title" style={{
        background:
          'linear-gradient(180deg,#efdcb6 0%,#e2c595 14%,#b58f6e 30%,#5d4b62 50%,#232a4c 70%,rgba(17,27,54,0) 100%) top / 100% 85svh no-repeat, radial-gradient(80% 60% at 50% 0%,#1a2a55 0%,#111b36 45%,#080f24 100%)',
      }}
      className="relative overflow-hidden bg-midnight px-5 pb-36 pt-[46svh] text-ivory sm:pb-44">
      <Particles variant="stars" density={5} />

      <div className="rc-arches pointer-events-none absolute inset-x-0 top-[14%] flex justify-between opacity-[0.14]" aria-hidden="true">
        <TempleArch className="h-[80svh] w-auto -translate-x-1/3" />
        <TempleArch className="h-[80svh] w-auto translate-x-1/3" />
      </div>

      {/* chandeliers */}
      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-center gap-[6vw]" aria-hidden="true">
        <div className="rc-chandelier hidden w-[14vw] max-w-[200px] sm:block">
          <div className="sway origin-top" style={{ ['--sway-duration' as string]: '9s', ['--sway-delay' as string]: '-2s' }}>
            <Chandelier className="w-full" style={{ marginTop: '-6%' }} />
          </div>
        </div>
        <div className="rc-chandelier w-[56vw] max-w-[320px] sm:w-[24vw]">
          <div className="sway origin-top" style={{ ['--sway-duration' as string]: '11s' }}>
            <Chandelier className="w-full" />
          </div>
        </div>
        <div className="rc-chandelier hidden w-[14vw] max-w-[200px] sm:block">
          <div className="sway origin-top" style={{ ['--sway-duration' as string]: '10s', ['--sway-delay' as string]: '-5s' }}>
            <Chandelier className="w-full" style={{ marginTop: '-6%' }} />
          </div>
        </div>
      </div>

      {/* golden reflections on the floor */}
      <div className="glow-pulse pointer-events-none absolute -bottom-[20vh] left-1/2 h-[50vh] w-[120vw] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(214,183,121,0.28),transparent)]" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-midnight" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-8 -left-12 w-[40vw] max-w-[300px] opacity-90" aria-hidden="true">
        <div style={{ transform: 'scaleY(-1)' }}>
          <FloralCorner className="w-full" variant="night" />
        </div>
      </div>
      <div className="pointer-events-none absolute -bottom-8 -right-12 w-[40vw] max-w-[300px] opacity-90" aria-hidden="true">
        <div style={{ transform: 'scale(-1,-1)' }}>
          <FloralCorner className="w-full" variant="night" />
        </div>
      </div>

      <div className="relative mx-auto max-w-4xl text-center" style={{ perspective: '800px' }}>
        <p className="rc-fade eyebrow mb-5 text-champagne/80">Chapter Eight</p>
        <h2 id="reception-title" ref={title} className="text-gold-foil-light font-display text-[clamp(3.6rem,12vw,9rem)] font-light leading-[0.95] tracking-[0.04em]">
          Reception
        </h2>
        <p className="rc-fade mt-5 font-display text-[clamp(1.2rem,2.4vw,1.6rem)] italic text-champagne/90">An Evening of Elegance &amp; Love</p>
        <Divider className="rc-fade mx-auto mt-8 w-48" light />

        <div className="rc-card mt-14">
          <EventCard event={wedding.events.reception} theme="night" label="Reception" />
        </div>
      </div>

    </section>
  )
}
