/**
 * Original architectural & ornamental illustrations — temple arches, brass
 * bells, Ganesha line-art, frames, chandeliers. All hand-built SVG.
 */
import type { CSSProperties } from 'react'

const GOLD = 'url(#g-gold)'

/* ───────── Geometry helpers ───────── */

/** Multifoil (cusped) arch: lobes bulge outward, cusps point into the opening. */
export function cuspedArchPath(cx: number, springY: number, R: number, lobes: number, baseY: number) {
  const pts: [number, number][] = []
  for (let i = 0; i <= lobes; i++) {
    const a = Math.PI - (i / lobes) * Math.PI
    pts.push([cx + R * Math.cos(a), springY - R * Math.sin(a)])
  }
  let d = `M${cx - R} ${baseY} L${pts[0][0]} ${pts[0][1]}`
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1]
    const [x1, y1] = pts[i]
    const chord = Math.hypot(x1 - x0, y1 - y0)
    d += ` A${chord * 0.56} ${chord * 0.56} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`
  }
  d += ` L${cx + R} ${baseY}`
  return d
}

type Pt = [number, number]
const cubic = (p0: Pt, p1: Pt, p2: Pt, p3: Pt, t: number): Pt => {
  const u = 1 - t
  return [
    u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
    u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
  ]
}

/** Pointed (Mughal) arch geometry with a path and a point sampler. */
export function pointedArch(cx: number, hw: number, springY: number, topY: number, baseY: number) {
  const h = springY - topY
  const L: [Pt, Pt, Pt, Pt] = [[cx - hw, springY], [cx - hw, springY - h * 0.58], [cx - hw * 0.22, topY + h * 0.22], [cx, topY]]
  const R: [Pt, Pt, Pt, Pt] = [[cx, topY], [cx + hw * 0.22, topY + h * 0.22], [cx + hw, springY - h * 0.58], [cx + hw, springY]]
  const d = `M${cx - hw} ${baseY} L${cx - hw} ${springY} C${L[1].join(' ')} ${L[2].join(' ')} ${cx} ${topY} C${R[1].join(' ')} ${R[2].join(' ')} ${cx + hw} ${springY} L${cx + hw} ${baseY}`
  /** n points evenly-ish along: left side (bottom→spring), curve, right side (spring→bottom) */
  const sample = (nSide: number, nCurve: number): Pt[] => {
    const out: Pt[] = []
    for (let i = 0; i < nSide; i++) out.push([cx - hw, baseY - ((baseY - springY) * i) / nSide])
    for (let i = 0; i <= nCurve; i++) out.push(cubic(...L, i / nCurve))
    for (let i = 1; i <= nCurve; i++) out.push(cubic(...R, i / nCurve))
    for (let i = 1; i <= nSide; i++) out.push([cx + hw, springY + ((baseY - springY) * i) / nSide])
    return out
  }
  return { d, sample }
}

/* ───────── Bell ───────── */

export function Bell({ chain = 110, className = '', style }: { chain?: number; className?: string; style?: CSSProperties }) {
  const links = Math.floor(chain / 9)
  return (
    <svg viewBox={`0 0 60 ${chain + 78}`} className={className} style={style} aria-hidden="true" focusable="false">
      <g fill="none" stroke={GOLD} strokeWidth="1.3">
        {Array.from({ length: links }, (_, i) =>
          i % 4 === 3 ? (
            <circle key={i} cx="30" cy={i * 9 + 4.5} r="2.6" fill={GOLD} stroke="none" />
          ) : (
            <ellipse key={i} cx="30" cy={i * 9 + 4.5} rx={i % 2 ? 1.6 : 2.7} ry="4.6" />
          ),
        )}
      </g>
      <g transform={`translate(0 ${chain - 116})`}>
        <circle cx="30" cy="111" r="4.2" fill="url(#g-brass)" stroke="#7c6232" strokeWidth="0.5" />
        <path d="M24 117 Q30 112 36 117 Z" fill="url(#g-brass)" />
        <path
          d="M30 116 C22 116 18 122 17 132 C16 146 12 158 6 166 C5 168 7 170 10 170 L50 170 C53 170 55 168 54 166 C48 158 44 146 43 132 C42 122 38 116 30 116 Z"
          fill="url(#g-brass)"
          stroke="#7c6232"
          strokeWidth="0.6"
        />
        <path d="M17.6 139 Q30 142.5 42.4 139 M14.2 156 Q30 160 45.8 156" fill="none" stroke="#7c6232" strokeOpacity="0.6" strokeWidth="0.9" />
        <path d="M22 124 C20 134 19 148 14 160" fill="none" stroke="#fff6dc" strokeOpacity="0.6" strokeWidth="1.6" strokeLinecap="round" />
        <ellipse cx="30" cy="170" rx="24.5" ry="3.4" fill="#8a6f3a" />
        <line x1="30" y1="170" x2="30" y2="178" stroke="#7c6232" strokeWidth="1.2" />
        <circle cx="30" cy="180" r="3.8" fill="url(#g-brass)" />
      </g>
    </svg>
  )
}

