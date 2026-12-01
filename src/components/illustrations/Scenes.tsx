/**
 * Large original illustrated scenes, built in layers for parallax:
 *  - Floral entrance (Wedding Celebration)
 *  - Wedding mandap (Ceremony)
 *  - Mehendi mandala and paisleys
 * Layers of one scene share a viewBox + preserveAspectRatio so they line up,
 * and use overflow="visible" so wide screens see the scene extend sideways.
 */
import type { ReactElement } from 'react'
import { Bud, Jasmine, JasmineString, Leaf, Marigold, Rose, TropicalLeaf } from './Botanicals'
import { Diya, cuspedArchPath, pointedArch } from './Architecture'

const GOLD = 'url(#g-gold)'

/** Garland flower — one shared marigold drawing. */
function SimpleMarigold({ x, y, r, yellow = false }: { x: number; y: number; r: number; yellow?: boolean }) {
  return <Marigold x={x} y={y} r={r} fill={yellow ? 'url(#g-marigold-y)' : 'url(#g-marigold)'} />
}

function Garland({ x, y0, y1, r = 9 }: { x: number; y0: number; y1: number; r?: number }) {
  const n = Math.floor((y1 - y0) / (r * 1.7))
  return (
    <g>
      {Array.from({ length: n }, (_, i) => (
        <SimpleMarigold key={i} x={x} y={y0 + r + i * r * 1.7} r={r} yellow={i % 3 === 1} />
      ))}
    </g>
  )
}

/* ═════════════════════ Floral Entrance ═════════════════════ */

export const ENTRANCE = { viewBox: '0 0 800 1000', openingCenter: [400, 640] as [number, number] }

const opening = pointedArch(400, 168, 560, 268, 1000)
const flowerBand = pointedArch(400, 208, 560, 222, 1000)

export function EntranceCorridor() {
  // What you see through the arch: receding glowing arches.
  const a1 = pointedArch(400, 120, 640, 420, 1000)
  const a2 = pointedArch(400, 82, 700, 540, 1000)
  return (
    <svg viewBox={ENTRANCE.viewBox} preserveAspectRatio="xMidYMid meet" overflow="visible" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <ellipse cx="400" cy="720" rx="260" ry="300" fill="url(#g-glow)" />
      <path d={a1.d} fill="none" stroke={GOLD} strokeWidth="1.4" opacity="0.55" />
      <path d={a2.d} fill="none" stroke={GOLD} strokeWidth="1" opacity="0.4" />
      {a1.sample(5, 9).map(([x, y], i) => (
        <Rose key={i} x={x} y={y} r={7} fill={i % 2 ? 'url(#g-blush)' : 'url(#g-rose)'} opacity={0.75} />
      ))}
      <path d="M200 1000 L360 780 H440 L600 1000Z" fill="#f3e3c3" opacity="0.55" />
    </svg>
  )
}

