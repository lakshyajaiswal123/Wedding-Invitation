import { useRef } from 'react'
import { CalendarPlus, Download, MessageCircle } from 'lucide-react'
import { TBA, wedding } from '../../config/wedding'
import { useGsap } from '../../hooks/useGsap'
import { gsap } from '../../lib/gsap'
import { EASE, desktopParallax, drawPaths, fadeUp, promote } from '../../lib/motion'
import { downloadIcs, googleCalendarUrl } from '../../utils/calendar'
import { whatsappShareUrl } from '../../utils/share'
import { Particles } from '../common/Particles'
import { CornerFlourish, FrameCrest } from '../illustrations/Architecture'
import { FloralCorner } from '../illustrations/Botanicals'
import { Countdown } from './Countdown'

export const actionBtn =
  'group inline-flex items-center justify-center gap-2.5 rounded-full border px-6 py-3.5 font-sans text-[0.68rem] font-medium uppercase tracking-[0.24em] transition-[background-color,border-color,color,transform] duration-500 ease-[var(--ease-silk)] hover:-translate-y-0.5'

/** SECTION 04 — Save the Date, inside a gold frame, with a live countdown. */
export function SaveTheDate() {
  const root = useRef<HTMLElement>(null)
  const { parts, display } = wedding.weddingDate

  useGsap(root, ({ reduced }) => {
    if (reduced) return
    const tl = gsap.timeline({ scrollTrigger: { trigger: '.std-frame', start: 'top 75%', once: true } })
    tl.from('.std-frame', { scale: 0.94, opacity: 0, duration: 1.8, ease: EASE.silk })
      .add(drawPaths('.std-frame path[pathLength]', { duration: 2.2 }), 0.1)
      .from('.std-line', { scaleX: 0, duration: 1.6, ease: EASE.cinematic, stagger: 0.1 }, 0.2)
      .from('.std-month', { y: 20, opacity: 0, duration: 1.2 }, 0.6)
      .from('.std-day', { yPercent: 40, opacity: 0, duration: 1.8, ease: EASE.reveal }, 0.7)
      .from('.std-side', { y: 16, opacity: 0, duration: 1.2, stagger: 0.12 }, 0.9)
    fadeUp('.std-head > *', root.current, { stagger: 0.14 }, 'top 75%')
    fadeUp('.std-after > *', '.std-after', { stagger: 0.12 }, 'top 88%')
    desktopParallax(() => {
      promote('.std-bg-num')
      gsap.to('.std-bg-num', { yPercent: -25, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } })
    })
  })

  return (
    <section ref={root} id="save-the-date" data-theme="light" aria-labelledby="std-title" className="paper-grain relative overflow-hidden bg-floral px-5 py-28 sm:py-36 lg:py-44">
      <Particles variant="gold" density={1.6} />
      <span className="std-bg-num pointer-events-none absolute left-1/2 top-[18%] -translate-x-1/2 select-none font-serif text-[46vw] leading-none text-champagne/[0.09] lg:text-[34vw]" aria-hidden="true">
        {parts.day}
      </span>
      <div className="pointer-events-none absolute -left-12 -top-12 w-48 sm:w-64" aria-hidden="true">
        <FloralCorner className="w-full" variant="blush" />
      </div>
      <div className="pointer-events-none absolute -right-12 -top-12 w-48 sm:w-64" aria-hidden="true">
        <div style={{ transform: 'scaleX(-1)' }}>
          <FloralCorner className="w-full" variant="blush" />
        </div>
      </div>

      <div className="relative mx-auto max-w-4xl text-center">
        <div className="std-head">
          <p className="eyebrow mb-4 text-gold-deep">Chapter Three</p>
          <h2 id="std-title" className="font-script text-[clamp(3.6rem,10vw,7rem)] leading-none text-gold-deep">
            Save The Date
          </h2>
        </div>

        {/* gold date frame */}
        <div className="std-frame relative mx-auto mt-12 max-w-[560px] px-6 py-12 sm:px-12 sm:py-16">
          <div className="absolute inset-0 border border-gold/60" aria-hidden="true" />
          <div className="absolute inset-2 border border-champagne/40" aria-hidden="true" />
          <CornerFlourish className="absolute -left-1 -top-1 w-14 sm:w-20" />
          <CornerFlourish className="absolute -right-1 -top-1 w-14 sm:w-20" style={{ transform: 'scaleX(-1)' }} />
          <CornerFlourish className="absolute -bottom-1 -left-1 w-14 sm:w-20" style={{ transform: 'scaleY(-1)' }} />
          <CornerFlourish className="absolute -bottom-1 -right-1 w-14 sm:w-20" style={{ transform: 'scale(-1,-1)' }} />
          <FrameCrest className="absolute -top-[26px] left-1/2 w-44 -translate-x-1/2 sm:w-52" />

          <time dateTime={wedding.weddingDate.iso} className="block">
            <span className="sr-only">{display}</span>
            <span className="std-month eyebrow block text-sm tracking-[0.5em] text-gold-deep" aria-hidden="true">
              {parts.month}
            </span>
            <span className="mt-4 grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-6" aria-hidden="true">
              <span className="std-side flex flex-col items-end gap-2">
                <span className="std-line h-px w-full origin-right bg-gold/60" />
                <span className="font-sans text-[0.62rem] uppercase tracking-[0.3em] text-navy sm:text-xs">{parts.weekday}</span>
                <span className="std-line h-px w-full origin-right bg-gold/60" />
              </span>
              <span className="std-day block overflow-hidden font-serif text-[clamp(5rem,16vw,8.5rem)] leading-[0.95] text-gold-foil">{parts.day}</span>
              <span className="std-side flex flex-col items-start gap-2">
                <span className="std-line h-px w-full origin-left bg-gold/60" />
                <span className="font-sans text-[0.62rem] uppercase tracking-[0.3em] text-navy sm:text-xs">{parts.year}</span>
                <span className="std-line h-px w-full origin-left bg-gold/60" />
              </span>
            </span>
          </time>
          <p className="std-side mt-6 font-display text-[clamp(1.15rem,2.4vw,1.5rem)] italic text-ink/70">Two Souls. One Journey. Forever.</p>
        </div>

        <div className="std-after mt-16">
          <p className="eyebrow mb-7 text-gold">Counting every moment</p>
          <Countdown />
          <div className="mt-14 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
            <a href={googleCalendarUrl()} target="_blank" rel="noopener noreferrer" className={`${actionBtn} border-gold/60 bg-navy text-ivory hover:bg-midnight`}>
              <CalendarPlus size={15} strokeWidth={1.5} aria-hidden="true" /> Google Calendar
            </a>
            <button type="button" onClick={() => downloadIcs()} className={`${actionBtn} border-gold/60 bg-floral text-navy hover:bg-ivory`}>
              <Download size={15} strokeWidth={1.5} aria-hidden="true" /> Apple / Outlook (.ics)
            </button>
            <a href={whatsappShareUrl()} target="_blank" rel="noopener noreferrer" className={`${actionBtn} border-forest/40 bg-floral text-forest hover:bg-[#eef3ea]`}>
              <MessageCircle size={15} strokeWidth={1.5} aria-hidden="true" /> Share on WhatsApp
            </a>
          </div>
          <p className="mt-6 font-sans text-xs tracking-wide text-ink/45">
            Wedding ceremony at {wedding.events.wedding.time}
            {wedding.events.wedding.venue === TBA ? ' · Venue will be shared soon.' : ` · ${wedding.events.wedding.venue}`}
          </p>
        </div>
      </div>
    </section>
  )
}
