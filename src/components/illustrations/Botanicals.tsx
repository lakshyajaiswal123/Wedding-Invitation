/**
 * Original botanical illustration primitives (SVG <g> elements).
 * Compose them inside an <svg>. All colours come from the shared defs.
 */
import type { ReactElement, SVGProps } from 'react'

type G = SVGProps<SVGGElement>

/* ───────── Leaves ───────── */

export function Leaf({ x = 0, y = 0, len = 40, angle = 0, fill = 'url(#g-leaf)', ...rest }: { x?: number; y?: number; len?: number; angle?: number; fill?: string } & G) {
  const w = len * 0.24
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`} {...rest}>
      <path d={`M0 0 C${len * 0.25} ${-w} ${len * 0.7} ${-w} ${len} 0 C${len * 0.7} ${w} ${len * 0.25} ${w} 0 0Z`} fill={fill} />
      <path d={`M${len * 0.04} 0 Q${len * 0.5} ${-w * 0.12} ${len * 0.9} 0`} stroke="#fff" strokeOpacity="0.22" strokeWidth={Math.max(0.4, len * 0.012)} fill="none" />
    </g>
  )
}

/** Long tropical leaf with fine diagonal veins. Drawn pointing along +x. */
export function TropicalLeaf({ x = 0, y = 0, len = 200, angle = 0, fill = 'url(#g-leaf)', ...rest }: { x?: number; y?: number; len?: number; angle?: number; fill?: string } & G) {
  const w = len * 0.2
  const veins = []
  for (let i = 1; i < 11; i++) {
    const t = i / 11
    const vx = len * t
    const half = w * Math.sin(Math.PI * Math.min(1, t * 1.08)) * 0.9
    veins.push(`M${vx} 0 Q${vx + len * 0.05} ${-half * 0.5} ${vx + len * 0.09} ${-half}`)
    veins.push(`M${vx} 0 Q${vx + len * 0.05} ${half * 0.5} ${vx + len * 0.09} ${half}`)
  }
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`} {...rest}>
      <path
        d={`M0 0 C${len * 0.15} ${-w * 1.05} ${len * 0.62} ${-w * 1.1} ${len} ${-w * 0.08} C${len * 0.62} ${w * 1.05} ${len * 0.18} ${w * 1.05} 0 0Z`}
        fill={fill}
      />
      <path d={veins.join(' ')} stroke="#fff" strokeOpacity="0.14" strokeWidth={len * 0.006} fill="none" />
      <path d={`M0 0 Q${len * 0.5} ${-w * 0.08} ${len * 0.98} ${-w * 0.08}`} stroke="#fff" strokeOpacity="0.28" strokeWidth={len * 0.008} fill="none" />
    </g>
  )
}

/* ───────── Flowers ───────── */

type U = SVGProps<SVGUseElement>

export function Rose({ x = 0, y = 0, r = 10, fill = 'url(#g-rose)', ...rest }: { x?: number; y?: number; r?: number; fill?: string } & U) {
  return <use href={fill.includes('blush') ? '#sym-rose-blush' : '#sym-rose'} transform={`translate(${x} ${y}) scale(${+(r / 10).toFixed(3)})`} {...rest} />
}

export function Jasmine({ x = 0, y = 0, s = 1, rotate = 0, ...rest }: { x?: number; y?: number; s?: number; rotate?: number } & U) {
  return <use href="#sym-jasmine" transform={`translate(${x} ${y}) rotate(${rotate}) scale(${s})`} {...rest} />
}

