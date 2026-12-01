import { TBA, wedding, type EventDetails } from '../config/wedding'

const compact = (iso: string) => iso.replace(/-/g, '')
const COUPLE = `${wedding.couple.bride.firstName} & ${wedding.couple.groom.firstName}`

function nextDay(iso: string) {
  const d = new Date(`${iso}T00:00:00Z`)
  d.setUTCDate(d.getUTCDate() + 1)
  return d.toISOString().slice(0, 10)
}

/** '2027-02-10T11:00:00+05:30' → '20270210T053000Z' */
const utcStamp = (iso: string) => new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')

interface CalEvent {
  title: string
  /** ISO date ('2027-02-11') for all-day, or ISO date-time with offset for a timed event. */
  startsAt: string
  details: string
  location?: string
}

const VENUE_KNOWN = wedding.events.wedding.venue !== TBA
const WEDDING_DAY: CalEvent = {
  title: `Wedding of ${wedding.couple.bride.fullName} & ${wedding.couple.groom.fullName}`,
  startsAt: wedding.events.wedding.startsAt ?? wedding.weddingDate.iso,
  details: `With the blessings of our families, we warmly invite you to celebrate our wedding.${VENUE_KNOWN ? '' : ' Venue will be shared soon.'}`,
  location: VENUE_KNOWN ? [wedding.events.wedding.venue, wedding.events.wedding.address].filter(Boolean).join(', ') : undefined,
}

/** Calendar entry for one event from the config, or null when it has no confirmed date yet. */
export function calendarEventFor(event: EventDetails): CalEvent | null {
  if (!event.startsAt) return null
  const location = event.venue && event.venue !== TBA ? [event.venue, event.address].filter(Boolean).join(', ') : undefined
  return {
    title: `${event.title} · ${COUPLE}`,
    startsAt: event.startsAt,
    details: `${event.title} celebration of ${COUPLE}.${location ? '' : ' Venue will be shared soon.'}`,
    location,
  }
}

const isTimed = (e: CalEvent) => e.startsAt.includes('T')

/**
 * Google Calendar link. Timed events use the confirmed start time only —
 * no end time is invented; all-day events cover just that date.
 */
export function googleCalendarUrl(event: CalEvent = WEDDING_DAY) {
  const dates = isTimed(event)
    ? `${utcStamp(event.startsAt)}/${utcStamp(event.startsAt)}`
    : `${compact(event.startsAt)}/${compact(nextDay(event.startsAt))}`
  const params = new URLSearchParams({ action: 'TEMPLATE', text: event.title, dates, details: event.details, ctz: 'Asia/Kolkata' })
  if (event.location) params.set('location', event.location)
  return `https://calendar.google.com/calendar/render?${params.toString()}`
}

const esc = (s: string) => s.replace(/\\/g, '\\\\').replace(/,/g, '\\,').replace(/;/g, '\\;')

/** Downloads an .ics file (Apple Calendar, Outlook, etc.). */
export function downloadIcs(event: CalEvent = WEDDING_DAY) {
  const stamp = utcStamp(new Date().toISOString())
  const when = isTimed(event)
    ? [`DTSTART:${utcStamp(event.startsAt)}`]
    : [`DTSTART;VALUE=DATE:${compact(event.startsAt)}`, `DTEND;VALUE=DATE:${compact(nextDay(event.startsAt))}`]
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Srishti and Rishabh//Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${compact(event.startsAt).replace(/[^0-9A-Za-z]/g, '')}-${event.title.replace(/\W+/g, '-').toLowerCase()}@srishti-rishabh`,
    `DTSTAMP:${stamp}`,
    ...when,
    `SUMMARY:${esc(event.title)}`,
    `DESCRIPTION:${esc(event.details)}`,
    ...(event.location ? [`LOCATION:${esc(event.location)}`] : []),
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `${event.title.split(' · ')[0].replace(/\W+/g, '-').toLowerCase()}-srishti-rishabh.ics`
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1500)
}