/** A row of bells hanging from a gold rod, each swinging on its own rhythm. */
export function BellCluster({ chains, className = '' }: { chains: number[]; className?: string }) {
  return (
    <div className={`flex items-start gap-1 ${className}`} aria-hidden="true">
      {chains.map((c, i) => (
        <div
          key={i}
          className="bell-swing"
          style={{ ['--swing-delay' as string]: `${-i * 1.3}s`, ['--swing-duration' as string]: `${3.8 + i * 0.55}s`, width: `${100 / chains.length}%` }}
        >
          <Bell chain={c} className="h-auto w-full" />
        </div>
      ))}
    </div>
  )
}

/* ───────── Ganesha line art ───────── */

export function GaneshMark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 132" className={className} role="img" aria-label="Lord Ganesha">
      <g fill="none" stroke={GOLD} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <circle pathLength={1} cx="60" cy="64" r="56" strokeWidth="0.8" strokeDasharray="0.012 0.012" className="ganesh-halo" />
        {/* crown */}
        <path pathLength={1} d="M44 33 L48 20 L54 26 L60 9 L66 26 L72 20 L76 33" />
        <path pathLength={1} d="M42 35 Q60 28 78 35" />
        <circle cx="60" cy="7" r="2" fill={GOLD} stroke="none" />
        {/* ears */}
        <path pathLength={1} d="M45 39 C30 30 13 42 16 61 C19 79 35 83 46 72" />
        <path pathLength={1} d="M75 39 C90 30 107 42 104 61 C101 79 85 83 74 72" />
        <path pathLength={1} d="M40 46 C30 44 24 52 26 61 C28 69 36 72 43 68" strokeWidth="0.9" />
        <path pathLength={1} d="M80 46 C90 44 96 52 94 61 C92 69 84 72 77 68" strokeWidth="0.9" />
        {/* face */}
        <path pathLength={1} d="M46 37 C44 50 46 62 51 72" />
        <path pathLength={1} d="M74 37 C76 50 74 62 69 72" />
        <path pathLength={1} d="M51.5 51 Q54.5 48.6 57.5 51" />
        <path pathLength={1} d="M62.5 51 Q65.5 48.6 68.5 51" />
        <path pathLength={1} d="M60 37 L60 44" />
        <circle cx="60" cy="46.5" r="1.6" fill={GOLD} stroke="none" />
        {/* trunk */}
        <path pathLength={1} d="M55.5 57 C53.5 75 53.5 92 61 104 C67 113 80 113 82.5 103 C84 96 77.5 92 72.5 96.5" />
        <path pathLength={1} d="M64.5 57 C64.5 72 63.5 87 68.5 97" />
        {/* tusk */}
        <path pathLength={1} d="M51 73 Q46 79 48.5 86" />
        <path pathLength={1} d="M34 120 Q60 112 86 120" strokeWidth="1.1" />
      </g>
    </svg>
  )
}

/* ───────── Dividers & flourishes ───────── */

export function Divider({ className = '', light = false }: { className?: string; light?: boolean }) {
  const stroke = light ? 'url(#g-gold-soft)' : 'url(#g-gold-soft)'
  return (
    <svg viewBox="0 0 400 28" className={className} aria-hidden="true" focusable="false">
      <g fill="none" stroke={stroke} strokeWidth="1.1" strokeLinecap="round">
        <path pathLength={1} d="M10 14 H168" />
        <path pathLength={1} d="M232 14 H390" />
      </g>
      <g fill="none" stroke={GOLD} strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">
        <path pathLength={1} d="M200 3 L211 14 L200 25 L189 14 Z" />
        <path pathLength={1} d="M200 8 L206 14 L200 20 L194 14 Z" />
        <path pathLength={1} d="M168 14 C176 6 184 8 189 14 M232 14 C224 6 216 8 211 14" />
        <path pathLength={1} d="M168 14 C176 22 184 20 189 14 M232 14 C224 22 216 20 211 14" />
      </g>
      <circle cx="160" cy="14" r="1.8" fill={GOLD} />
      <circle cx="240" cy="14" r="1.8" fill={GOLD} />
    </svg>
  )
}

