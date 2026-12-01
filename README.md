# Srishti & Rishabh — Wedding Invitation

A cinematic, interactive wedding invitation for **Srishti Jaiswal & Rishabh Jaiswal · 11 February 2027**.

Built with React 19, Vite, TypeScript, Tailwind CSS v4, GSAP (ScrollTrigger + SplitText) and Lenis smooth scrolling. Every illustration (bells, Ganesha, temple arches, florals, mandap, chandeliers, mehendi motifs) is original hand-built SVG — no stock imagery.

---

## 1. Run it locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
```

## 2. Build for production

```bash
npm run build      # type-checks, then outputs the static site to /dist
npm run preview    # serves /dist at http://localhost:4173 to check the build
```

## 3. Deploy

The site is fully static — upload the `dist/` folder anywhere.

| Host | Steps |
| --- | --- |
| **Netlify** | New site → import the repo → Build command `npm run build`, Publish directory `dist`. Or drag the `dist` folder onto app.netlify.com/drop. |
| **Vercel** | Import the repo → framework "Vite" is detected automatically → Deploy. |
| **Cloudflare Pages** | Create project → Build command `npm run build`, Output directory `dist`. |
| **GitHub Pages** | Build, then publish `dist/`. If the site lives at `/repo-name/`, add `base: '/repo-name/'` to `vite.config.ts`. |

After deploying, put the live address in `share.siteUrl` (see below) so WhatsApp shares always use it.

---

## 4. Editing wedding details — one file

Everything lives in **`src/config/wedding.ts`**: names, families, date, events, photographs, music and share text.

Unconfirmed details are deliberately set to `To Be Announced` / `Coming Soon`. Change them only once confirmed:

```ts
sangeet: {
  title: 'Sangeet',
  startsAt: '2027-02-10T18:00:00+05:30',   // powers the date badge + Add to Calendar
  date: '10 February 2027',
  time: '6:00 PM',
  venue: 'Venue name',
  address: 'Street, City',                 // optional
  mapUrl: 'https://maps.google.com/?q=…',  // optional — shows a "View Map" button
},
```

The same shape is used for `haldi`, `wedding` and `reception`. Leave `startsAt` out while the date is unknown (the card then reads "Date to be announced" and hides the calendar buttons).

**Countdown:** it currently counts down to the start of 11 February 2027 in Indian Standard Time, because no ceremony time is fixed. Once the muhurat is confirmed, update `weddingDate.countdownTarget`, e.g. `'2027-02-11T19:30:00+05:30'`.

## 5. Adding the couple's photographs

1. Export photos as **WebP or AVIF**, ideally under ~300 KB each.
   - Portrait 4:5 → 1200 × 1500
   - Landscape 3:2 → 1800 × 1200
2. Copy them into `public/images/`.
3. In `src/config/wedding.ts`, set each `src`:

```ts
photos: {
  coupleMain: { src: '/images/couple-main.webp', alt: 'Srishti and Rishabh together' },
  bride:      { src: '/images/srishti.webp',     alt: 'Portrait of Srishti' },
  groom:      { src: '/images/rishabh.webp',     alt: 'Portrait of Rishabh' },
  gallery: [
    { src: '/images/gallery-1.webp', alt: 'Describe the moment' },
    // …add or remove entries freely
  ],
},
```

Any photo with `src: ''` keeps its ivory-and-gold placeholder. Images are lazy-loaded and reserve their space, so nothing shifts while they load.

## 6. Music

By default the site plays an **original instrumental score** (piano, flute and strings) generated live in the browser — no file, no licensing concerns.

To use a recording such as a "Din Shagna Da" instrumental, **you must have a licence for it** (or use a royalty-free track):

1. Place the file at `public/music/wedding-instrumental.mp3`.
2. Set `music.src: '/music/wedding-instrumental.mp3'` in the config.

Music never plays before the guest taps **Open Invitation** (or the music button). It fades in and out, pauses when the tab is hidden, and remembers a guest's mute choice.

---

## 7. Structure

```
src/
  config/wedding.ts        ← all content
  audio/                   ← original ambient score + music controller
  components/
    IntroScreen/           01 cover that opens like temple doors
    Hero/                  home view
    FamilySection/         02 families
    CoupleSection/         03 the couple
    Gallery/               gallery + lightbox
    Countdown/             04 save the date, countdown, calendar, WhatsApp
    WeddingSection/        05 floral entrance
    HaldiSection/          06 haldi — 10 Feb, 11:00 AM
    SangeetSection/        07 sangeet — 10 Feb, 6:00 PM
    CeremonySection/       08 mandap with layered depth
    ReceptionSection/      09 dusk → midnight reception
    Footer/                10 closing blessings
    MusicPlayer/ common/ illustrations/
    Navigation/            (not shown on the page; add <Navigation /> back in App.tsx to restore)
  hooks/  lib/  utils/  styles/
```

## 8. Accessibility & performance notes

- Respects `prefers-reduced-motion`: pins, zooms and falling petals are switched off, and content is shown directly.
- Keyboard: skip link, focus-trapped lightbox (Esc / ← / →), mobile menu closes on Esc, visible focus rings.
- Particles run on one small canvas per section, pause off-screen and in background tabs, and cap pixel density.
- Decorative motion uses GPU-friendly transforms; scrubbed scenes are driven by one shared GSAP/Lenis ticker.
