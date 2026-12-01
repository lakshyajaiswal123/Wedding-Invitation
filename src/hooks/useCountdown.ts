import { useEffect, useState } from 'react'

export interface CountdownParts {
  days: number
  hours: number
  minutes: number
  seconds: number
  done: boolean
}

function diff(target: number): CountdownParts {
  const ms = Math.max(0, target - Date.now())
  const s = Math.floor(ms / 1000)
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
    done: ms === 0,
  }
}

/** Live countdown to an ISO timestamp (with explicit offset, e.g. +05:30 for IST). */
export function useCountdown(isoTarget: string) {
  const target = new Date(isoTarget).getTime()
  const [parts, setParts] = useState(() => diff(target))
  useEffect(() => {
    let id: number
    const tick = () => {
      setParts(diff(target))
      // Align to the next whole second so the display never drifts.
      id = window.setTimeout(tick, 1000 - (Date.now() % 1000) + 5)
    }
    tick()
    return () => window.clearTimeout(id)
  }, [target])
  return parts
}
