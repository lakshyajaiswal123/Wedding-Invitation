import { useRef } from 'react'
import { wedding } from '../../config/wedding'
import { useGsap } from '../../hooks/useGsap'
import { gsap } from '../../lib/gsap'
import { EASE, desktopParallax, inkWrite, maskReveal, promote, revealLines } from '../../lib/motion'
import { Particles } from '../common/Particles'
import { PhotoFrame } from '../common/PhotoFrame'
import { ScriptName } from '../common/ScriptName'
import { Divider } from '../illustrations/Architecture'
import { FloralCorner, JasmineString } from '../illustrations/Botanicals'

/** SECTION 03 — the emotional centre: names in calligraphy and the couple's portraits. */
export function CoupleSection() {
  const root = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const { couple, photos } = wedding

  useGsap(root, ({ reduced, root: el }) => {
    if (reduced) return
    revealLines(titleRef.current, { stagger: 0.18 })
    gsap.from('.couple-sub', { y: 24, opacity: 0, duration: 1.4, ease: EASE.silk, scrollTrigger: { trigger: '.couple-sub', start: 'top 85%', once: true } })
    gsap.set('.couple-name .script-text', { fillOpacity: 0, strokeOpacity: 0 })
    const names = gsap.timeline({ scrollTrigger: { trigger: '.couple-names', start: 'top 80%', once: true } })
    names
      .add(inkWrite('.couple-name-1 .script-text', 2.2))
      .from('.couple-amp', { opacity: 0, scale: 0.7, duration: 1.2, ease: EASE.silk }, 0.9)
      .add(inkWrite('.couple-name-2 .script-text', 2.2), 1.1)
    el.querySelectorAll('.photo-frame').forEach((f) => maskReveal(f))

    desktopParallax(() => {
      promote('.couple-photo-main, .couple-photo-a, .couple-photo-b, .couple-text')
      const scrub = { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true }
      gsap.fromTo('.couple-photo-main', { yPercent: 6 }, { yPercent: -6, ease: 'none', scrollTrigger: scrub })
      gsap.fromTo('.couple-photo-a', { yPercent: 22 }, { yPercent: -16, ease: 'none', scrollTrigger: scrub })
      gsap.fromTo('.couple-photo-b', { yPercent: 30 }, { yPercent: -24, ease: 'none', scrollTrigger: scrub })
      gsap.fromTo('.couple-text', { yPercent: 8 }, { yPercent: -8, ease: 'none', scrollTrigger: scrub })
    })
  })

  return (
    <section
      ref={root}
      id="couple"
      data-theme="light"
      aria-labelledby="couple-title"
      className="relative overflow-hidden bg-[linear-gradient(180deg,#f9f5ed_0%,#f3e7d0_45%,#efe1c6_75%,#f9f5ed_100%)] px-5 py-28 sm:py-36 lg:py-44"
    >
      {/* champagne light */}
      <div className="glow-pulse pointer-events-none absolute left-1/2 top-1/3 h-[70vh] w-[90vw] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,236,190,0.75),transparent)]" aria-hidden="true" />
      <Particles variant="petals" density={1.2} />
      <svg viewBox="0 0 1200 260" preserveAspectRatio="xMidYMin slice" className="pointer-events-none absolute inset-x-0 top-0 h-48 w-full opacity-80 sm:h-64" aria-hidden="true">
        {[90, 170, 240, 960, 1030, 1110].map((x, i) => (
          <JasmineString key={x} x={x} y={0} length={110 + ((i * 47) % 90)} s={1.3} delay={i * 0.6} />
        ))}
      </svg>

      <div className="relative mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        <div className="couple-text relative z-10 text-center lg:text-left">
          <p className="eyebrow mb-6 text-gold-deep">Chapter Two · The Couple</p>
          <h2 id="couple-title" ref={titleRef} className="font-display text-[clamp(2.8rem,7vw,5.6rem)] font-light leading-[0.98] text-navy">
            Two Hearts
            <br />
            <em className="font-normal text-gold-deep">One Beautiful Journey</em>
          </h2>
          <Divider className="couple-sub mx-auto my-8 w-48 lg:mx-0" />
          <div className="couple-names flex flex-col items-center lg:items-start" role="group" aria-label={`${couple.bride.firstName} and ${couple.groom.firstName}`}>
            <span className="couple-name couple-name-1">
              <ScriptName text={couple.bride.firstName} decorative className="h-[clamp(80px,12vw,140px)] w-auto" />
            </span>
            <span className="couple-amp -my-2 font-serif text-4xl italic text-gold lg:ml-[22%]" aria-hidden="true">
              &amp;
            </span>
            <span className="couple-name couple-name-2 lg:ml-[14%]">
              <ScriptName text={couple.groom.firstName} decorative className="h-[clamp(80px,12vw,140px)] w-auto" />
            </span>
          </div>
          <p className="couple-sub mx-auto mt-8 max-w-md font-display text-[clamp(1.1rem,1.8vw,1.3rem)] italic leading-relaxed text-ink/65 lg:mx-0">
            Two souls, two families and one shared tomorrow — joined with love, laughter and the blessings of everyone dear to us.
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-[520px]">
          <div className="pointer-events-none absolute -left-14 -top-12 z-20 w-40 sm:w-52" aria-hidden="true">
            <div className="sway origin-top-left">
              <FloralCorner className="w-full" variant="blush" />
            </div>
          </div>
          <div className="couple-photo-main relative z-10 mx-auto w-[78%] p-2.5">
            <div className="absolute inset-0 rounded-t-[999px] rounded-b-[10px] border border-gold/50" aria-hidden="true" />
            <PhotoFrame photo={photos.coupleMain} shape="arch" aspect="4 / 5.4" label="Srishti & Rishabh" priority />
          </div>
          <div className="couple-photo-a absolute -left-2 bottom-[-8%] z-20 w-[38%] rounded-[999px] bg-floral p-1.5 shadow-[0_24px_60px_-30px_rgba(17,27,54,0.5)] sm:-left-6">
            <PhotoFrame photo={photos.bride} shape="oval" aspect="3 / 4" label="Srishti" />
          </div>
          <div className="couple-photo-b absolute -right-2 top-[12%] z-20 w-[34%] rounded-[999px] bg-floral p-1.5 shadow-[0_24px_60px_-30px_rgba(17,27,54,0.5)] sm:-right-6">
            <PhotoFrame photo={photos.groom} shape="oval" aspect="3 / 4" label="Rishabh" />
          </div>
          <div className="pointer-events-none absolute -bottom-14 -right-10 z-20 w-36 sm:w-44" aria-hidden="true">
            <div style={{ transform: 'scale(-1,-1)' }}>
              <FloralCorner className="w-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