/** Corner flourish for ornamental frames. Anchored top-left in 120×120. */
export function CornerFlourish({ className = '', style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 120 120" className={className} style={style} aria-hidden="true" focusable="false">
      <g fill="none" stroke={GOLD} strokeLinecap="round" strokeLinejoin="round">
        <path pathLength={1} strokeWidth="1.3" d="M3 117 L3 32 C3 15 15 3 32 3 L117 3" />
        <path pathLength={1} strokeWidth="0.8" d="M11 117 L11 38 C11 23 23 11 38 11 L117 11" />
        <path pathLength={1} strokeWidth="1.1" d="M24 24 C38 22 46 34 40 44 C35 52 24 48 27 40 C29 35 35 36 35 40" />
        <path pathLength={1} strokeWidth="0.9" d="M44 20 C60 18 72 24 82 20 M20 44 C18 60 24 72 20 82" />
        <path pathLength={1} strokeWidth="0.9" d="M50 26 C58 30 62 26 66 22 M26 50 C30 58 26 62 22 66" />
      </g>
      <path d="M18 18 L22 14 L26 18 L22 22 Z" fill={GOLD} />
      <circle cx="88" cy="20" r="1.6" fill={GOLD} />
      <circle cx="20" cy="88" r="1.6" fill={GOLD} />
    </svg>
  )
}

/** Cusped crest for the top centre of frames. viewBox 0 0 240 60 */
export function FrameCrest({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 60" className={className} aria-hidden="true" focusable="false">
      <g fill="none" stroke={GOLD} strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">
        <path pathLength={1} d="M0 54 H70 C82 54 86 44 96 44 C104 44 106 30 120 22 C134 30 136 44 144 44 C154 44 158 54 170 54 H240" />
        <path pathLength={1} d="M80 54 C92 54 96 50 104 48 C110 46 114 38 120 34 C126 38 130 46 136 48 C144 50 148 54 160 54" strokeWidth="0.8" />
        <path pathLength={1} d="M120 22 L120 10 M114 14 Q120 4 126 14" />
      </g>
      <circle cx="120" cy="6" r="2.4" fill={GOLD} />
    </svg>
  )
}

/* ───────── Temple arch (line art) ───────── */

export function TempleArch({ className = '', style }: { className?: string; style?: CSSProperties }) {
  const arch = cuspedArchPath(200, 250, 128, 9, 556)
  const archOuter = cuspedArchPath(200, 250, 146, 11, 556)
  return (
    <svg viewBox="0 0 400 560" className={className} style={style} aria-hidden="true" focusable="false">
      <g fill="none" stroke={GOLD} strokeLinecap="round" strokeLinejoin="round">
        <path pathLength={1} d={arch} strokeWidth="1.4" />
        <path pathLength={1} d={archOuter} strokeWidth="0.8" opacity="0.7" />
        {/* pillars */}
        {[30, 334].map((x) => (
          <g key={x}>
            <path pathLength={1} strokeWidth="1" d={`M${x} 556 V236 M${x + 36} 556 V236`} />
            <path pathLength={1} strokeWidth="0.6" d={`M${x + 12} 540 V250 M${x + 24} 540 V250`} opacity="0.55" />
            <path pathLength={1} strokeWidth="1" d={`M${x - 6} 236 H${x + 42} M${x - 3} 228 H${x + 39} M${x + 2} 220 Q${x + 18} 206 ${x + 34} 220`} />
            <path pathLength={1} strokeWidth="1" d={`M${x - 6} 540 H${x + 42} M${x - 10} 552 H${x + 46}`} />
          </g>
        ))}
        {/* entablature and shikhara */}
        <path pathLength={1} strokeWidth="1" d="M20 104 H380 M28 94 H372" />
        <path pathLength={1} strokeWidth="1.1" d="M120 94 C130 60 160 34 200 22 C240 34 270 60 280 94" />
        <path pathLength={1} strokeWidth="0.8" d="M146 94 C154 70 174 52 200 44 C226 52 246 70 254 94" opacity="0.7" />
        <path pathLength={1} strokeWidth="1" d="M200 22 V8 M192 12 Q200 0 208 12" />
        {/* small chhatris */}
        <path pathLength={1} strokeWidth="0.9" d="M24 94 Q48 64 72 94 M328 94 Q352 64 376 94" />
        <path pathLength={1} strokeWidth="0.9" d="M48 72 V62 M352 72 V62" />
      </g>
      {/* jaali dots in the spandrels */}
      <g fill={GOLD} opacity="0.55">
        {Array.from({ length: 6 }, (_, r) =>
          Array.from({ length: 3 }, (_, c) => (
            <g key={`${r}-${c}`}>
              <circle cx={80 + c * 12 + (r % 2) * 6} cy={128 + r * 12} r="1.3" />
              <circle cx={296 + c * 12 + (r % 2) * 6} cy={128 + r * 12} r="1.3" />
            </g>
          )),
        )}
      </g>
    </svg>
  )
}

/* ───────── Chandelier ───────── */

