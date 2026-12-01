/**
 * An original, royalty-free instrumental score generated live with the Web
 * Audio API — soft piano arpeggios, a flute-like melody and a warm string pad
 * in D major at a slow, romantic tempo. No samples, no vocals, no licensing.
 *
 * It is the default soundtrack until a licensed recording is configured in
 * src/config/wedding.ts (music.src).
 */

const BPM = 64
const BEAT = 60 / BPM
const BAR = BEAT * 4

const hz = (midi: number) => 440 * Math.pow(2, (midi - 69) / 12)

// Chord voicings (MIDI). First note is the bass.
const CHORDS: Record<string, number[]> = {
  D: [50, 57, 62, 66, 69, 74],
  Bm: [47, 54, 59, 62, 66, 71],
  G: [43, 55, 59, 62, 67, 71],
  A: [45, 57, 61, 64, 69, 73],
  Fsm: [42, 54, 57, 61, 66, 69],
  Em: [40, 52, 59, 64, 67, 71],
}
const PROGRESSION = ['D', 'Bm', 'G', 'A', 'D', 'Fsm', 'G', 'A', 'Bm', 'G', 'Em', 'A', 'D', 'G', 'A', 'D']

// Melody: [midi | null (rest), beats]. Two 8-bar phrases.
const MELODY: [number | null, number][][] = [
  [[78, 2], [76, 1], [74, 1]],
  [[78, 1], [81, 1], [83, 2]],
  [[81, 1.5], [79, 0.5], [78, 1], [76, 1]],
  [[76, 3], [null, 1]],
  [[78, 2], [81, 1], [86, 1]],
  [[85, 1.5], [83, 0.5], [81, 2]],
  [[83, 1], [81, 1], [79, 1], [78, 1]],
  [[76, 2], [78, 1], [76, 1]],
  [[74, 2], [78, 1], [83, 1]],
  [[83, 1.5], [81, 0.5], [79, 2]],
  [[79, 1], [78, 1], [76, 1], [79, 1]],
  [[78, 3], [null, 1]],
  [[81, 2], [78, 1], [76, 1]],
  [[79, 1.5], [78, 0.5], [76, 2]],
  [[73, 1], [76, 1], [78, 1], [76, 1]],
  [[74, 4]],
]

const ARP = [1, 2, 3, 4, 5, 4, 3, 2]

export class AmbientScore {
  private ctx: AudioContext
  private out: GainNode
  private dry: GainNode
  private wet: GainNode
  private timer: number | null = null
  private nextBarTime = 0
  private bar = 0
  private loop = 0

  constructor(ctx: AudioContext, destination: AudioNode) {
    this.ctx = ctx
    this.out = ctx.createGain()
    this.out.gain.value = 0.9
    this.dry = ctx.createGain()
    this.dry.gain.value = 0.75
    this.wet = ctx.createGain()
    this.wet.gain.value = 0.55

    const reverb = ctx.createConvolver()
    reverb.buffer = this.impulse(3.8, 2.6)
    const tone = ctx.createBiquadFilter()
    tone.type = 'lowpass'
    tone.frequency.value = 5200

    this.out.connect(tone)
    tone.connect(this.dry).connect(destination)
    tone.connect(reverb).connect(this.wet).connect(destination)
  }

  start() {
    if (this.timer !== null) return
    this.nextBarTime = this.ctx.currentTime + 0.15
    const schedule = () => {
      while (this.nextBarTime < this.ctx.currentTime + 1.2) {
        this.scheduleBar(this.bar, this.nextBarTime)
        this.nextBarTime += BAR
        this.bar = (this.bar + 1) % PROGRESSION.length
        if (this.bar === 0) this.loop++
      }
    }
    schedule()
    this.timer = window.setInterval(schedule, 250)
  }

  stop() {
    if (this.timer !== null) window.clearInterval(this.timer)
    this.timer = null
  }

  private scheduleBar(index: number, t: number) {
    const chord = CHORDS[PROGRESSION[index]]
    const firstPass = this.loop === 0 && index < 4

    // Bass — a soft, low sine that blooms with the chord.
    this.voice(hz(chord[0] - 12), t, BAR * 1.1, { type: 'sine', gain: 0.12, attack: 0.25, release: 1.6 })

    // String pad — detuned saws through a gentle low-pass.
    if (!firstPass) {
      for (const n of chord.slice(1, 5)) this.strings(hz(n), t, BAR, 0.022)
    }

    // Piano arpeggio in eighth notes.
    ARP.forEach((idx, i) => {
      const n = chord[idx]
      const vel = i === 0 ? 0.11 : 0.07 + (i % 2 === 0 ? 0.015 : 0)
      this.piano(hz(n), t + i * (BEAT / 2) + (i % 2 ? 0.012 : 0), vel)
    })

    // Melody — flute on alternate passes, a high piano line otherwise.
    if (firstPass) return
    const phrase = MELODY[index]
    let beat = 0
    const flute = this.loop % 2 === 0
    for (const [note, len] of phrase) {
      if (note !== null) {
        const start = t + beat * BEAT
        if (flute) this.flute(hz(note), start, len * BEAT * 0.98)
        else this.piano(hz(note + 12), start, 0.075, 3.2)
      }
      beat += len
    }
  }

