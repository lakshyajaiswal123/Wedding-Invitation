import { useEffect, useRef, useState } from 'react'
import { wedding } from '../../config/wedding'
import { useGsap } from '../../hooks/useGsap'
import { gsap } from '../../lib/gsap'
import { EASE, desktopParallax, promote } from '../../lib/motion'
import { EventCard } from '../common/EventCard'
import { Particles } from '../common/Particles'
import { MANDAP_VIEWBOX, MandapBackdrop, MandapFlowers, MandapForeground, MandapStructure } from '../illustrations/Scenes'

const TALL_QUERY = '(max-aspect-ratio: 4/5)'

function useTall() {
  const [tall, setTall] = useState(() => typeof window !== 'undefined' && window.matchMedia(TALL_QUERY).matches)
  useEffect(() => {
    const mq = window.matchMedia(TALL_QUERY)
    const on = () => setTall(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return tall
}

/**
 * SECTION 07 — The Sacred Beginning.
 * A layered mandap scene. As it scrolls past, each layer moves at its own depth so
 * the camera seems to push slowly toward the sacred fire.
 */
export function CeremonySection() {
  const root = useRef<HTMLElement>(null)
  const tall = useTall()
  const vb = tall ? MANDAP_VIEWBOX.tall : MANDAP_VIEWBOX.wide

  useGsap(
    root,
    ({ reduced }) => {
      if (reduced) return
      // A slow camera push-in that simply follows the scroll — each layer at its
      // own depth. Nothing pins, so the page never stops under the finger.
      desktopParallax(() => {
        promote('.cer-back, .cer-struct, .cer-flowers, .cer-front')
        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: '.cer-pin', start: 'top bottom', end: 'bottom top', scrub: true },
        })
        const origin = { transformOrigin: '50% 64%' }
        tl.fromTo('.cer-back', { scale: 1, ...origin }, { scale: 1.05 }, 0)
          .fromTo('.cer-struct', { scale: 1, ...origin }, { scale: 1.1 }, 0)
          .fromTo('.cer-flowers', { scale: 1, ...origin }, { scale: 1.16 }, 0)
          .fromTo('.cer-front', { scale: 1, ...origin }, { scale: 1.24 }, 0)
      })
      const enter = gsap.timeline({ scrollTrigger: { trigger: '.cer-pin', start: 'top 60%', once: true }, defaults: { ease: EASE.silk } })
      enter
        .from('.cer-t', { y: 36, opacity: 0, duration: 1.3, stagger: 0.12 }, 0)
        .from('.cer-rule', { scaleX: 0, duration: 1.2, ease: EASE.cinematic }, 0.4)
      gsap.from('.cer-card', { y: 60, opacity: 0, duration: 1.5, ease: EASE.silk, scrollTrigger: { trigger: '.cer-card', start: 'top 88%', once: true } })
      gsap.from('.cer-card .event-row', { y: 18, opacity: 0, duration: 1, stagger: 0.12, delay: 0.35, ease: EASE.silk, scrollTrigger: { trigger: '.cer-card', start: 'top 88%', once: true } })
    },
    [tall],
  )

  return (
    <section ref={root} id="wedding" data-theme="light" aria-labelledby="ceremony-title" className="relative bg-[#efdcb6]">
      <div className="cer-pin relative h-[100svh] min-h-[620px] overflow-hidden bg-[linear-gradient(180deg,#fbf3e2_0%,#f6e6c6_55%,#efdcb6_100%)]">
        <div className="cer-scene absolute inset-0">
          <div className="cer-back absolute inset-0 ">
            <MandapBackdrop viewBox={vb} />
          </div>
          <div className="cer-struct absolute inset-0 ">
            <MandapStructure viewBox={vb} />
          </div>
          <div className="cer-flowers absolute inset-0 ">
            <div className="breeze absolute inset-0">
              <MandapFlowers viewBox={vb} />
            </div>
          </div>
          <Particles variant="embers" density={1.2} />
          <div className="cer-front absolute inset-0 ">
            <MandapForeground viewBox={vb} />
          </div>
          <Particles variant="petals" density={0.8} />
        </div>

        <div
          className={`cer-glow pointer-events-none absolute left-1/2 h-[46svh] w-[min(92vw,760px)] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,251,240,0.95),rgba(255,248,232,0.7)_45%,transparent)] ${
            tall ? 'top-[4svh]' : 'top-[30%]'
          }`}
          aria-hidden="true"
        />
        <div className={`absolute inset-x-0 z-10 flex flex-col items-center px-6 text-center ${tall ? 'top-[11svh]' : 'top-[35%]'}`}>
          <p className="cer-t eyebrow mb-4 text-gold-deep">Chapter Seven<span className="hidden sm:inline"> · </span><span className="block sm:inline">The Ceremony</span></p>
          <h2 id="ceremony-title" className="cer-t font-display text-[clamp(2.6rem,6.8vw,5.6rem)] font-light leading-[1] text-navy">
            The Sacred <em className="font-normal text-gold-deep">Beginning</em>
          </h2>
          <div className="cer-t my-5 flex items-center gap-4">
            <span className="cer-rule h-px w-10 origin-right bg-gold sm:w-16" />
            <p className="font-serif text-[clamp(1.05rem,2.2vw,1.45rem)] italic text-gold-deep">Two Families. One Forever.</p>
            <span className="cer-rule h-px w-10 origin-left bg-gold sm:w-16" />
          </div>
          <p className="cer-t max-w-md font-display text-[clamp(1.1rem,2vw,1.35rem)] text-ink/70">Together, We Celebrate a Lifetime of Love.</p>
        </div>
      </div>

      {/* confirmed + pending ceremony details, all from config */}
      <div className="cer-card relative mx-auto max-w-4xl px-5 pb-28 pt-24 sm:pb-36">
        <EventCard event={wedding.events.wedding} theme="ivory" label="The Wedding Ceremony" />
      </div>
    </section>
  )
}
