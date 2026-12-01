import { useLayoutEffect, type RefObject } from 'react'
import { gsap, prefersReducedMotion } from '../lib/gsap'

/**
 * Runs GSAP setup scoped to a container and reverts everything (tweens,
 * ScrollTriggers, SplitText) on unmount. The callback receives whether the
 * visitor prefers reduced motion so each section can choose a calm fallback.
 */
export function useGsap(
  scope: RefObject<HTMLElement | null>,
  setup: (ctx: { reduced: boolean; root: HTMLElement }) => void | (() => void),
  deps: unknown[] = [],
) {
  useLayoutEffect(() => {
    const root = scope.current
    if (!root) return
    let cleanup: void | (() => void)
    const ctx = gsap.context(() => {
      cleanup = setup({ reduced: prefersReducedMotion(), root })
    }, root)
    return () => {
      if (typeof cleanup === 'function') cleanup()
      ctx.revert()
    }
  }, deps)
}
