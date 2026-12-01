import { useRef } from 'react'
import { VENUE, wedding } from '../../config/wedding'
import { useGsap } from '../../hooks/useGsap'
import { gsap } from '../../lib/gsap'
import { EASE, desktopParallax, promote, revealLines } from '../../lib/motion'
import { Particles } from '../common/Particles'
import { Divider } from '../illustrations/Architecture'
import { Lotus } from '../illustrations/Botanicals'
import { ENTRANCE, EntranceArch, EntranceCorridor } from '../illustrations/Scenes'

/**
 * SECTION 05 — The Wedding Celebration.
 * A grand floral entrance that slowly draws the camera in as the guest scrolls
 * past (never pinned — the page always moves with the finger or wheel), then
 * the celebration title glowing in the light beyond.
 */
export function WeddingSection() {
  const root = useRef<HTMLElement>(null)
  const title = useRef<HTMLHeadingElement>(null)

  useGsap(root, ({ reduced }) => {
    if (reduced) return
    const origin = () => {
      const stage = root.current!.querySelector<HTMLElement>('.ws-stage')!
      const w = stage.clientWidth
      const h = stage.clientHeight
      const s = Math.min(w / 800, h / 1000)
      const [ox, oy] = ENTRANCE.openingCenter
      return `${w / 2 + (ox - 400) * s}px ${h / 2 + (oy - 500) * s}px`
    }
    desktopParallax(() => {
      promote('.ws-arch, .ws-corridor')
      const scrub = { trigger: '.ws-stage', start: 'top 70%', end: 'bottom top', scrub: true, invalidateOnRefresh: true }
      gsap.fromTo('.ws-arch', { scale: 1, transformOrigin: origin }, { scale: 1.22, ease: 'none', scrollTrigger: scrub })
      gsap.fromTo('.ws-corridor', { scale: 1 }, { scale: 1.12, ease: 'none', scrollTrigger: scrub })
    })
    gsap.from('.ws-intro > *', { y: 24, opacity: 0, duration: 1.3, stagger: 0.12, ease: EASE.silk, scrollTrigger: { trigger: '.ws-stage', start: 'top 75%', once: true } })
    revealLines(title.current, { stagger: 0.15 })
    gsap.from('.ws-fade', { y: 26, opacity: 0, duration: 1.3, stagger: 0.12, ease: EASE.silk, scrollTrigger: { trigger: '.ws-text', start: 'top 80%', once: true } })
    gsap.from('.ws-line', { scaleX: 0, duration: 1.4, ease: EASE.cinematic, scrollTrigger: { trigger: '.ws-text', start: 'top 75%', once: true } })
  })

  return (
    <section ref={root} id="celebration" data-theme="light" aria-labelledby="celebration-title" className="relative overflow-hidden bg-[#f3e8d4]">
      {/* the entrance */}
      <div className="ws-stage relative h-[92svh] min-h-[560px] overflow-hidden">
        <div className="ws-corridor absolute inset-0 bg-[radial-gradient(60%_55%_at_50%_62%,#fff4d6_0%,#f7e6c2_50%,#ecd5a8_100%)]">
          <EntranceCorridor />
        </div>
        <div className="ws-arch absolute inset-0">
          <EntranceArch />
        </div>
        <div className="ws-intro pointer-events-none absolute inset-x-0 top-[7svh] z-10 text-center">
          <p className="eyebrow text-gold-deep">Chapter Four</p>
          <p className="mt-2 font-display text-[clamp(1.2rem,2.4vw,1.6rem)] italic text-navy/80">Step inside the celebration</p>
        </div>
      </div>

      {/* the light beyond the arch */}
      <div className="ws-text relative bg-[linear-gradient(180deg,#eadbbf_0%,#f6e6c4_22%,#fbefd2_60%,#fbf2d8_100%)] px-6 pb-20 pt-16 text-center sm:pb-36 sm:pt-20">
        <Particles variant="petals" density={1} />
        <div className="pointer-events-none absolute left-1/2 top-0 h-full w-[min(120vw,1100px)] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(255,244,214,0.9),transparent)]" aria-hidden="true" />
        <div className="relative mx-auto max-w-3xl">
          <Lotus className="ws-fade mx-auto mb-6 w-16" />
          <h2 id="celebration-title" ref={title} className="font-display text-[clamp(2.7rem,7.5vw,6rem)] font-light leading-[1] text-navy">
            The Wedding <em className="text-gold-foil font-normal">Celebration</em>
          </h2>
          <div className="ws-fade my-8 flex items-center justify-center gap-4">
            <span className="ws-line h-px w-10 origin-right bg-gold sm:w-20" />
            <time dateTime={wedding.weddingDate.iso} className="font-display text-[clamp(1.1rem,2.6vw,1.7rem)] font-medium uppercase tracking-[0.28em] text-navy">
              {wedding.weddingDate.display}
            </time>
            <span className="ws-line h-px w-10 origin-left bg-gold sm:w-20" />
          </div>
          <p className="ws-fade eyebrow text-gold-deep">{VENUE.venue}</p>
          <p className="ws-fade mx-auto mt-2 max-w-md font-sans text-sm leading-relaxed text-ink/60">{VENUE.address}</p>
          <p className="ws-fade mx-auto mt-7 max-w-md font-display text-[clamp(1.15rem,2.2vw,1.45rem)] italic text-ink/70">Celebrating Love, Togetherness &amp; Forever</p>
          <Divider className="ws-fade mx-auto mt-8 w-44" />
        </div>
      </div>
    </section>
  )
}
