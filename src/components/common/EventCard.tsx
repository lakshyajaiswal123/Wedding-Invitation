import { ArrowUpRight, CalendarPlus, Clock, Download, MapPin } from 'lucide-react'
import { TBA, type EventDetails } from '../../config/wedding'
import { calendarEventFor, downloadIcs, googleCalendarUrl } from '../../utils/calendar'
import { CornerFlourish, FrameCrest } from '../illustrations/Architecture'

export type CardTheme = 'ivory' | 'haldi' | 'sangeet' | 'night'

const THEMES: Record<
  CardTheme,
  { card: string; border: string; inner: string; eyebrow: string; text: string; soft: string; numeral: string; rule: string; icon: string; btn: string; btnPrimary: string }
> = {
  ivory: {
    card: 'bg-floral shadow-[0_40px_100px_-50px_rgba(138,111,58,0.55)]',
    border: 'border-gold/55',
    inner: 'border-champagne/35',
    eyebrow: 'text-gold-deep',
    text: 'text-navy',
    soft: 'text-ink/60',
    numeral: 'text-gold-foil',
    rule: 'bg-gold/45',
    icon: 'border-gold/40 text-gold-deep',
    btn: 'border-gold/50 text-navy hover:bg-ivory',
    btnPrimary: 'border-navy bg-navy text-ivory hover:bg-midnight',
  },
  haldi: {
    card: 'bg-[#fffaf0] shadow-[0_40px_100px_-45px_rgba(201,122,14,0.55)]',
    border: 'border-[#e2a93a]/70',
    inner: 'border-[#f1c75a]/45',
    eyebrow: 'text-[#b8650a]',
    text: 'text-[#4a2c06]',
    soft: 'text-[#4a2c06]/60',
    numeral: 'text-haldi-foil',
    rule: 'bg-[#e2a93a]/50',
    icon: 'border-[#e2a93a]/50 bg-[#fff3cf] text-[#b8650a]',
    btn: 'border-[#e2a93a]/60 text-[#4a2c06] hover:bg-[#fff3cf]',
    btnPrimary: 'border-[#c26f0c] bg-[#c26f0c] text-[#fffaf0] hover:bg-[#a95e08]',
  },
  sangeet: {
    card: 'bg-[#2a0f2c]/80 shadow-[0_50px_120px_-40px_rgba(0,0,0,0.75)]',
    border: 'border-champagne/40',
    inner: 'border-champagne/15',
    eyebrow: 'text-champagne',
    text: 'text-ivory',
    soft: 'text-ivory/60',
    numeral: 'text-gold-foil-light',
    rule: 'bg-champagne/35',
    icon: 'border-champagne/35 bg-champagne/[0.06] text-champagne',
    btn: 'border-champagne/40 text-champagne hover:bg-champagne/10',
    btnPrimary: 'border-champagne bg-champagne text-[#2a0f2c] hover:bg-[#e9d29a]',
  },
  night: {
    card: 'bg-[#0d1530]/85 shadow-[0_50px_120px_-40px_rgba(0,0,0,0.8)]',
    border: 'border-champagne/35',
    inner: 'border-champagne/12',
    eyebrow: 'text-champagne',
    text: 'text-ivory',
    soft: 'text-ivory/60',
    numeral: 'text-gold-foil-light',
    rule: 'bg-champagne/30',
    icon: 'border-champagne/30 bg-champagne/[0.05] text-champagne',
    btn: 'border-champagne/40 text-champagne hover:bg-champagne/10',
    btnPrimary: 'border-champagne bg-champagne text-midnight hover:bg-[#e9d29a]',
  },
}

/** Day / month / weekday / year of an event's start, read in Indian Standard Time. */
function dateParts(startsAt?: string) {
  if (!startsAt) return null
  const d = new Date(startsAt.includes('T') ? startsAt : `${startsAt}T00:00:00+05:30`)
  if (Number.isNaN(d.getTime())) return null
  const fmt = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', ...o }).format(d)
  return { day: fmt({ day: 'numeric' }), month: fmt({ month: 'long' }), weekday: fmt({ weekday: 'long' }), year: fmt({ year: 'numeric' }) }
}

const btnBase =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-full border px-5 py-2.5 font-sans text-[0.64rem] font-medium uppercase tracking-[0.22em] transition-colors duration-500'

/**
 * Premium invitation card for one event. Everything comes from the config;
 * unconfirmed values are shown as "To Be Announced", never invented.
 */