export function EntranceArch() {
  const band = flowerBand.sample(10, 18)
  const cx = ENTRANCE.openingCenter[0]
  const cy = ENTRANCE.openingCenter[1]
  const fine = opening.sample(30, 60)
  const topAt = (x: number) =>
    fine.reduce((best, p) => (p[1] < 700 && Math.abs(p[0] - x) < Math.abs(best[0] - x) ? p : best), [Infinity, 9999] as [number, number])[1]
  const curtain = [282, 318, 352, 384, 416, 448, 482, 518]
  const flowers: ReactElement[] = []
  band.forEach(([x, y], i) => {
    const ang = (Math.atan2(y - cy, x - cx) * 180) / Math.PI
    flowers.push(<Leaf key={`l${i}`} x={x} y={y} len={36} angle={ang - 30} />)
    flowers.push(<Leaf key={`m${i}`} x={x} y={y} len={30} angle={ang + 34} fill="url(#g-leaf-light)" />)
  })
  band.forEach(([x, y], i) => {
    if (i % 3 === 2) flowers.push(<Jasmine key={`j${i}`} x={x} y={y} s={2} rotate={i * 17} />)
    else flowers.push(<Rose key={`r${i}`} x={x} y={y} r={i % 3 === 0 ? 17 : 13} fill={i % 2 ? 'url(#g-blush)' : 'url(#g-rose)'} />)
  })
  return (
    <svg viewBox={ENTRANCE.viewBox} preserveAspectRatio="xMidYMid meet" overflow="visible" className="absolute inset-0 h-full w-full" aria-hidden="true">
      {/* the wall, with the arch cut out of it */}
      <path d={`M-3000 -3000 H3800 V4000 H-3000 Z ${opening.d} Z`} fillRule="evenodd" fill="#f3e8d4" />
      <path d={`M-3000 1000 H3800 V4000 H-3000 Z`} fill="#eadbbf" />
      <path d="M-3000 1000 H3800" stroke={GOLD} strokeWidth="2" />

      {/* side niches that appear on wide screens */}
      {[-260, 1060].map((nx) => (
        <g key={nx} opacity="0.9">
          <path d={cuspedArchPath(nx, 560, 110, 7, 1000)} fill="#efe1c8" stroke={GOLD} strokeWidth="1.4" />
          <path d={cuspedArchPath(nx, 560, 92, 7, 1000)} fill="none" stroke={GOLD} strokeWidth="0.8" opacity="0.6" />
          <Diya x={nx} y={985} s={1.6} delay={nx > 0 ? 0.6 : 0} />
          <JasmineString x={nx - 50} y={470} length={180} s={1.3} still />
          <JasmineString x={nx + 50} y={470} length={180} s={1.3} still />
        </g>
      ))}
      {[-560, 1360].map((px) => (
        <g key={px}>
          <rect x={px - 34} y="280" width="68" height="720" fill="url(#g-pillar)" />
          <path d={`M${px - 44} 280 H${px + 44} M${px - 40} 268 H${px + 40}`} stroke={GOLD} strokeWidth="3" />
          <Garland x={px} y0={290} y1={1000} r={10} />
        </g>
      ))}

      {/* pillars flanking the opening */}
      {[148, 652].map((px) => (
        <g key={px}>
          <rect x={px - 34} y="330" width="68" height="670" fill="url(#g-pillar)" />
          <path d={`M${px - 44} 330 H${px + 44} M${px - 38} 318 H${px + 38} M${px - 30} 306 Q${px} 284 ${px + 30} 306`} stroke={GOLD} strokeWidth="2.4" fill="none" />
          <path d={`M${px - 44} 990 H${px + 44}`} stroke={GOLD} strokeWidth="4" />
          <path d={`M${px - 14} 360 V960 M${px + 14} 360 V960`} stroke={GOLD} strokeWidth="0.8" opacity="0.5" />
        </g>
      ))}

      {/* gold outline of the arch */}
      <path d={pointedArch(400, 180, 560, 252, 1000).d} fill="none" stroke={GOLD} strokeWidth="3" />
      <path d={opening.d} fill="none" stroke={GOLD} strokeWidth="1.2" />

      {/* crown */}
      <g>
        <path d="M330 214 Q400 150 470 214" fill="none" stroke={GOLD} strokeWidth="2" />
        <path d="M400 176 V140 M388 150 Q400 128 412 150" fill="none" stroke={GOLD} strokeWidth="2" />
        <circle cx="400" cy="128" r="5" fill={GOLD} />
      </g>

      {flowers}

      {/* jasmine curtain inside the opening */}
      {curtain.map((x, i) => (
        <JasmineString key={x} x={x} y={topAt(x) + 4} length={70 + Math.abs(i - 3.5) * 26} s={1.2} still />
      ))}

      {/* steps */}
      <path d="M180 1000 H620 L640 1030 H160 Z" fill="#e2cfab" />
      <path d="M160 1030 H640 L664 1064 H136 Z" fill="#d9c39a" />
    </svg>
  )
}

/* ═════════════════════ Mandap (Ceremony) ═════════════════════ */

export const MANDAP_VIEWBOX = { wide: '0 0 1000 1000', tall: '120 40 760 960' }

export function MandapBackdrop({ viewBox }: { viewBox: string }) {
  const arch = cuspedArchPath(500, 540, 220, 9, 880)
  const inner = cuspedArchPath(500, 540, 190, 9, 880)
  return (
    <svg viewBox={viewBox} preserveAspectRatio="xMidYMax meet" overflow="visible" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <rect x="-3000" y="880" width="7000" height="3000" fill="#e8d6b3" />
      <ellipse cx="500" cy="600" rx="560" ry="460" fill="url(#g-glow)" opacity="0.85" />
      <path d={arch} fill="#fbf3e2" stroke={GOLD} strokeWidth="2" />
      <path d={inner} fill="#fdf8ee" stroke={GOLD} strokeWidth="1" opacity="0.8" />
      {/* flower wall dots inside the backdrop arch */}
      <g opacity="0.55">
        {Array.from({ length: 9 }, (_, r) =>
          Array.from({ length: 11 }, (_, c) => {
            const x = 340 + c * 32 + (r % 2) * 16
            const y = 420 + r * 46
            if (Math.hypot(x - 500, Math.max(0, 540 - y)) > 170) return null
            return <Jasmine key={`${r}-${c}`} x={x} y={y} s={1.1} rotate={(r * 31 + c * 17) % 72} />
          }),
        )}
      </g>
      <ellipse cx="500" cy="660" rx="150" ry="170" fill="url(#g-glow)" />
      {/* back pillars */}
      {[270, 730].map((x) => (
        <g key={x} opacity="0.85">
          <rect x={x - 18} y="300" width="36" height="570" fill="url(#g-pillar)" />
          <path d={`M${x - 26} 300 H${x + 26} M${x - 26} 866 H${x + 26}`} stroke={GOLD} strokeWidth="3" />
          <Garland x={x} y0={310} y1={860} r={7} />
        </g>
      ))}
    </svg>
  )
}

