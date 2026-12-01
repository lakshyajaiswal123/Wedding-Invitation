import { wedding } from '../../config/wedding'
import { useCountdown } from '../../hooks/useCountdown'

function Unit({ value, label }: { value: number; label: string }) {
  const text = String(value).padStart(2, '0')
  return (
    <div className="countdown-unit relative flex flex-col items-center px-2 sm:px-6">
      <div className="relative h-[1.1em] overflow-hidden font-display text-[clamp(2.6rem,7vw,5rem)] font-light leading-none tabular-nums text-navy">
        {/* keyed so each change re-mounts and plays the soft roll-in */}
        <span key={text} className="countdown-digit block">
          {text}
        </span>
      </div>
      <span className="eyebrow mt-3 text-[0.6rem] text-gold-deep sm:text-[0.68rem]">{label}</span>
    </div>
  )
}

/** Live countdown to the wedding day, calculated in Indian Standard Time. */
export function Countdown() {
  const { days, hours, minutes, seconds, done } = useCountdown(wedding.weddingDate.countdownTarget)

  if (done) {
    return <p className="font-display text-3xl italic text-gold-deep">Today, we celebrate.</p>
  }

  return (
    <div
      role="timer"
      aria-live="off"
      aria-label={`${days} days, ${hours} hours, ${minutes} minutes and ${seconds} seconds until the wedding`}
      className="flex items-start justify-center divide-x divide-champagne/50"
    >
      <Unit value={days} label="Days" />
      <Unit value={hours} label="Hours" />
      <Unit value={minutes} label="Minutes" />
      <Unit value={seconds} label="Seconds" />
    </div>
  )
}
