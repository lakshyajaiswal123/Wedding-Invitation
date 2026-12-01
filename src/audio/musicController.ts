import { wedding } from '../config/wedding'
import { AmbientScore } from './ambientScore'

/**
 * Single music controller for the whole site.
 * - Never plays before an explicit user gesture (the "Open Invitation" button
 *   or the floating music toggle).
 * - Smooth fade-in / fade-out through a Web Audio gain node, which also works
 *   on iOS where <audio>.volume is read-only.
 * - Uses the licensed file from config when present; otherwise the built-in
 *   original ambient score.
 * - Remembers a visitor's mute choice and pauses when the tab is hidden.
 */

type Listener = (playing: boolean) => void
const STORAGE_KEY = 'sr-wedding-music-muted'

class MusicController {
  private ctx: AudioContext | null = null
  private master: GainNode | null = null
  private audioEl: HTMLAudioElement | null = null
  private score: AmbientScore | null = null
  private playing = false
  private listeners = new Set<Listener>()
  private fadeTimer: number | null = null
  private hiddenPaused = false

  constructor() {
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () => {
        if (document.hidden && this.playing) {
          this.hiddenPaused = true
          this.pause(false)
        } else if (!document.hidden && this.hiddenPaused) {
          this.hiddenPaused = false
          this.play(false)
        }
      })
    }
  }

  get isPlaying() {
    return this.playing
  }

  get prefersMuted() {
    try {
      return localStorage.getItem(STORAGE_KEY) === '1'
    } catch {
      return false
    }
  }

  subscribe(fn: Listener) {
    this.listeners.add(fn)
    return () => {
      this.listeners.delete(fn)
    }
  }

  private emit() {
    this.listeners.forEach((fn) => fn(this.playing))
  }

  private remember(muted: boolean) {
    try {
      localStorage.setItem(STORAGE_KEY, muted ? '1' : '0')
    } catch {
      /* storage unavailable — ignore */
    }
  }

  /** Must be called from inside a user gesture the first time. */
  private ensureGraph() {
    if (this.ctx) return
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    this.ctx = new Ctx()
    this.master = this.ctx.createGain()
    this.master.gain.value = 0
    this.master.connect(this.ctx.destination)

    if (wedding.music.src) {
      const el = new Audio()
      el.src = wedding.music.src
      el.loop = true
      el.preload = 'auto'
      el.crossOrigin = 'anonymous'
      el.addEventListener('error', () => this.useScore(), { once: true })
      this.ctx.createMediaElementSource(el).connect(this.master)
      this.audioEl = el
    } else {
      this.useScore()
    }
  }

  private useScore() {
    if (!this.ctx || !this.master) return
    this.audioEl?.pause()
    this.audioEl = null
    if (!this.score) this.score = new AmbientScore(this.ctx, this.master)
    if (this.playing) this.score.start()
  }

  private fadeTo(target: number, seconds: number, onDone?: () => void) {
    if (!this.ctx || !this.master) return
    const now = this.ctx.currentTime
    const g = this.master.gain
    g.cancelScheduledValues(now)
    g.setValueAtTime(g.value, now)
    g.linearRampToValueAtTime(target, now + seconds)
    if (this.fadeTimer !== null) window.clearTimeout(this.fadeTimer)
    if (onDone) this.fadeTimer = window.setTimeout(onDone, seconds * 1000 + 50)
  }

  play(userInitiated = true) {
    this.ensureGraph()
    if (!this.ctx) return
    void this.ctx.resume()
    this.playing = true
    if (userInitiated) this.remember(false)
    if (this.audioEl) {
      this.audioEl.play().catch(() => this.useScore())
    } else {
      this.score?.start()
    }
    this.fadeTo(wedding.music.volume, 3.5)
    this.emit()
  }

  pause(userInitiated = true) {
    if (!this.playing) return
    this.playing = false
    if (userInitiated) this.remember(true)
    this.emit()
    this.fadeTo(0, 1.4, () => {
      if (this.playing) return
      this.audioEl?.pause()
      this.score?.stop()
      void this.ctx?.suspend()
    })
  }

  toggle() {
    if (this.playing) this.pause()
    else this.play()
  }
}

export const music = new MusicController()