export function MandapStructure({ viewBox }: { viewBox: string }) {
  const scallops = Array.from({ length: 32 }, (_, i) => `M${100 + i * 25} 262 q12.5 14 25 0`).join(' ')
  return (
    <svg viewBox={viewBox} preserveAspectRatio="xMidYMax meet" overflow="visible" className="absolute inset-0 h-full w-full" aria-hidden="true">
      {/* outer drapes for wide screens */}
      <path d="M80 250 Q-80 238 -440 310 L-440 880 L-140 880 C-60 640 20 420 80 250 Z" fill="url(#g-drape-l)" />
      <path d="M920 250 Q1080 238 1440 310 L1440 880 L1140 880 C1060 640 980 420 920 250 Z" fill="url(#g-drape-r)" />
      <path d="M80 250 C20 420 -60 640 -140 880 M920 250 C980 420 1060 640 1140 880" fill="none" stroke={GOLD} strokeWidth="2" />

      {/* dome */}
      <path d="M150 232 C190 120 380 74 500 66 C620 74 810 120 850 232 Z" fill="#f8eedb" stroke={GOLD} strokeWidth="2.4" />
      <path d="M230 232 C270 150 400 112 500 106 C600 112 730 150 770 232" fill="none" stroke={GOLD} strokeWidth="1.2" opacity="0.7" />
      <path d="M330 232 C360 178 440 152 500 148 C560 152 640 178 670 232" fill="none" stroke={GOLD} strokeWidth="1" opacity="0.6" />
      <path d="M500 66 V34 M486 44 Q500 18 514 44" fill="none" stroke={GOLD} strokeWidth="2.4" />
      <circle cx="500" cy="18" r="6" fill={GOLD} />
      {[140, 860].map((x) => (
        <g key={x}>
          <path d={`M${x - 44} 232 Q${x} 166 ${x + 44} 232 Z`} fill="#f8eedb" stroke={GOLD} strokeWidth="2" />
          <path d={`M${x} 190 V170`} stroke={GOLD} strokeWidth="2" />
          <circle cx={x} cy="166" r="4" fill={GOLD} />
        </g>
      ))}

      {/* beam + valance */}
      <rect x="80" y="230" width="840" height="32" fill="url(#g-gold)" />
      <rect x="80" y="238" width="840" height="3" fill="#fff3cf" opacity="0.6" />
      <path d={scallops} fill="none" stroke={GOLD} strokeWidth="2" />

      {/* front swags */}
      {[[170, 400], [400, 600], [600, 830]].map(([a, b]) => (
        <g key={a}>
          <path d={`M${a} 262 Q${(a + b) / 2} 372 ${b} 262 Q${(a + b) / 2} 330 ${a} 262Z`} fill="url(#g-ivory-fabric)" />
          <path d={`M${a} 262 Q${(a + b) / 2} 372 ${b} 262`} fill="none" stroke={GOLD} strokeWidth="2" />
        </g>
      ))}

      {/* front pillars */}
      {[140, 860].map((x) => (
        <g key={x}>
          <rect x={x - 30} y="262" width="60" height="618" fill="url(#g-pillar)" />
          <path d={`M${x - 40} 268 H${x + 40} M${x - 36} 280 H${x + 36}`} stroke={GOLD} strokeWidth="3" />
          <path d={`M${x - 42} 868 H${x + 42} M${x - 48} 880 H${x + 48}`} stroke={GOLD} strokeWidth="4" />
          <Garland x={x - 18} y0={290} y1={860} r={9} />
          <Garland x={x + 18} y0={300} y1={860} r={9} />
        </g>
      ))}

      {/* side curtains tied to the pillars */}
      <path d="M170 262 C210 400 186 520 190 600 C194 700 226 820 256 880 L170 880 Z" fill="url(#g-ivory-fabric)" opacity="0.96" />
      <path d="M830 262 C790 400 814 520 810 600 C806 700 774 820 744 880 L830 880 Z" fill="url(#g-ivory-fabric)" opacity="0.96" />
      <path d="M170 262 C210 400 186 520 190 600 C194 700 226 820 256 880 M830 262 C790 400 814 520 810 600 C806 700 774 820 744 880" fill="none" stroke={GOLD} strokeWidth="1.6" />
      <path d="M174 598 H204 M796 598 H826" stroke={GOLD} strokeWidth="7" strokeLinecap="round" />
    </svg>
  )
}

