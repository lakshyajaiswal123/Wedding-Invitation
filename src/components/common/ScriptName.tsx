interface Props {
  text: string
  className?: string
  /** Use the light gold foil (for dark backgrounds). */
  light?: boolean
  /** Hide from assistive tech when the name is already announced elsewhere. */
  decorative?: boolean
}

/**
 * A name set in calligraphy as SVG text, so it can be "inked" — the outline is
 * drawn with a moving stroke, then the gold fill flows in (see inkWrite()).
 */
export function ScriptName({ text, className = '', light = false, decorative = false }: Props) {
  const fs = 160
  const width = Math.round(text.length * fs * 0.5 + fs * 0.5)
  const height = Math.round(fs * 1.3)
  const fill = light ? 'url(#g-gold-script-light)' : 'url(#g-gold-script)'
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={`script-svg block overflow-visible ${className}`}
      role={decorative ? undefined : 'img'}
      aria-hidden={decorative ? true : undefined}
      aria-label={decorative ? undefined : text}
    >
      <text
        className="script-text"
        x="50%"
        y={fs * 0.92}
        textAnchor="middle"
        fontFamily="'Great Vibes', cursive"
        fontSize={fs}
        fill={fill}
        stroke={light ? '#e9d29a' : '#a88a4e'}
        strokeWidth="1.2"
        strokeLinejoin="round"
      >
        {text}
      </text>
    </svg>
  )
}