export function Chandelier({ className = '', style }: { className?: string; style?: CSSProperties }) {
  const lowerArms = [-120, -78, -36, 36, 78, 120]
  const upperArms = [-70, -34, 34, 70]
  const candle = (x: number, y: number, k: string, delay: number) => (
    <g key={k}>
      <circle cx={x} cy={y - 16} r="20" fill="url(#g-glow)" opacity={0.75 + (delay % 0.25)} />
      <ellipse cx={x} cy={y + 2} rx="9" ry="3" fill={GOLD} />
      <rect x={x - 3} y={y - 12} width="6" height="13" rx="1.5" fill="#fffaf0" />
      <path d={`M${x} ${y - 24} C${x + 4} ${y - 18} ${x + 3} ${y - 13} ${x} ${y - 12} C${x - 3} ${y - 13} ${x - 4} ${y - 18} ${x} ${y - 24}Z`} fill="url(#g-flame)" />
    </g>
  )
  return (
    <svg viewBox="0 0 300 330" className={className} style={style} aria-hidden="true" focusable="false">
      <g fill="none" stroke={GOLD} strokeWidth="1.2">
        {Array.from({ length: 7 }, (_, i) => (
          <ellipse key={i} cx="150" cy={i * 9 + 4.5} rx={i % 2 ? 1.6 : 2.6} ry="4.6" />
        ))}
      </g>
      <path d="M134 70 Q150 56 166 70 Z" fill={GOLD} />
      <line x1="150" y1="70" x2="150" y2="200" stroke={GOLD} strokeWidth="2" />
      <circle cx="150" cy="92" r="6" fill="url(#g-brass)" />
      <path d="M140 120 C136 130 140 140 150 142 C160 140 164 130 160 120 Z" fill="url(#g-brass)" />
      {/* upper arms */}
      <g fill="none" stroke={GOLD} strokeWidth="1.6" strokeLinecap="round">
        {upperArms.map((dx) => (
          <path key={dx} d={`M150 132 C${150 + dx * 0.3} 160 ${150 + dx} 160 ${150 + dx} 134`} />
        ))}
      </g>
      {/* body */}
      <path d="M132 176 C128 192 138 206 150 208 C162 206 172 192 168 176 Z" fill="url(#g-brass)" />
      {/* lower arms */}
      <g fill="none" stroke={GOLD} strokeWidth="1.8" strokeLinecap="round">
        {lowerArms.map((dx) => (
          <path key={dx} d={`M150 196 C${150 + dx * 0.25} 250 ${150 + dx} 250 ${150 + dx} 206`} />
        ))}
      </g>
      {/* bead swags between lower candles */}
      <g fill="none" stroke="url(#g-crystal)" strokeWidth="1.2" strokeDasharray="1.5 3" strokeLinecap="round">
        {lowerArms.slice(0, -1).map((dx, i) => (
          <path key={dx} d={`M${150 + dx} 212 Q${150 + (dx + lowerArms[i + 1]) / 2} 236 ${150 + lowerArms[i + 1]} 212`} />
        ))}
      </g>
      {/* crystal drops */}
      <g fill="url(#g-crystal)" stroke="#d6b779" strokeWidth="0.4">
        {lowerArms.map((dx) => (
          <g key={dx}>
            <line x1={150 + dx} y1="212" x2={150 + dx} y2="232" stroke="#e9d29a" strokeWidth="0.6" />
            <path d={`M${150 + dx} 232 l4 7 l-4 9 l-4 -9 z`} />
          </g>
        ))}
        <line x1="150" y1="208" x2="150" y2="262" stroke="#e9d29a" strokeWidth="0.7" />
        <path d="M150 262 l7 12 l-7 18 l-7 -18 z" />
        <path d="M150 238 l4 6 l-4 8 l-4 -8 z" />
      </g>
      {upperArms.map((dx, i) => candle(150 + dx, 134, `u${dx}`, i * 0.37))}
      {lowerArms.map((dx, i) => candle(150 + dx, 206, `l${dx}`, i * 0.29 + 0.2))}
    </svg>
  )
}

/* ───────── Diya (oil lamp) ───────── */

export function Diya({ x, y, s = 1, delay = 0 }: { x: number; y: number; s?: number; delay?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx="0" cy="-22" r="34" fill="url(#g-glow)" opacity={0.8 + (delay % 0.2)} />
      <path d="M-20 -2 C-16 10 16 10 20 -2 Z" fill="url(#g-brass)" />
      <path d="M-20 -2 Q0 -6 20 -2" fill="none" stroke="#7c6232" strokeWidth="0.8" />
      <path d="M17 -3 L25 -7 L20 0 Z" fill="url(#g-brass)" />
      <path
        d="M23 -26 C29 -17 28 -10 23 -8 C18 -10 17 -17 23 -26Z"
        fill="url(#g-flame)"
      />
    </g>
  )
}