export function MandapFlowers({ viewBox }: { viewBox: string }) {
  const xs = Array.from({ length: 15 }, (_, i) => 220 + i * 40)
  return (
    <svg viewBox={viewBox} preserveAspectRatio="xMidYMax meet" overflow="visible" className="absolute inset-0 h-full w-full" aria-hidden="true">
      {xs.map((x) => {
        const t = Math.abs(x - 500) / 280
        return <JasmineString key={x} x={x} y={268} length={70 + 190 * Math.pow(t, 1.4)} s={1.25} rose still />
      })}
    </svg>
  )
}

function Kalash({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <Leaf x={0} y={-46} len={30} angle={-150} />
      <Leaf x={0} y={-46} len={30} angle={-30} />
      <Leaf x={0} y={-46} len={26} angle={-110} fill="url(#g-leaf-light)" />
      <Leaf x={0} y={-46} len={26} angle={-70} fill="url(#g-leaf-light)" />
      <circle cx="0" cy="-52" r="11" fill="#8a5a2b" />
      <path d="M-10 -40 H10 L8 -34 C26 -28 28 -4 14 4 H-14 C-28 -4 -26 -28 -8 -34 Z" fill="url(#g-brass)" stroke="#7c6232" strokeWidth="0.6" />
      <path d="M-20 -14 Q0 -8 20 -14" stroke="#c0392b" strokeWidth="2" fill="none" opacity="0.7" />
    </g>
  )
}

export function MandapForeground({ viewBox }: { viewBox: string }) {
  return (
    <svg viewBox={viewBox} preserveAspectRatio="xMidYMax meet" overflow="visible" className="absolute inset-0 h-full w-full" aria-hidden="true">
      {/* stage */}
      <path d="M60 880 H940 L980 930 H20 Z" fill="#f1e2c4" />
      <path d="M60 880 H940" stroke={GOLD} strokeWidth="3" />
      <path d="M20 930 H980 L1010 975 H-10 Z" fill="#e6d1a8" />
      <path d="M20 930 H980" stroke={GOLD} strokeWidth="2" />
      {/* petals scattered on the stage */}
      <g opacity="0.9">
        {Array.from({ length: 26 }, (_, i) => {
          const x = 120 + ((i * 137) % 760)
          const y = 890 + ((i * 53) % 34)
          return <ellipse key={i} cx={x} cy={y} rx="4" ry="2.2" fill={i % 3 ? '#e9a23b' : '#d98a8a'} transform={`rotate(${(i * 47) % 180} ${x} ${y})`} />
        })}
      </g>
      {/* havan kund with sacred fire */}
      <g>
        <ellipse cx="500" cy="840" rx="120" ry="70" fill="url(#g-glow)" />
        <path d="M500 772 C522 800 526 828 500 846 C474 828 478 800 500 772Z" fill="url(#g-flame)" />
        <path d="M478 800 C492 816 494 834 480 848 C464 836 466 816 478 800Z" fill="url(#g-flame)" />
        <path d="M522 800 C536 816 536 834 520 848 C506 834 508 816 522 800Z" fill="url(#g-flame)" />
        <path d="M446 846 H554 L540 896 H460 Z" fill="url(#g-brass)" stroke="#7c6232" strokeWidth="0.8" />
        <path d="M452 862 H548 M456 878 H544" stroke="#7c6232" strokeWidth="1" opacity="0.6" />
      </g>
      <Kalash x={392} y={892} />
      <Kalash x={608} y={892} />
      {/* diyas along the front */}
      {[90, 200, 300, 700, 800, 910].map((x, i) => (
        <Diya key={x} x={x} y={958} s={1.25} delay={i * 0.37} />
      ))}
      {/* flower heaps at the pillar bases */}
      {[140, 860].map((x) => (
        <g key={x}>
          <Rose x={x - 26} y={884} r={13} fill="url(#g-blush)" />
          <Rose x={x + 26} y={886} r={12} />
          <SimpleMarigold x={x} y={892} r={12} />
          <Bud x={x - 44} y={892} s={1.6} rotate={-60} />
          <Bud x={x + 44} y={892} s={1.6} rotate={60} />
        </g>
      ))}
    </svg>
  )
}

