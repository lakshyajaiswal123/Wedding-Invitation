import { useRef } from 'react'
import { wedding } from '../../config/wedding'
import { useGsap } from '../../hooks/useGsap'
import { gsap } from '../../lib/gsap'
import { EASE, inkWrite } from '../../lib/motion'
import { EventCard } from '../common/EventCard'
import { Particles } from '../common/Particles'
import { ScriptName } from '../common/ScriptName'
import { Divider } from '../illustrations/Architecture'
import { Dholak, FairyLights, Ghungroo } from '../illustrations/Festive'

/**
 * SECTION 07 — Sangeet.
 * The afternoon's gold melts into a plum-and-gold evening stage: sweeping
 * spotlights, fairy lights, a dholak and ghungroo. Details come from
 * wedding.events.sangeet.
 */
export function SangeetSection() {
  const root = useRef<HTMLElement>(null)

  useGsap(root, ({ reduced }) => {
    gsap.set('.sg-name .script-text', { fillOpacity: reduced ? 1 : 0, strokeOpacity: 0 })
    if (reduced) return
    const head = gsap.timeline({ scrollTrigger: { trigger: '.sg-head', start: 'top 80%', once: true }, defaults: { ease: EASE.silk } })
    head
      .from('.sg-lights', { opacity: 0, y: -20, duration: 1.6, stagger: 0.15 }, 0)
      .from('.sg-dholak', { y: 30, opacity: 0, rotate: -4, duration: 1.4 }, 0.1)
      .from('.sg-ghungroo', { opacity: 0, y: -14, duration: 1.2, stagger: 0.12 }, 0.3)
      .from('.sg-eyebrow', { y: 16, opacity: 0, duration: 1 }, 0.3)
      .add(inkWrite('.sg-name .script-text', 2.2), 0.45)
      .from('.sg-sub', { y: 18, opacity: 0, duration: 1.1, stagger: 0.12 }, 1.2)
    gsap.from('.sg-card', { y: 60, opacity: 0, duration: 1.5, ease: EASE.silk, scrollTrigger: { trigger: '.sg-card', start: 'top 88%', once: true } })
    gsap.from('.sg-card .event-row', { y: 18, opacity: 0, duration: 1, stagger: 0.12, delay: 0.35, ease: EASE.silk, scrollTrigger: { trigger: '.sg-card', start: 'top 88%', once: true } })
  })

  return (
    <section
      ref={root}
      id="sangeet"
      data-theme="dark"
      aria-labelledby="sangeet-title"
      style={{
        // sunset → evening at the top, evening → the ivory of the ceremony at the bottom
        background:
          'linear-gradient(180deg,#f9d98f 0%,#f1b16f 16%,#c8667a 34%,#7a2a5c 54%,#3d1238 76%,rgba(34,9,31,0) 100%) top / 100% 75svh no-repeat, linear-gradient(0deg,#fbf3e2 0%,#e9cfa6 22%,#a2687a 48%,#4a1840 75%,rgba(34,9,31,0) 100%) bottom / 100% 55svh no-repeat, #22091f',
      }}
      className="relative overflow-hidden px-5 pb-[36svh] pt-[42svh] text-ivory sm:pb-[42svh] sm:pt-[50svh]">
      {/* stage glow */}
      <div className="pointer-events-none absolute left-1/2 top-[44svh] h-[90svh] w-[140vw] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(200,80,140,0.28),rgba(120,30,90,0.12)_50%,transparent)]" aria-hidden="true" />

      {/* spotlights (transform-only animation) */}
      <div className="pointer-events-none absolute inset-x-0 top-[32svh] h-[110svh] sm:top-[40svh]" aria-hidden="true">
        {[
          { left: '14%', rot: '-14deg', delay: '0s' },
          { left: '50%', rot: '0deg', delay: '-3s' },
          { left: '86%', rot: '14deg', delay: '-6s' },
        ].map((b, i) => (
          <div key={i} className="absolute top-0 h-full w-[34vw] max-w-[420px] -translate-x-1/2" style={{ left: b.left }}>
            <div className="spot-beam h-full w-full" style={{ ['--beam-rot' as string]: b.rot, animationDelay: b.delay }} />
          </div>
        ))}
      </div>

      <div className="sg-lights pointer-events-none absolute inset-x-0 top-[30svh] h-40 sm:top-[38svh] sm:h-52" aria-hidden="true">
        <div className="twinkle-a absolute inset-0">
          <FairyLights set={0} className="h-full w-full" />
        </div>
        <div className="twinkle-b absolute inset-0">
          <FairyLights set={1} className="h-full w-full" />
        </div>
      </div>

      <Particles variant="bokeh" density={1.4} />

      <div className="relative mx-auto max-w-3xl text-center">
        <div className="sg-head">
          <div className="relative mx-auto flex max-w-md items-end justify-center">
            <Ghungroo className="sg-ghungroo absolute -left-2 top-2 w-24 opacity-90 sm:-left-16 sm:w-32" />
            <Dholak className="sg-dholak w-52 sm:w-64" />
            <Ghungroo className="sg-ghungroo absolute -right-2 top-2 w-24 opacity-90 sm:-right-16 sm:w-32" flip />
          </div>
          <p className="sg-eyebrow eyebrow mt-6 text-champagne">Chapter Six<span className="hidden sm:inline"> · </span><span className="mt-1 block sm:mt-0 sm:inline">An Evening of Music</span></p>
          <h2 id="sangeet-title" className="sg-name mx-auto mt-2 w-[min(86vw,520px)]">
            <ScriptName text="Sangeet" light className="h-auto w-full" />
          </h2>
          <p className="sg-sub eyebrow text-[0.72rem] tracking-[0.55em] text-champagne/80">Night</p>
          <p className="sg-sub mx-auto mt-6 max-w-lg font-display text-[clamp(1.15rem,2.2vw,1.45rem)] italic text-ivory/80">
            An Evening of Music, Dance &amp; Celebration
          </p>
          <Divider className="sg-sub mx-auto mt-7 w-44" light />
        </div>

        <div className="sg-card mt-14">
          <EventCard event={wedding.events.sangeet} theme="sangeet" label="Sangeet Night" />
        </div>
      </div>
    </section>
  )
}
