import { useRef } from 'react'
import { wedding } from '../../config/wedding'
import { useGsap } from '../../hooks/useGsap'
import { gsap } from '../../lib/gsap'
import { EASE, desktopParallax, drawPaths, promote } from '../../lib/motion'
import { EventCard } from '../common/EventCard'
import { Particles } from '../common/Particles'
import { Toran } from '../illustrations/Botanicals'
import { HaldiBowl } from '../illustrations/Festive'
import { FabricDrape, Mandala, MarigoldCorner, Paisley } from '../illustrations/Scenes'

/**
 * SECTION 06 — Haldi.
 * A sunlit morning: turmeric yellow, marigold torans, soft rays of light and a
 * brass urli of haldi. Details come from wedding.events.haldi.
 */
export function HaldiSection() {
  const root = useRef<HTMLElement>(null)

  useGsap(root, ({ reduced }) => {
    if (reduced) return
    const enter = { trigger: root.current, start: 'top 75%', once: true }
    gsap.from('.hd-toran', { yPercent: -35, opacity: 0, duration: 1.8, ease: EASE.silk, scrollTrigger: enter })
    gsap.from('.hd-drape-l', { xPercent: -25, opacity: 0, duration: 2, ease: EASE.silk, scrollTrigger: enter })
    gsap.from('.hd-drape-r', { xPercent: 25, opacity: 0, duration: 2, ease: EASE.silk, scrollTrigger: enter })
    drawPaths('.hd-mandala path, .hd-mandala circle[pathLength]', { duration: 2.6, stagger: 0.004, scrollTrigger: { trigger: '.hd-mandala', start: 'top 85%', once: true } })
    const head = gsap.timeline({ scrollTrigger: { trigger: '.hd-head', start: 'top 82%', once: true }, defaults: { ease: EASE.silk } })
    head
      .from('.hd-bowl', { y: 30, opacity: 0, scale: 0.92, duration: 1.4 })
      .from('.hd-eyebrow', { y: 16, opacity: 0, duration: 1 }, 0.2)
      .from('.hd-title', { y: 40, opacity: 0, letterSpacing: '0.08em', duration: 1.6, ease: EASE.reveal }, 0.3)
      .from('.hd-sub', { y: 18, opacity: 0, duration: 1.1, stagger: 0.12 }, 0.7)
    gsap.from('.hd-card', { y: 60, opacity: 0, duration: 1.5, ease: EASE.silk, scrollTrigger: { trigger: '.hd-card', start: 'top 88%', once: true } })
    gsap.from('.hd-card .event-row', { y: 18, opacity: 0, duration: 1, stagger: 0.12, delay: 0.35, ease: EASE.silk, scrollTrigger: { trigger: '.hd-card', start: 'top 88%', once: true } })
    desktopParallax(() => {
      promote('.hd-mandala')
      gsap.to('.hd-mandala', { yPercent: -10, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } })
    })
  })

  return (
    <section
      ref={root}
      id="haldi"
      data-theme="light"
      aria-labelledby="haldi-title"
      className="relative overflow-hidden bg-[linear-gradient(180deg,#fff6d6_0%,#ffefb6_38%,#fde4a2_72%,#f9d98f_100%)] px-5 pb-32 pt-40 sm:pb-40 sm:pt-60"
    >
      {/* morning rays */}
      <div
        className="pointer-events-none absolute left-1/2 top-[-12%] h-[110vh] w-[160vw] -translate-x-1/2 bg-[repeating-conic-gradient(from_180deg_at_50%_0%,rgba(255,255,255,0.32)_0deg_4deg,transparent_4deg_13deg)] [mask-image:radial-gradient(ellipse_at_top,black_10%,transparent_70%)]"
        aria-hidden="true"
      />
      {/* henna-style paisley wash */}
      <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.08]" aria-hidden="true">
        <defs>
          <pattern id="p-haldi" width="180" height="180" patternUnits="userSpaceOnUse">
            <Paisley x={50} y={60} s={0.55} rotate={-20} color="#b8650a" />
            <Paisley x={140} y={140} s={0.45} rotate={160} color="#b8650a" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#p-haldi)" />
      </svg>

      <div className="hd-drape-l pointer-events-none absolute -left-4 top-0 w-[55vw] max-w-[520px]" aria-hidden="true">
        <FabricDrape className="w-full" />
      </div>
      <div className="hd-drape-r pointer-events-none absolute -right-4 top-0 w-[55vw] max-w-[520px]" aria-hidden="true">
        <FabricDrape className="w-full" flip />
      </div>
      <div className="hd-toran pointer-events-none absolute inset-x-0 top-0 h-36 sm:h-52" aria-hidden="true">
        <Toran width={1400} swags={7} depth={46} r={10} className="h-full w-full" />
      </div>

      <Particles variant="marigold" density={1.1} />

      <div className="hd-mandala pointer-events-none absolute left-1/2 top-[26%] w-[min(130vw,960px)] -translate-x-1/2 opacity-[0.2]" aria-hidden="true">
        <Mandala className="w-full" color="#c2780d" />
      </div>

      <div className="relative mx-auto max-w-3xl text-center">
        <div className="hd-head">
          <HaldiBowl className="hd-bowl mx-auto w-44 sm:w-56" />
          <p className="hd-eyebrow eyebrow mt-4 text-[#b8650a]">Chapter Five<span className="hidden sm:inline"> · </span><span className="mt-1 block sm:mt-0 sm:inline">A Sunlit Morning</span></p>
          <h2 id="haldi-title" className="hd-title mt-3 font-script text-[clamp(5rem,17vw,9.5rem)] leading-[0.95] text-haldi-foil">
            Haldi
          </h2>
          <p className="hd-sub eyebrow mt-2 text-[0.72rem] tracking-[0.55em] text-[#4a2c06]">Ceremony</p>
          <p className="hd-sub mx-auto mt-6 max-w-lg font-display text-[clamp(1.15rem,2.2vw,1.45rem)] italic text-[#4a2c06]/75">
            A Morning of Sunshine, Turmeric &amp; Blessings
          </p>
        </div>

        <div className="hd-card mt-16">
          <EventCard event={wedding.events.haldi} theme="haldi" label="Haldi Ceremony" />
        </div>
      </div>

      <div className="pointer-events-none absolute -bottom-6 -left-10 w-[40vw] max-w-[300px]" aria-hidden="true">
        <div className="sway origin-bottom-left" style={{ ['--sway-duration' as string]: '9s' }}>
          <MarigoldCorner className="w-full" />
        </div>
      </div>
      <div className="pointer-events-none absolute -bottom-6 -right-10 w-[40vw] max-w-[300px]" aria-hidden="true">
        <div style={{ transform: 'scaleX(-1)' }}>
          <div className="sway origin-bottom-left" style={{ ['--sway-duration' as string]: '10s', ['--sway-delay' as string]: '-3s' }}>
            <MarigoldCorner className="w-full" />
          </div>
        </div>
      </div>
    </section>
  )
}
