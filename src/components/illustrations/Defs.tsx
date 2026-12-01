/**
 * Shared SVG gradients referenced by every illustration via url(#id).
 * Rendered once at the app root. It is visually hidden but NOT display:none,
 * because some browsers drop gradients that live in an undisplayed SVG.
 */
export function SvgDefs() {
  return (
    <svg aria-hidden="true" focusable="false" width="0" height="0" style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }}>
      <defs>
        <linearGradient id="g-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8a6f3a" />
          <stop offset="0.3" stopColor="#c9a861" />
          <stop offset="0.5" stopColor="#f1dca4" />
          <stop offset="0.72" stopColor="#b99a5b" />
          <stop offset="1" stopColor="#7c6232" />
        </linearGradient>
        <linearGradient id="g-gold-soft" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#b99a5b" stopOpacity="0" />
          <stop offset="0.2" stopColor="#c9a861" />
          <stop offset="0.5" stopColor="#ecd59c" />
          <stop offset="0.8" stopColor="#c9a861" />
          <stop offset="1" stopColor="#b99a5b" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="g-brass" cx="0.38" cy="0.32" r="0.8">
          <stop offset="0" stopColor="#fff1c9" />
          <stop offset="0.28" stopColor="#e2c27d" />
          <stop offset="0.65" stopColor="#b48f4a" />
          <stop offset="1" stopColor="#6e5426" />
        </radialGradient>
        <linearGradient id="g-leaf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2f4a35" />
          <stop offset="0.55" stopColor="#4c6a4a" />
          <stop offset="1" stopColor="#7f9a6c" />
        </linearGradient>
        <linearGradient id="g-leaf-light" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5f7a3c" />
          <stop offset="1" stopColor="#a5bd72" />
        </linearGradient>
        <radialGradient id="g-rose" cx="0.45" cy="0.4" r="0.7">
          <stop offset="0" stopColor="#fffaf2" />
          <stop offset="0.6" stopColor="#f6e6da" />
          <stop offset="1" stopColor="#e6cbb9" />
        </radialGradient>
        <radialGradient id="g-blush" cx="0.45" cy="0.4" r="0.7">
          <stop offset="0" stopColor="#fdf1ec" />
          <stop offset="0.6" stopColor="#f1d4ca" />
          <stop offset="1" stopColor="#d9aea1" />
        </radialGradient>
        <radialGradient id="g-marigold" cx="0.45" cy="0.4" r="0.65">
          <stop offset="0" stopColor="#ffd86b" />
          <stop offset="0.55" stopColor="#f3a933" />
          <stop offset="1" stopColor="#d9761a" />
        </radialGradient>
        <radialGradient id="g-marigold-y" cx="0.45" cy="0.4" r="0.65">
          <stop offset="0" stopColor="#fff0a8" />
          <stop offset="0.6" stopColor="#f6cf4a" />
          <stop offset="1" stopColor="#e0a82a" />
        </radialGradient>
        <radialGradient id="g-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffe4a3" stopOpacity="0.9" />
          <stop offset="0.4" stopColor="#f4c56f" stopOpacity="0.35" />
          <stop offset="1" stopColor="#f4c56f" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="g-flame" cx="0.5" cy="0.7" r="0.6">
          <stop offset="0" stopColor="#fffbe8" />
          <stop offset="0.35" stopColor="#ffd56b" />
          <stop offset="0.75" stopColor="#f08a24" />
          <stop offset="1" stopColor="#d2541a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="g-ivory-fabric" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fffdf8" />
          <stop offset="1" stopColor="#efe2cb" />
        </linearGradient>
        <linearGradient id="g-yellow-fabric" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff2b8" />
          <stop offset="1" stopColor="#f0cf63" />
        </linearGradient>
        <linearGradient id="g-drape-l" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0" stopColor="#fffaf0" stopOpacity="0.95" />
          <stop offset="0.45" stopColor="#f6ead2" stopOpacity="0.55" />
          <stop offset="1" stopColor="#f6ead2" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="g-drape-r" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fffaf0" stopOpacity="0.95" />
          <stop offset="0.45" stopColor="#f6ead2" stopOpacity="0.55" />
          <stop offset="1" stopColor="#f6ead2" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="g-pillar" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#e6d4b2" />
          <stop offset="0.35" stopColor="#fbf3e2" />
          <stop offset="0.7" stopColor="#efe1c6" />
          <stop offset="1" stopColor="#d4bd92" />
        </linearGradient>
        <linearGradient id="g-gold-script" x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0" stopColor="#7c6232" />
          <stop offset="0.35" stopColor="#a8884a" />
          <stop offset="0.55" stopColor="#c9a861" />
          <stop offset="1" stopColor="#7c6232" />
        </linearGradient>
        <linearGradient id="g-gold-script-light" x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0" stopColor="#c9a861" />
          <stop offset="0.45" stopColor="#f6e3b0" />
          <stop offset="1" stopColor="#c9a861" />
        </linearGradient>
        <radialGradient id="g-turmeric" cx="0.45" cy="0.4" r="0.7">
          <stop offset="0" stopColor="#ffd84d" />
          <stop offset="0.6" stopColor="#f4b222" />
          <stop offset="1" stopColor="#d98510" />
        </radialGradient>
        <linearGradient id="g-dholak" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8a3a3f" />
          <stop offset="0.45" stopColor="#5e1f2b" />
          <stop offset="1" stopColor="#3a1019" />
        </linearGradient>
        <radialGradient id="g-bulb" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffe9b0" stopOpacity="0.95" />
          <stop offset="0.35" stopColor="#ffc96b" stopOpacity="0.45" />
          <stop offset="1" stopColor="#ffb347" stopOpacity="0" />
        </radialGradient>
        {/* Reusable flowers: drawn once, referenced with <use> everywhere (keeps the page light). */}
        <g id="sym-jasmine">
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx="0" cy="-4.6" rx="2.3" ry="4.6" transform={`rotate(${a})`} fill="#fffdf8" stroke="#e2d4ba" strokeWidth="0.4" />
          ))}
          <circle r="1.5" fill="#ecd38a" />
        </g>
        {(['rose', 'rose-blush'] as const).map((id) => (
          <g id={`sym-${id}`} key={id}>
            <circle r="10" fill={id === 'rose' ? 'url(#g-rose)' : 'url(#g-blush)'} />
            <path
              d="M-9 1.5 C-8.2 7.2 -2.5 10 3.8 9.1 M-7 3 C-8 -4 -2 -8.2 3.2 -7.2 C8 -6.2 9.2 0 6.2 4.2 M-4.2 4.2 C-6.2 -1 -2.2 -5.2 2.1 -4.6 C5.6 -4.1 6.1 0 3.6 2.6 M-1.6 2.3 C-3 0 -1 -2.6 1.2 -2.1 C3 -1.6 2.6 0.8 1 1.4 M5 7.2 C8 5.5 9.6 2 9.4 -1.6"
              fill="none"
              stroke="#c9a593"
              strokeLinecap="round"
              strokeWidth="0.65"
            />
          </g>
        ))}
        {(['marigold', 'marigold-y'] as const).map((id) => (
          <g id={`sym-${id}`} key={id} fill={`url(#g-${id})`} stroke="#b4600f" strokeOpacity="0.27" strokeWidth="0.4">
            {Array.from({ length: 12 }, (_, i) => (i / 12) * Math.PI * 2).map((a, i) => (
              <circle key={`o${i}`} cx={(Math.cos(a) * 6.6).toFixed(2)} cy={(Math.sin(a) * 6.6).toFixed(2)} r="4" />
            ))}
            {Array.from({ length: 8 }, (_, i) => (i / 8) * Math.PI * 2 + 0.3).map((a, i) => (
              <circle key={`i${i}`} cx={(Math.cos(a) * 3.4).toFixed(2)} cy={(Math.sin(a) * 3.4).toFixed(2)} r="3.2" />
            ))}
            <circle r="2.8" stroke="none" />
          </g>
        ))}
        <linearGradient id="g-crystal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="1" stopColor="#d6b779" stopOpacity="0.6" />
        </linearGradient>
      </defs>
    </svg>
  )
}
