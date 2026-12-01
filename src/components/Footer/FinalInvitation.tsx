import { useRef } from 'react'
import { ArrowUp, MessageCircle } from 'lucide-react'
import { VENUE, wedding } from '../../config/wedding'
import { useGsap } from '../../hooks/useGsap'
import { useLenis } from '../../hooks/useLenis'
import { gsap } from '../../lib/gsap'
import { EASE, drawPaths, inkWrite } from '../../lib/motion'
import { whatsappShareUrl } from '../../utils/share'
import { Particles } from '../common/Particles'
import { ScriptName } from '../common/ScriptName'
import { actionBtn } from '../Countdown/SaveTheDate'
import { BellCluster, CornerFlourish, Divider, FrameCrest } from '../illustrations/Architecture'
import { FloralCorner, Lotus } from '../illustrations/Botanicals'

/**
 * SECTION 09 — the closing. Midnight gives way to ivory once more; a gold
 * frame draws itself around the couple's final words.
 */
export function FinalInvitation() {
  const root = useRef<HTMLElement>(null)
  const { scrollTo } = useLenis()
  const { couple, families, closing } = wedding

  useGsap(root, ({ reduced }) => {
    gsap.set('.fi-name .script-text', { fillOpacity: reduced ? 1 : 0, strokeOpacity: 0 })
    if (reduced) return

    const tl = gsap.timeline({ scrollTrigger: { trigger: '.fi-frame', start: 'top 70%', once: true }, defaults: { ease: EASE.silk } })
    tl.from('.fi-line-h', { scaleX: 0, duration: 2, ease: EASE.cinematic }, 0)
      .from('.fi-line-v', { scaleY: 0, duration: 2, ease: EASE.cinematic }, 0)
      .add(drawPaths('.fi-frame path[pathLength]', { duration: 2.2 }), 0.2)
      .from('.fi-note', { y: 24, opacity: 0, duration: 1.4, stagger: 0.35 }, 0.5)
      .from('.fi-await', { y: 30, opacity: 0, letterSpacing: '0.2em', duration: 1.8 }, 1.6)
      .add(inkWrite('.fi-name .script-text', 3), 2.2)
      .from('.fi-after', { y: 16, opacity: 0, duration: 1.2, stagger: 0.12 }, 3.6)
    gsap.from('.fi-bells > *', { yPercent: -40, opacity: 0, duration: 2, stagger: 0.2, ease: EASE.silk, scrollTrigger: { trigger: root.current, start: 'top 40%', once: true } })
  })

  const familyLine = (members: readonly string[]) => members.join(' & ')

  return (
    <footer ref={root} className="relative overflow-hidden">
      <section
        id="blessings"
        data-theme="light"
        aria-labelledby="final-title"
        style={{
          // dawn (midnight → ivory) painted by the section itself, so its top edge can never show a seam
          background:
            'linear-gradient(180deg,#080f24 0%,#1c2444 16%,#5a5468 36%,#bfa889 60%,rgba(249,245,237,0) 100%) top / 100% 75svh no-repeat, radial-gradient(70% 55% at 50% 45%,#fffdf8 0%,#f9f5ed 60%,#efe5d3 100%)',
        }}
        className="paper-grain relative px-5 pb-24 pt-[40svh] sm:pb-32 sm:pt-[52svh]">
        <Particles variant="gold" density={2.2} />
        <Particles variant="petals" density={1} />

        <div className="fi-bells pointer-events-none absolute inset-x-0 top-0" aria-hidden="true">
          <BellCluster chains={[70, 120, 90]} className="absolute left-[8%] w-[16vw] max-w-[110px] min-w-[64px]" />
          <BellCluster chains={[90, 120, 70]} className="absolute right-[8%] w-[16vw] max-w-[110px] min-w-[64px]" />
        </div>
        <div className="pointer-events-none absolute -bottom-10 -left-12 w-[40vw] max-w-[320px]" aria-hidden="true">
          <div style={{ transform: 'scaleY(-1)' }}>
            <div className="sway origin-top-left">
              <FloralCorner className="w-full" />
            </div>
          </div>
        </div>
        <div className="pointer-events-none absolute -bottom-10 -right-12 w-[40vw] max-w-[320px]" aria-hidden="true">
          <div style={{ transform: 'scale(-1,-1)' }}>
            <div className="sway origin-top-left" style={{ ['--sway-delay' as string]: '-3s' }}>
              <FloralCorner className="w-full" />
            </div>
          </div>
        </div>

        <div className="fi-frame relative mx-auto max-w-3xl px-6 py-16 text-center sm:px-14 sm:py-20">
          {/* gold ornamental frame */}
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <div className="fi-line-h absolute left-12 right-12 top-0 h-px origin-center bg-gold/70 sm:left-20 sm:right-20" />
            <div className="fi-line-h absolute bottom-0 left-12 right-12 h-px origin-center bg-gold/70 sm:left-20 sm:right-20" />
            <div className="fi-line-v absolute bottom-12 left-0 top-12 w-px origin-center bg-gold/70 sm:bottom-20 sm:top-20" />
            <div className="fi-line-v absolute bottom-12 right-0 top-12 w-px origin-center bg-gold/70 sm:bottom-20 sm:top-20" />
            <CornerFlourish className="absolute left-0 top-0 w-14 sm:w-24" />
            <CornerFlourish className="absolute right-0 top-0 w-14 sm:w-24" style={{ transform: 'scaleX(-1)' }} />
            <CornerFlourish className="absolute bottom-0 left-0 w-14 sm:w-24" style={{ transform: 'scaleY(-1)' }} />
            <CornerFlourish className="absolute bottom-0 right-0 w-14 sm:w-24" style={{ transform: 'scale(-1,-1)' }} />
            <FrameCrest className="absolute -top-[24px] left-1/2 w-44 -translate-x-1/2 sm:w-56" />
            <FrameCrest className="absolute -bottom-[24px] left-1/2 w-44 -translate-x-1/2 rotate-180 sm:w-56" />
          </div>

          <Lotus className="fi-note mx-auto mb-8 w-16" />
          <p className="fi-note font-display text-[clamp(1.35rem,3vw,2rem)] italic leading-snug text-navy">{closing.giftsNote}</p>
          <p className="fi-note mt-2 font-display text-[clamp(1.35rem,3vw,2rem)] italic leading-snug text-gold-deep">{closing.blessingsNote}</p>
          <Divider className="fi-note mx-auto my-10 w-48" />
          <h2 id="final-title" className="fi-await eyebrow text-[0.8rem] tracking-[0.45em] text-navy sm:text-sm">
            Awaiting Your Presence
          </h2>
          <div className="fi-name mx-auto mt-4 w-full max-w-[640px]">
            <ScriptName text={`${couple.bride.firstName} & ${couple.groom.firstName}`} className="h-auto w-full" />
          </div>
          <p className="fi-after mt-4 font-display text-lg font-medium uppercase tracking-[0.34em] text-navy">{wedding.weddingDate.display}</p>
          <p className="fi-after mt-3 eyebrow text-gold-deep">{VENUE.venue}</p>
          <p className="fi-after mt-1.5 font-sans text-sm text-ink/60">{VENUE.address}</p>
        </div>

        <div className="relative mx-auto mt-20 max-w-3xl text-center">
          <p className="fi-after eyebrow mb-4 text-gold-deep">With love &amp; blessings from</p>
          <p className="fi-after font-serif text-[clamp(1.05rem,2vw,1.3rem)] leading-relaxed text-ink/75">
            {familyLine(families.bride.members)}
            <span className="mx-3 inline-block text-gold">·</span>
            <span className="inline-block">{familyLine(families.groom.members)}</span>
          </p>
          <div className="fi-after mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href={whatsappShareUrl()} target="_blank" rel="noopener noreferrer" className={`${actionBtn} border-forest/40 bg-floral text-forest hover:bg-[#eef3ea]`}>
              <MessageCircle size={15} strokeWidth={1.5} aria-hidden="true" /> Share the Invitation
            </a>
            <button type="button" onClick={() => scrollTo('#home')} className={`${actionBtn} border-gold/50 bg-transparent text-navy hover:bg-floral`}>
              <ArrowUp size={15} strokeWidth={1.5} aria-hidden="true" /> Back to the beginning
            </button>
          </div>
          <p className="fi-after mt-16 font-display text-xl italic text-gold-deep">|| Shubh Vivah ||</p>
        </div>
        {/* soft fade into floral white */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-floral" aria-hidden="true" />
      </section>
    </footer>
  )
}