export function EventCard({ event, theme = 'ivory', label, className = '' }: { event: EventDetails; theme?: CardTheme; label?: string; className?: string }) {
  const t = THEMES[theme]
  const parts = dateParts(event.startsAt)
  const cal = calendarEventFor(event)
  const pending = [event.time, event.venue].some((v) => v === TBA)

  return (
    <article className={`event-card relative mx-auto w-full max-w-2xl rounded-[4px] border px-5 pb-9 pt-12 text-center sm:px-12 sm:pb-12 sm:pt-14 ${t.card} ${t.border} ${className}`}>
      <div className={`pointer-events-none absolute inset-2 border sm:inset-3 ${t.inner}`} aria-hidden="true" />
      <CornerFlourish className="pointer-events-none absolute left-1 top-1 w-12 sm:w-16" />
      <CornerFlourish className="pointer-events-none absolute right-1 top-1 w-12 sm:w-16" style={{ transform: 'scaleX(-1)' }} />
      <CornerFlourish className="pointer-events-none absolute bottom-1 left-1 w-12 sm:w-16" style={{ transform: 'scaleY(-1)' }} />
      <CornerFlourish className="pointer-events-none absolute bottom-1 right-1 w-12 sm:w-16" style={{ transform: 'scale(-1,-1)' }} />
      <FrameCrest className="pointer-events-none absolute -top-[22px] left-1/2 w-40 -translate-x-1/2 sm:w-48" />

      <p className={`eyebrow ${t.eyebrow}`}>{label ?? event.title}</p>

      {/* date badge */}
      {parts ? (
        <time dateTime={event.startsAt} className="mt-6 grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-6">
          <span className="sr-only">{event.date}</span>
          <span className="flex flex-col items-end gap-1.5" aria-hidden="true">
            <span className={`h-px w-full ${t.rule}`} />
            <span className={`font-sans text-[0.6rem] uppercase tracking-[0.26em] sm:text-[0.68rem] ${t.text}`}>{parts.weekday}</span>
            <span className={`h-px w-full ${t.rule}`} />
          </span>
          <span className="flex flex-col items-center" aria-hidden="true">
            <span className={`font-serif text-[clamp(4.2rem,17vw,6.5rem)] leading-[0.95] ${t.numeral}`}>{parts.day}</span>
            <span className={`eyebrow mt-1 text-[0.66rem] ${t.eyebrow}`}>{parts.month}</span>
          </span>
          <span className="flex flex-col items-start gap-1.5" aria-hidden="true">
            <span className={`h-px w-full ${t.rule}`} />
            <span className={`font-sans text-[0.6rem] uppercase tracking-[0.26em] sm:text-[0.68rem] ${t.text}`}>{parts.year}</span>
            <span className={`h-px w-full ${t.rule}`} />
          </span>
        </time>
      ) : (
        <div className="mt-7">
          <p className={`font-display text-[clamp(1.9rem,6vw,2.8rem)] font-light italic leading-tight ${t.text}`}>Date to be announced</p>
          <p className={`mt-2 font-sans text-xs tracking-wide ${t.soft}`}>We&rsquo;ll share every detail with you soon.</p>
        </div>
      )}

      {/* time + venue */}
      <dl className="mt-9 grid gap-6 sm:grid-cols-2 sm:gap-4">
        {[
          { key: 'time', label: 'Time', value: event.time, Icon: Clock },
          { key: 'venue', label: 'Venue', value: event.venue, extra: event.address, Icon: MapPin },
        ].map(({ key, label: l, value, extra, Icon }) => (
          <div key={key} className="event-row flex flex-col items-center gap-2.5">
            <span className={`flex h-11 w-11 items-center justify-center rounded-full border ${t.icon}`}>
              <Icon size={17} strokeWidth={1.4} aria-hidden={true} />
            </span>
            <dt className={`eyebrow text-[0.6rem] ${t.eyebrow}`}>{l}</dt>
            <dd className={`font-display text-[clamp(1.35rem,3.6vw,1.75rem)] leading-tight ${t.text}`}>{value}</dd>
            {extra && <dd className={`-mt-1 font-sans text-sm ${t.soft}`}>{extra}</dd>}
          </div>
        ))}
      </dl>

      {(cal || event.mapUrl) && (
        <div className="mt-9 flex flex-wrap items-center justify-center gap-2.5">
          {cal && (
            <>
              <a href={googleCalendarUrl(cal)} target="_blank" rel="noopener noreferrer" className={`${btnBase} ${t.btnPrimary}`}>
                <CalendarPlus size={14} strokeWidth={1.5} aria-hidden="true" /> Add to Calendar
              </a>
              <button type="button" onClick={() => downloadIcs(cal)} className={`${btnBase} ${t.btn}`}>
                <Download size={14} strokeWidth={1.5} aria-hidden="true" /> Apple / Outlook
              </button>
            </>
          )}
          {event.mapUrl && (
            <a href={event.mapUrl} target="_blank" rel="noopener noreferrer" className={`${btnBase} ${t.btn}`}>
              View Map <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
            </a>
          )}
        </div>
      )}
      {pending && parts && <p className={`mt-5 font-sans text-xs tracking-wide ${t.soft}`}>Remaining details will be shared soon.</p>}
    </article>
  )
}