  private piano(freq: number, t: number, vel: number, decay = 2.6) {
    const ctx = this.ctx
    const g = ctx.createGain()
    g.gain.setValueAtTime(0, t)
    g.gain.linearRampToValueAtTime(vel, t + 0.006)
    g.gain.exponentialRampToValueAtTime(vel * 0.35, t + 0.35)
    g.gain.exponentialRampToValueAtTime(0.0001, t + decay)
    const lp = ctx.createBiquadFilter()
    lp.type = 'lowpass'
    lp.frequency.setValueAtTime(Math.min(6000, freq * 7), t)
    lp.frequency.exponentialRampToValueAtTime(Math.max(400, freq * 1.6), t + decay)
    g.connect(lp).connect(this.out)
    const partials: [number, OscillatorType, number][] = [
      [1, 'triangle', 1],
      [2, 'sine', 0.35],
      [3, 'sine', 0.12],
    ]
    for (const [mult, type, amp] of partials) {
      const o = ctx.createOscillator()
      const og = ctx.createGain()
      o.type = type
      o.frequency.value = freq * mult
      o.detune.value = (Math.random() - 0.5) * 4
      og.gain.value = amp
      o.connect(og).connect(g)
      o.start(t)
      o.stop(t + decay + 0.05)
    }
  }

  private flute(freq: number, t: number, dur: number) {
    const ctx = this.ctx
    const g = ctx.createGain()
    const peak = 0.075
    g.gain.setValueAtTime(0, t)
    g.gain.linearRampToValueAtTime(peak, t + 0.14)
    g.gain.setValueAtTime(peak * 0.9, t + Math.max(0.15, dur - 0.25))
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.45)

    const o = ctx.createOscillator()
    o.type = 'sine'
    o.frequency.value = freq
    const o2 = ctx.createOscillator()
    o2.type = 'triangle'
    o2.frequency.value = freq * 2
    const o2g = ctx.createGain()
    o2g.gain.value = 0.08

    // Delayed vibrato, like a breath settling into the note.
    const lfo = ctx.createOscillator()
    lfo.frequency.value = 5.2
    const depth = ctx.createGain()
    depth.gain.setValueAtTime(0, t)
    depth.gain.linearRampToValueAtTime(freq * 0.006, t + Math.min(0.6, dur))
    lfo.connect(depth)
    depth.connect(o.frequency)
    depth.connect(o2.frequency)

    o.connect(g)
    o2.connect(o2g).connect(g)
    g.connect(this.out)
    const end = t + dur + 0.5
    for (const node of [o, o2, lfo]) {
      node.start(t)
      node.stop(end)
    }
  }

  private strings(freq: number, t: number, dur: number, gain: number) {
    const ctx = this.ctx
    const g = ctx.createGain()
    g.gain.setValueAtTime(0, t)
    g.gain.linearRampToValueAtTime(gain, t + 1.2)
    g.gain.setValueAtTime(gain, t + dur - 0.2)
    g.gain.linearRampToValueAtTime(0, t + dur + 1.4)
    const lp = ctx.createBiquadFilter()
    lp.type = 'lowpass'
    lp.frequency.value = 1100
    lp.Q.value = 0.4
    g.connect(lp).connect(this.out)
    for (const detune of [-7, 0, 6]) {
      const o = ctx.createOscillator()
      o.type = 'sawtooth'
      o.frequency.value = freq
      o.detune.value = detune
      o.connect(g)
      o.start(t)
      o.stop(t + dur + 1.5)
    }
  }

  private voice(
    freq: number,
    t: number,
    dur: number,
    opts: { type: OscillatorType; gain: number; attack: number; release: number },
  ) {
    const ctx = this.ctx
    const g = ctx.createGain()
    g.gain.setValueAtTime(0, t)
    g.gain.linearRampToValueAtTime(opts.gain, t + opts.attack)
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur + opts.release)
    const o = ctx.createOscillator()
    o.type = opts.type
    o.frequency.value = freq
    o.connect(g).connect(this.out)
    o.start(t)
    o.stop(t + dur + opts.release + 0.05)
  }

  private impulse(seconds: number, decay: number) {
    const rate = this.ctx.sampleRate
    const length = Math.floor(rate * seconds)
    const buffer = this.ctx.createBuffer(2, length, rate)
    for (let ch = 0; ch < 2; ch++) {
      const data = buffer.getChannelData(ch)
      for (let i = 0; i < length; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, decay)
      }
    }
    return buffer
  }
}