export function Bud({ x = 0, y = 0, s = 1, rotate = 0 }: { x?: number; y?: number; s?: number; rotate?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${s})`}>
      <path d="M0 0 C-2.4 -3 -2 -7.5 0 -9.5 C2 -7.5 2.4 -3 0 0Z" fill="#fffaf0" stroke="#e2d4ba" strokeWidth="0.4" />
      <path d="M0 0 L0 3.5" stroke="#6f8f5f" strokeWidth="0.8" />
    </g>
  )
}

export function Marigold({ x = 0, y = 0, r = 10, fill = 'url(#g-marigold)', ...rest }: { x?: number; y?: number; r?: number; fill?: string } & U) {
  return <use href={fill.includes('-y') ? '#sym-marigold-y' : '#sym-marigold'} transform={`translate(${x} ${y}) scale(${+(r / 10).toFixed(3)})`} {...rest} />
}

/** Gold line-art lotus. viewBox 0 0 100 64 */
export function Lotus({ className = '', strokeWidth = 1.4, fill = 'none', title }: { className?: string; strokeWidth?: number; fill?: string; title?: string }) {
  return (
    <svg viewBox="0 0 100 64" className={className} role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <g fill={fill} stroke="url(#g-gold)" strokeWidth={strokeWidth} strokeLinejoin="round" strokeLinecap="round">
        <path pathLength={1} d="M50 6 C58.5 20 58.5 38 50 52 C41.5 38 41.5 20 50 6Z" />
        <path pathLength={1} d="M50 52 C38 46 30 32 32 15 C42 23 48 36 50 52Z" />
        <path pathLength={1} d="M50 52 C62 46 70 32 68 15 C58 23 52 36 50 52Z" />
        <path pathLength={1} d="M50 54 C34 54 18 45 9 30 C24 29 40 40 50 54Z" />
        <path pathLength={1} d="M50 54 C66 54 82 45 91 30 C76 29 60 40 50 54Z" />
        <path pathLength={1} d="M20 58 Q50 64 80 58" />
      </g>
    </svg>
  )
}

/* ───────── Compositions ───────── */

/**
 * Corner bouquet: roses, jasmine, tropical leaves and gold filigree.
 * Anchored to the top-left of a 320×320 viewBox — mirror with CSS for other corners.
 */
export function FloralCorner({ className = '', variant = 'ivory' }: { className?: string; variant?: 'ivory' | 'blush' | 'night' }) {
  const roseFill = variant === 'blush' ? 'url(#g-blush)' : 'url(#g-rose)'
  const leafFill = variant === 'night' ? 'url(#g-leaf)' : 'url(#g-leaf)'
  return (
    <svg viewBox="0 0 320 320" className={className} aria-hidden="true" focusable="false">
      {/* Gold filigree along both edges */}
      <g fill="none" stroke="url(#g-gold)" strokeWidth="1.2" strokeLinecap="round" opacity="0.9">
        <path pathLength={1} d="M10 10 C70 14 120 8 170 22 C200 30 222 18 236 6 M236 6 C226 26 248 34 262 22 C272 14 266 2 254 6" />
        <path pathLength={1} d="M10 10 C14 70 8 120 22 170 C30 200 18 222 6 236 M6 236 C26 226 34 248 22 262 C14 272 2 266 6 254" />
        <path pathLength={1} d="M10 10 C40 40 52 64 52 92 M10 10 C40 40 64 52 92 52" opacity="0.6" />
      </g>
      {/* Leaves fanning out of the corner */}
      <g>
        <TropicalLeaf x={8} y={8} len={210} angle={14} fill={leafFill} opacity={0.9} />
        <TropicalLeaf x={8} y={8} len={200} angle={74} fill={leafFill} opacity={0.9} />
        <TropicalLeaf x={10} y={10} len={150} angle={44} fill="url(#g-leaf-light)" opacity={0.85} />
        <Leaf x={70} y={40} len={56} angle={-12} />
        <Leaf x={40} y={72} len={56} angle={100} />
        <Leaf x={120} y={70} len={42} angle={20} fill="url(#g-leaf-light)" />
        <Leaf x={70} y={118} len={42} angle={72} fill="url(#g-leaf-light)" />
      </g>
      {/* Flowers */}
      <Rose x={62} y={60} r={30} fill={roseFill} />
      <Rose x={122} y={34} r={18} fill={roseFill} />
      <Rose x={34} y={122} r={18} fill={roseFill} />
      <Rose x={112} y={104} r={13} fill={roseFill} />
      <Jasmine x={160} y={30} s={1.5} rotate={10} />
      <Jasmine x={30} y={162} s={1.5} rotate={-14} />
      <Jasmine x={146} y={66} s={1.25} rotate={30} />
      <Jasmine x={66} y={146} s={1.25} rotate={50} />
      <Jasmine x={92} y={20} s={1.1} />
      <Jasmine x={20} y={92} s={1.1} rotate={20} />
      <Bud x={186} y={46} s={1.4} rotate={60} />
      <Bud x={46} y={186} s={1.4} rotate={150} />
      <Bud x={172} y={14} s={1.2} rotate={80} />
      <Bud x={14} y={172} s={1.2} rotate={170} />
    </svg>
  )
}

/** A vertical string of marigolds ending in a rose and tassel. */
export function MarigoldString({ x, y = 0, count = 10, r = 8, sway = true, delay = 0 }: { x: number; y?: number; count?: number; r?: number; sway?: boolean; delay?: number }) {
  const gap = r * 1.75
  const items = []
  for (let i = 0; i < count; i++) {
    const cy = y + r + i * gap
    items.push(<Marigold key={i} x={x} y={cy} r={r} fill={i % 3 === 1 ? 'url(#g-marigold-y)' : 'url(#g-marigold)'} />)
    if (i % 4 === 3) {
      items.push(<Leaf key={`l${i}`} x={x + r * 0.4} y={cy + gap / 2} len={r * 2.2} angle={-20} />)
      items.push(<Leaf key={`r${i}`} x={x - r * 0.4} y={cy + gap / 2} len={r * 2.2} angle={200} />)
    }
  }
  const end = y + r + count * gap
  return (
    <g className={sway ? 'sway' : undefined} style={{ transformOrigin: `${x}px ${y}px`, transformBox: 'view-box', ['--sway-delay' as string]: `${delay}s`, ['--sway-duration' as string]: `${6 + (count % 3)}s` }}>
      <line x1={x} y1={y} x2={x} y2={end} stroke="#7a5a2a" strokeWidth="0.8" />
      {items}
      <Rose x={x} y={end + r * 0.6} r={r * 0.95} fill="url(#g-blush)" />
      <path d={`M${x} ${end + r * 1.5} l0 ${r * 2.2}`} stroke="url(#g-gold)" strokeWidth={r * 0.35} strokeLinecap="round" />
      <circle cx={x} cy={end + r * 3.9} r={r * 0.32} fill="url(#g-gold)" />
    </g>
  )
}

/** A string of jasmine buds — used inside the mandap and floral arch. */
export function JasmineString({ x, y = 0, length = 200, s = 1, delay = 0, rose = true, still = false }: { x: number; y?: number; length?: number; s?: number; delay?: number; rose?: boolean; still?: boolean }) {
  const gap = 9 * s
  const n = Math.floor(length / gap)
  return (
    <g className={still ? undefined : 'sway'} style={{ transformOrigin: `${x}px ${y}px`, transformBox: 'view-box', ['--sway-delay' as string]: `${delay}s`, ['--sway-duration' as string]: `${7 + (n % 4)}s` }}>
      <line x1={x} y1={y} x2={x} y2={y + length} stroke="#c9b48a" strokeWidth={0.6 * s} />
      {Array.from({ length: n }, (_, i) =>
        i % 2 === 0 ? (
          <Jasmine key={i} x={x} y={y + i * gap + gap / 2} s={0.62 * s} rotate={i * 23} />
        ) : (
          <Bud key={i} x={x} y={y + i * gap + gap / 2} s={0.7 * s} rotate={i % 4 === 1 ? 20 : -20} />
        ),
      )}
      {rose && <Rose x={x} y={y + length + 6 * s} r={6.5 * s} fill="url(#g-blush)" />}
    </g>
  )
}

/** Sample points along a quadratic Bezier for placing flowers on a swag. */
export function quadPoints(p0: [number, number], c: [number, number], p1: [number, number], n: number) {
  const pts: [number, number][] = []
  for (let i = 0; i <= n; i++) {
    const t = i / n
    const a = (1 - t) * (1 - t)
    const b = 2 * (1 - t) * t
    const d = t * t
    pts.push([a * p0[0] + b * c[0] + d * p1[0], a * p0[1] + b * c[1] + d * p1[1]])
  }
  return pts
}

/** A marigold toran (garland swags) across the top of a scene. viewBox width given. */
export function Toran({ width = 1200, swags = 5, depth = 70, r = 9, className = '' }: { width?: number; swags?: number; depth?: number; r?: number; className?: string }) {
  const seg = width / swags
  const flowers: ReactElement[] = []
  const strings: ReactElement[] = []
  for (let s = 0; s < swags; s++) {
    const x0 = s * seg
    const pts = quadPoints([x0, 6], [x0 + seg / 2, 6 + depth * 2], [x0 + seg, 6], Math.round(seg / (r * 1.5)))
    pts.forEach(([px, py], i) =>
      flowers.push(<Marigold key={`${s}-${i}`} x={px} y={py} r={r} fill={(i + s) % 3 === 0 ? 'url(#g-marigold-y)' : 'url(#g-marigold)'} />),
    )
    strings.push(<MarigoldString key={`str${s}`} x={x0 + seg} y={10} count={s % 2 ? 5 : 7} r={r * 0.8} sway={false} />)
  }
  return (
    <svg viewBox={`0 0 ${width} ${depth * 2 + r * 18}`} preserveAspectRatio="xMidYMin slice" className={className} aria-hidden="true" focusable="false">
      <MarigoldString x={0} y={10} count={7} r={r * 0.8} sway={false} />
      {strings}
      {flowers}
      <rect x="0" y="0" width={width} height="6" fill="url(#g-gold)" />
      {Array.from({ length: Math.round(width / 40) }, (_, i) => (
        <path key={i} d={`M${i * 40 + 8} 6 l12 0 l-6 10z`} fill="url(#g-gold)" opacity="0.9" />
      ))}
    </svg>
  )
}
