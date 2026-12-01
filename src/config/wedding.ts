/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  CENTRAL WEDDING CONFIGURATION
 *  Every name, date, event detail, photograph and music file on the website
 *  is read from this one file. Edit here — nothing else needs to change.
 *
 *  Rule of thumb: anything not yet confirmed stays as TBA (see `TBA` below).
 *  Never fill in a venue, time or date until the family has confirmed it.
 * ─────────────────────────────────────────────────────────────────────────────
 */

/** Text shown for any detail that has not been confirmed yet. */
export const TBA = 'To Be Announced'

export interface EventDetails {
  /** Name shown on the event card and in calendar invites. */
  title: string
  /**
   * When it starts, in Indian Standard Time. Powers the date badge and the
   * "Add to Calendar" buttons. Use '2027-02-10T18:00:00+05:30' for a confirmed
   * time, '2027-02-11' when only the date is confirmed, or leave it out.
   */
  startsAt?: string
  /** Human-readable date, e.g. "10 February 2027". Leave as TBA until confirmed. */
  date: string
  /** Human-readable time, e.g. "6:00 PM". */
  time: string
  /** Venue name. */
  venue: string
  /** Optional venue address line (shown under the venue when provided). */
  address?: string
  /** Optional Google Maps link (a "View Map" button appears when provided). */
  mapUrl?: string
}

/**
 * ONE venue for every celebration (Haldi, Sangeet, Wedding, Reception).
 * Fill it in once and all four event cards and calendar invites update.
 * Optional: address (shown under the name) and mapUrl (adds a "View Map" button).
 */
export const VENUE: Pick<EventDetails, 'venue' | 'address' | 'mapUrl'> = {
  venue: 'Dream World Resort',
  address: 'Pithampur Road (Near Gomatgiri), Nainod, Indore',
  // Opens Google Maps searching for exactly this name and address.
  // Replace with the resort's own Google Maps share link if you have one.
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Dream World Resort, Pithampur Road, Nainod, Indore'),
}

export interface Photo {
  /**
   * Path to the photograph. Put the file in /public/images and write e.g.
   * '/images/couple-hero.webp'. Leave as '' to show the elegant placeholder.
   */
  src: string
  /** Meaningful description for screen readers. */
  alt: string
}

export const wedding = {
  couple: {
    bride: { firstName: 'Srishti', fullName: 'Srishti Jaiswal' },
    groom: { firstName: 'Rishabh', fullName: 'Rishabh Jaiswal' },
  },

  families: {
    bride: {
      label: "Bride's Family",
      members: ['Kamal Jaiswal', 'Manju Jaiswal'],
    },
    groom: {
      label: "Groom's Family",
      members: ['Rakesh Jaiswal', 'Pushpa Jaiswal'],
    },
  },

  /** The confirmed wedding date. */
  weddingDate: {
    display: '11 February 2027',
    /** ISO calendar date — used for the calendar invite (all-day event). */
    iso: '2027-02-11',
    /** Countdown target in Indian Standard Time (UTC+05:30) — the wedding ceremony, 11:00 AM. */
    countdownTarget: '2027-02-11T11:00:00+05:30',
    /** Day / month / year shown inside the gold date frame. */
    parts: { day: '11', month: 'February', year: '2027', weekday: 'Thursday' },
  },

  events: {
    haldi: {
      title: 'Haldi',
      startsAt: '2027-02-10T11:00:00+05:30',
      date: '10 February 2027',
      time: '11:00 AM',
      ...VENUE,
    } as EventDetails,

    sangeet: {
      title: 'Sangeet',
      startsAt: '2027-02-10T18:00:00+05:30',
      date: '10 February 2027',
      time: '6:00 PM',
      ...VENUE,
    } as EventDetails,

    wedding: {
      title: 'Wedding Ceremony',
      startsAt: '2027-02-11T11:00:00+05:30',
      date: '11 February 2027',
      time: '11:00 AM',
      ...VENUE,
    } as EventDetails,

    reception: {
      title: 'Reception',
      startsAt: '2027-02-11T18:00:00+05:30',
      date: '11 February 2027',
      time: '6:00 PM',
      ...VENUE,
    } as EventDetails,
  },

  /**
   * Photographs. Leave src as '' to keep the placeholder.
   * Recommended sizes (WebP or AVIF, under ~300 KB each):
   *   portrait 4:5  → 1200 × 1500
   *   landscape 3:2 → 1800 × 1200
   */
  photos: {
    coupleMain: { src: '/images/couple-main.webp', alt: 'Srishti and Rishabh sharing a smile beneath palm leaves' } as Photo,
    bride: { src: '/images/srishti.webp', alt: 'Srishti smiling, holding a bouquet of roses' } as Photo,
    groom: { src: '/images/rishabh.webp', alt: 'Rishabh in an embroidered sherwani' } as Photo,
    /**
     * Gallery frames follow this shape pattern, in order:
     *   portrait arch · landscape · portrait · landscape · portrait oval · portrait arch
     * Add or remove entries freely; the pattern repeats.
     */
    gallery: [
      { src: '/images/gallery-1.webp', alt: 'Srishti and Rishabh together beneath a crystal chandelier' },
      { src: '/images/gallery-2.webp', alt: 'Srishti and Rishabh in a quiet, close moment' },
      { src: '/images/gallery-3.webp', alt: 'Rishabh on one knee, offering Srishti a bouquet' },
      { src: '/images/gallery-4.webp', alt: 'Srishti in a blush lehenga, with Rishabh standing behind her' },
    ] as Photo[],
  },

  music: {
    /**
     * Path to a properly licensed recording, e.g. "Din Shagna Da" by
     * Jasleen Royal and Neeraj Rajawat placed at /public/music/din-shagna-da.mpeg.
     * Leave as '' to use the built-in original ambient score (piano, flute and
     * strings, generated live in the browser and free of any licensing issues).
     */
    src: '/music/din-shagna-da.mpeg',
    title: 'Din Shagna Da — Jasleen Royal & Neeraj Rajawat',
    /** Target playback volume, 0–1. */
    volume: 0.55,
  },

  share: {
    /**
     * The deployed website address. Leave '' to use the current page address
     * automatically. Set it once deployed, e.g. 'https://srishti-weds-rishabh.com'.
     */
    siteUrl: '',
    whatsappMessage:
      'With joy in our hearts, we invite you to celebrate the wedding of Srishti & Rishabh on 11 February 2027 at Dream World Resort, Indore. View our invitation:',
  },

  closing: {
    giftsNote: 'No gifts or flowers, please.',
    blessingsNote: 'Your blessings are all we ask.',
  },
} as const

export type Wedding = typeof wedding
