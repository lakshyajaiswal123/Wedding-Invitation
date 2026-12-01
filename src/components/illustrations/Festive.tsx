/**
 * Original illustrations for Haldi and Sangeet — brass urli of haldi,
 * a dholak, ghungroo and strands of fairy lights. Hand-built SVG.
 */
import { Leaf, Marigold, Rose } from './Botanicals'

const GOLD = 'url(#g-gold)'

/** Brass urli filled with haldi paste, marigolds floating, mango leaves at the sides. */
export function HaldiBowl({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 260 150" className={className} aria-hidden="true" focusable="false">
      <ellipse cx="130" cy="78" rx="128" ry="60" fill="url(#g-glow)" opacity="0.8" />
      <Leaf x={34} y={70} len={46} angle={200} />
      <Leaf x={36} y={74} len={40} angle={160} fill="url(#g-leaf-light)" />
      <Leaf x={226} y={70} len={46} angle={-20} />
      <Leaf x={224} y={74} len={40} angle={20} fill="url(#g-leaf-light)" />
      {/* bowl */}
      <path d="M26 66 C40 124 220 124 234 66 Z" fill="url(#g-brass)" />
      <path d="M40 92 Q130 112 220 92" fill="none" stroke="#7c6232" strokeOpacity="0.45" strokeWidth="1.2" />
      <path d="M104 106 L98 122 H162 L156 106 Z" fill="url(#g-brass)" />
      <ellipse cx="130" cy="122" rx="34" ry="5" fill="#8a6f3a" />
      <ellipse cx="130" cy="66" rx="104" ry="19" fill="url(#g-brass)" stroke="#7c6232" strokeWidth="0.8" />
      <ellipse cx="130" cy="67" rx="92" ry="14" fill="url(#g-turmeric)" />
      <path d="M62 64 Q100 58 140 62" fill="none" stroke="#fff3b0" strokeOpacity="0.7" strokeWidth="2" strokeLinecap="round" />
      {/* floating flowers */}
      <Marigold x={96} y={66} r={9} />
      <Marigold x={150} y={70} r={8} fill="url(#g-marigold-y)" />
      <Marigold x={176} y={63} r={6} />
      <Rose x={124} y={70} r={6} fill="url(#g-blush)" />
      {[[80, 70], [112, 61], [164, 62], [192, 69], [140, 64]].map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx="3.2" ry="1.8" fill={i % 2 ? '#e88a1a' : '#f6cf4a'} transform={`rotate(${i * 37} ${x} ${y})`} />
      ))}
    </svg>
  )
}

/** A dholak with rope lacing and metal rings. */
export function Dholak({ className = '' }: { className?: string }) {
  const lacing = Array.from({ length: 13 }, (_, i) => {
    const x = 52 + i * 13
    return `M${x} ${i % 2 ? 108 : 34} L${x + 13} ${i % 2 ? 34 : 108}`
  }).join(' ')
  return (
    <svg viewBox="0 0 280 150" className={className} aria-hidden="true" focusable="false">
      <ellipse cx="140" cy="78" rx="150" ry="70" fill="url(#g-glow)" opacity="0.55" />
      <g transform="rotate(-6 140 72)">
        <path d="M44 28 Q140 8 236 28 Q250 72 236 116 Q140 136 44 116 Q30 72 44 28 Z" fill="url(#g-dholak)" />
        <path d="M44 28 Q140 8 236 28 M44 116 Q140 136 236 116" fill="none" stroke={GOLD} strokeWidth="3" />
        <path d={lacing} fill="none" stroke="#f1dca4" strokeOpacity="0.85" strokeWidth="1.6" />
        <ellipse cx="42" cy="72" rx="14" ry="45" fill="#f6ead2" stroke={GOLD} strokeWidth="3" />
        <ellipse cx="238" cy="72" rx="14" ry="45" fill="#efe0c2" stroke={GOLD} strokeWidth="3" />
        <ellipse cx="238" cy="72" rx="7" ry="22" fill="none" stroke="#c9a861" strokeOpacity="0.6" strokeWidth="1.2" />
        {Array.from({ length: 8 }, (_, i) => (
          <circle key={i} cx={66 + i * 21} cy={i % 2 ? 122 : 121} r="3.4" fill="none" stroke={GOLD} strokeWidth="1.6" />
        ))}
      </g>
    </svg>
  )
}

/** A curved string of ghungroo (anklet bells). viewBox 0 0 200 80 */
export function Ghungroo({ className = '', flip = false }: { className?: string; flip?: boolean }) {
  const pts = Array.from({ length: 11 }, (_, i) => {
    const t = i / 10
    return [10 + t * 180, 18 + Math.sin(t * Math.PI) * 42] as const
  })
  return (
    <svg viewBox="0 0 200 80" className={className} style={flip ? { transform: 'scaleX(-1)' } : undefined} aria-hidden="true" focusable="false">
      <path d={`M${pts.map(([x, y]) => `${x} ${y}`).join(' L')}`} fill="none" stroke="#c0392b" strokeOpacity="0.7" strokeWidth="2" />
      {pts.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y + 6} r="6" fill="url(#g-brass)" />
          <path d={`M${x - 3.5} ${y + 8} H${x + 3.5}`} stroke="#5a4320" strokeWidth="1" />
        </g>
      ))}
    </svg>
  )
}

/**
 * Strands of warm fairy lights draped across the top of a scene.
 * `set` picks every other bulb so two copies can twinkle out of phase
 * (each copy is animated as a whole layer — cheap for the GPU).
 */
export function FairyLights({ className = '', set }: { className?: string; set: 0 | 1 }) {
  const strands = [
    { y0: 6, dip: 70, n: 34 },
    { y0: 0, dip: 120, n: 40 },
    { y0: 10, dip: 40, n: 28 },
  ]
  return (
    <svg viewBox="0 0 1200 200" preserveAspectRatio="xMidYMin slice" className={className} aria-hidden="true" focusable="false">
      {strands.map(({ y0, dip, n }, si) => {
        const at = (t: number) => [t * 1200, y0 + 4 * dip * t * (1 - t)] as const
        return (
          <g key={si}>
            {set === 0 && <path d={`M0 ${y0} Q600 ${y0 + 2 * dip} 1200 ${y0}`} fill="none" stroke="#5a3a3a" strokeOpacity="0.55" strokeWidth="1" />}
            {Array.from({ length: n }, (_, i) => {
              if (i % 2 !== set) return null
              const [x, y] = at((i + 0.5) / n)
              return (
                <g key={i}>
                  <circle cx={x} cy={y + 5} r="11" fill="url(#g-bulb)" />
                  <circle cx={x} cy={y + 5} r="2.6" fill="#fff6d8" />
                </g>
              )
            })}
          </g>
        )
      })}
    </svg>
  )
}