/* ═════════════════════ Mehendi ═════════════════════ */

export function Paisley({ x = 0, y = 0, s = 1, rotate = 0, color = '#5f7a3c' }: { x?: number; y?: number; s?: number; rotate?: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${s})`} fill="none" stroke={color} strokeLinecap="round" strokeLinejoin="round">
      <path pathLength={1} strokeWidth="1.4" d="M30 -62 C8 -56 -32 -30 -32 12 C-32 46 0 62 20 52 C46 40 46 4 26 -11 C10 -23 18 -46 30 -62 Z" />
      <path pathLength={1} strokeWidth="1" d="M18 -40 C2 -32 -20 -14 -20 14 C-20 36 0 46 14 40 C32 32 32 8 18 -2 C8 -10 10 -26 18 -40 Z" />
      <path pathLength={1} strokeWidth="0.9" d="M6 4 C-4 8 -6 22 2 28 C10 32 18 24 14 14 C12 8 10 6 6 4 Z" />
      {[[-26, 20], [-24, -4], [-12, -26], [6, -46], [36, 30], [30, 46], [8, 56]].map(([dx, dy], i) => (
        <circle key={i} cx={dx} cy={dy} r="1.6" fill={color} stroke="none" />
      ))}
    </g>
  )
}

export function Mandala({ className = '', color = '#5f7a3c' }: { className?: string; color?: string }) {
  const rings = [
    { r: 34, n: 10, len: 22, w: 9 },
    { r: 70, n: 16, len: 28, w: 11 },
    { r: 112, n: 24, len: 30, w: 10 },
    { r: 156, n: 32, len: 30, w: 9 },
  ]
  return (
    <svg viewBox="-200 -200 400 400" className={className} aria-hidden="true" focusable="false">
      <g fill="none" stroke={color} strokeLinecap="round">
        {rings.map((ring, ri) => (
          <g key={ri}>
            <circle pathLength={1} r={ring.r} strokeWidth="0.8" />
            {Array.from({ length: ring.n }, (_, i) => {
              const a = (i / ring.n) * 360 + (ri % 2 ? 180 / ring.n : 0)
              const { len, w } = ring
              return (
                <path
                  key={i}
                  pathLength={1}
                  strokeWidth="1"
                  transform={`rotate(${a}) translate(0 ${-ring.r})`}
                  d={`M0 0 C${w} ${-len * 0.3} ${w * 0.6} ${-len * 0.8} 0 ${-len} C${-w * 0.6} ${-len * 0.8} ${-w} ${-len * 0.3} 0 0Z`}
                />
              )
            })}
          </g>
        ))}
        <circle pathLength={1} r="190" strokeWidth="0.8" strokeDasharray="0.004 0.006" />
        <circle pathLength={1} r="14" strokeWidth="1.2" />
      </g>
      <circle r="5" fill={color} />
    </svg>
  )
}

export function MarigoldCorner({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 360" className={className} aria-hidden="true" focusable="false">
      <TropicalLeaf x={0} y={360} len={260} angle={-62} fill="url(#g-leaf)" />
      <TropicalLeaf x={0} y={360} len={230} angle={-30} fill="url(#g-leaf-light)" />
      <TropicalLeaf x={0} y={360} len={200} angle={-88} fill="url(#g-leaf-light)" opacity={0.9} />
      <TropicalLeaf x={10} y={360} len={170} angle={-8} fill="url(#g-leaf)" opacity={0.9} />
      {[[70, 250, 16], [110, 300, 13], [40, 200, 12], [150, 330, 11]].map(([x, y, r], i) => (
        <SimpleMarigold key={i} x={x} y={y} r={r} yellow={i % 2 === 1} />
      ))}
    </svg>
  )
}

export function FabricDrape({ className = '', flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg viewBox="0 0 400 300" className={className} style={flip ? { transform: 'scaleX(-1)' } : undefined} aria-hidden="true" focusable="false">
      <path d="M0 0 H400 C330 40 260 120 160 150 C100 168 40 160 0 200 Z" fill="url(#g-yellow-fabric)" />
      <path d="M0 0 H260 C210 50 150 90 90 104 C50 112 20 108 0 120 Z" fill="#f8de7e" opacity="0.8" />
      <path d="M400 0 C330 40 260 120 160 150 C100 168 40 160 0 200" fill="none" stroke="#c99a2e" strokeWidth="2" />
      <path d="M0 200 C40 160 100 168 160 150" fill="none" stroke="#e9a23b" strokeWidth="5" strokeDasharray="2 7" strokeLinecap="round" />
    </svg>
  )
}
