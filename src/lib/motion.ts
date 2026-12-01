import { gsap, ScrollTrigger, SplitText } from './gsap'

type Targets = gsap.TweenTarget

/** One easing language for the whole site: slow, silky, no bounce. */
export const EASE = {
  silk: 'power3.out',
  drift: 'power2.inOut',
  cinematic: 'expo.inOut',
  reveal: 'expo.out',
}

/** Hand-written "ink" effect for <ScriptName>: draw the outline, then let the gold fill flow in. */
export function inkWrite(targets: Targets, duration = 2.6) {
  const tl = gsap.timeline()
  tl.fromTo(
    targets,
    { strokeDasharray: 2600, strokeDashoffset: 2600, fillOpacity: 0, strokeOpacity: 1 },
    { strokeDashoffset: 0, duration, ease: 'power1.inOut' },
  )
  tl.to(targets, { fillOpacity: 1, duration: duration * 0.55, ease: 'power2.out' }, `-=${duration * 0.55}`)
  tl.to(targets, { strokeOpacity: 0, duration: 0.8, ease: 'power1.out' }, '-=0.3')
  return tl
}

/** Draws SVG paths that carry pathLength={1}. */
export function drawPaths(targets: Targets, vars: gsap.TweenVars = {}) {
  return gsap.fromTo(
    targets,
    { strokeDasharray: '1 1', strokeDashoffset: 1 },
    { strokeDashoffset: 0, duration: 2.2, ease: 'power2.inOut', stagger: 0.04, ...vars },
  )
}

/** Masked line-by-line text reveal, triggered on scroll. Re-splits on resize. */
export function revealLines(el: Element | null, opts: { trigger?: Element | null; start?: string; delay?: number; stagger?: number } = {}) {
  if (!el) return
  SplitText.create(el, {
    type: 'lines',
    mask: 'lines',
    linesClass: 'split-line',
    autoSplit: true,
    onSplit(self) {
      return gsap.from(self.lines, {
        yPercent: 110,
        opacity: 0,
        duration: 1.4,
        ease: EASE.reveal,
        stagger: opts.stagger ?? 0.12,
        delay: opts.delay ?? 0,
        scrollTrigger: { trigger: opts.trigger ?? el, start: opts.start ?? 'top 82%', once: true },
      })
    },
  })
}

/** Gentle fade-up for groups of elements, triggered on scroll. */
export function fadeUp(targets: Targets, trigger: Element | string | null, vars: gsap.TweenVars = {}, start = 'top 80%') {
  return gsap.from(targets, {
    y: 36,
    opacity: 0,
    duration: 1.4,
    ease: EASE.silk,
    stagger: 0.12,
    scrollTrigger: { trigger, start, once: true },
    ...vars,
  })
}

/** Mask reveal for photographs: the frame wipes open while the image settles. */
export function maskReveal(frame: Element, trigger: Element | null = frame) {
  const img = frame.querySelector('.photo-img')
  const tl = gsap.timeline({ scrollTrigger: { trigger, start: 'top 85%', once: true } })
  tl.fromTo(frame, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.8, ease: EASE.cinematic })
  if (img) tl.fromTo(img, { scale: 1.3 }, { scale: 1, duration: 2.4, ease: EASE.reveal }, 0)
  return tl
}

/**
 * Scroll-linked parallax, only where it is cheap and wanted: large screens,
 * motion allowed. Phones and tablets scroll natively with zero scroll-linked
 * work, so the page always tracks the finger exactly.
 * Moving pieces are promoted to their own GPU layer so they never repaint.
 */
export function desktopParallax(setup: () => void) {
  const mm = gsap.matchMedia()
  mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', setup)
  return mm
}
export const promote = (targets: gsap.TweenTarget) => gsap.set(targets, { willChange: 'transform', force3D: true })

export { gsap, ScrollTrigger }
