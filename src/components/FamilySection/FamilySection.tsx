import { useRef } from 'react'
import { wedding } from '../../config/wedding'
import { useGsap } from '../../hooks/useGsap'
import { gsap } from '../../lib/gsap'
import { EASE, desktopParallax, drawPaths, promote, revealLines } from '../../lib/motion'
import { Divider, FrameCrest } from '../illustrations/Architecture'
import { FloralCorner, Lotus } from '../illustrations/Botanicals'

function FamilyPanel({ side, label, members, child }: { side: 'bride' | 'groom'; label: string; members: readonly string[]; child: string }) {
  return (
    <article className={`family-panel family-${side} relative flex flex-col items-center px-8 pb-12 pt-16 text-center sm:px-12`}>
      {/* arch-topped card */}
      <div className="absolute inset-0 rounded-t-[999px] border border-champagne/60 bg-floral/80 shadow-[0_30px_80px_-40px_rgba(138,111,58,0.45)]" aria-hidden="true" />
      <div className="absolute inset-2.5 rounded-t-[999px] border border-champagne/25" aria-hidden="true" />
      <Lotus className="relative mb-6 w-14" />
      <p className="relative eyebrow text-gold-deep">{label}</p>
      <Divider className="relative my-5 w-32" />
      <ul className="relative space-y-2">
        {members.map((m) => (
          <li key={m} className="font-serif text-[clamp(1.45rem,3.2vw,2rem)] leading-tight text-navy">
            {m}
          </li>
        ))}
      </ul>
      <p className="relative mt-6 font-display text-lg italic text-ink/55">Family of {child}</p>
    </article>
  )
}

/** SECTION 02 — the blessing of both families, in two panels that meet in the middle. */
export function FamilySection() {
  const root = useRef<HTMLElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const { families, couple } = wedding

  useGsap(root, ({ reduced }) => {
    if (reduced) return
    revealLines(heading.current)
    gsap.from('.fam-eyebrow, .fam-intro', { y: 20, opacity: 0, duration: 1.3, stagger: 0.15, ease: EASE.silk, scrollTrigger: { trigger: root.current, start: 'top 70%', once: true } })
    const st = { trigger: '.family-grid', start: 'top 78%', once: true }
    gsap.from('.family-bride', { x: -90, opacity: 0, duration: 1.9, ease: EASE.silk, scrollTrigger: st })
    gsap.from('.family-groom', { x: 90, opacity: 0, duration: 1.9, ease: EASE.silk, scrollTrigger: st })
    gsap.from('.family-and', { scale: 0.6, opacity: 0, duration: 1.4, delay: 0.6, ease: EASE.silk, scrollTrigger: st })
    gsap.set('.fam-draw path[pathLength]', { strokeDasharray: '1 1', strokeDashoffset: 1 })
    drawPaths('.fam-draw path[pathLength]', { scrollTrigger: { trigger: root.current, start: 'top 65%', once: true } })
    desktopParallax(() => {
      promote('.fam-floral-a, .fam-floral-b')
      gsap.to('.fam-floral-a', { yPercent: -18, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } })
      gsap.to('.fam-floral-b', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } })
    })
  })

  return (
    <section ref={root} id="families" data-theme="light" aria-labelledby="families-title" className="paper-grain relative overflow-hidden bg-ivory px-5 py-28 sm:py-36 lg:py-44">
      <div className="fam-floral-a pointer-events-none absolute -left-16 top-10 w-56 opacity-80 sm:w-72" aria-hidden="true">
        <FloralCorner className="w-full" />
      </div>
      <div className="fam-floral-b pointer-events-none absolute bottom-20 -right-16 w-56 opacity-80 sm:w-72" aria-hidden="true">
        <div style={{ transform: 'scale(-1,-1)' }}>
          <FloralCorner className="w-full" variant="blush" />
        </div>
      </div>

      <div className="relative mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <FrameCrest className="fam-draw mx-auto mb-6 w-48" />
          <p className="fam-eyebrow eyebrow mb-6 text-gold-deep">Chapter One · Blessings</p>
          <h2 id="families-title" ref={heading} className="font-display text-[clamp(2.4rem,6vw,4.75rem)] font-light leading-[1.05] text-navy">
            With the Blessings of <em className="text-gold-foil font-normal">Our Families</em>
          </h2>
          <p className="fam-intro mx-auto mt-7 max-w-xl font-display text-[clamp(1.1rem,2vw,1.35rem)] leading-relaxed text-ink/70">
            With hearts full of gratitude, the families of {couple.bride.firstName} and {couple.groom.firstName} joyfully request the pleasure of your company as their children begin a lifetime together.
          </p>
        </div>

        <div className="family-grid relative mt-16 grid items-center gap-10 sm:mt-20 md:grid-cols-[1fr_auto_1fr] md:gap-8 lg:gap-14">
          <FamilyPanel side="bride" label={families.bride.label} members={families.bride.members} child={couple.bride.firstName} />
          <div className="family-and flex flex-col items-center gap-3" aria-hidden="true">
            <span className="hidden h-16 w-px bg-gradient-to-b from-transparent to-champagne md:block" />
            <span className="font-script text-6xl leading-none text-gold">&amp;</span>
            <span className="hidden h-16 w-px bg-gradient-to-t from-transparent to-champagne md:block" />
          </div>
          <FamilyPanel side="groom" label={families.groom.label} members={families.groom.members} child={couple.groom.firstName} />
        </div>
      </div>
    </section>
  )
}
