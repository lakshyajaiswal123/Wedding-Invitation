import { Suspense, lazy, useCallback, useEffect, useState } from 'react'
import { LenisProvider, useLenis } from './hooks/useLenis'
import { ScrollTrigger } from './lib/gsap'
import { SvgDefs } from './components/illustrations/Defs'
import { IntroScreen } from './components/IntroScreen/IntroScreen'
import { Hero } from './components/Hero/Hero'
import { MusicPlayer } from './components/MusicPlayer/MusicPlayer'

const Sections = lazy(() => import('./Sections'))

/** Pause decorative CSS loops in sections that are well off screen. */
function usePauseOffscreen(active: boolean) {
  useEffect(() => {
    if (!active) return
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle('is-idle', !e.isIntersecting)),
      { rootMargin: '25% 0px' },
    )
    document.querySelectorAll('main > section, main > footer').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [active])
}

/**
 * Let the browser skip all rendering work for sections far from the screen
 * (`content-visibility: auto`). Each section's real height is measured first and
 * locked in, so the page length and every scroll trigger stay exactly where they
 * were. Re-measured after resizes.
 */
function useSkipOffscreenRendering(active: boolean) {
  useEffect(() => {
    if (!active || !CSS.supports('content-visibility', 'auto')) return
    const sections = () => Array.from(document.querySelectorAll<HTMLElement>('main > section, main > footer'))
    const apply = () => {
      const els = sections()
      els.forEach((el) => (el.style.contentVisibility = 'visible'))
      // contain-intrinsic-size is the CONTENT height — padding is added on top of it,
      // so subtract padding/borders or skipped sections would be too tall and the
      // page would jump as they render.
      const heights = els.map((el) => {
        const cs = getComputedStyle(el)
        const extra = ['paddingTop', 'paddingBottom', 'borderTopWidth', 'borderBottomWidth'].reduce(
          (sum, k) => sum + parseFloat(cs[k as 'paddingTop']),
          0,
        )
        return el.getBoundingClientRect().height - extra
      })
      els.forEach((el, i) => {
        el.style.containIntrinsicSize = `auto ${heights[i]}px`
        el.style.contentVisibility = 'auto'
      })
    }
    apply()
    let t = 0
    let lastW = window.innerWidth
    const onResize = () => {
      if (window.innerWidth === lastW) return // ignore mobile URL-bar height changes
      lastW = window.innerWidth
      window.clearTimeout(t)
      t = window.setTimeout(() => {
        apply()
        ScrollTrigger.refresh()
      }, 250)
    }
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('resize', onResize)
      window.clearTimeout(t)
      sections().forEach((el) => {
        el.style.contentVisibility = ''
        el.style.containIntrinsicSize = ''
      })
    }
  }, [active])
}

function Experience() {
  const { start, scrollTo } = useLenis()
  const [opened, setOpened] = useState(false)
  const [introGone, setIntroGone] = useState(false)
  const [sectionsReady, setSectionsReady] = useState(false)

  // Hold the page still (and at the top) until the invitation is opened.
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
    document.documentElement.classList.add('is-locked')
  }, [])

  usePauseOffscreen(sectionsReady && introGone)
  const [settled, setSettled] = useState(false)
  useSkipOffscreenRendering(settled)

  const handleSectionsReady = useCallback(() => setSectionsReady(true), [])
  const handleOpen = useCallback(() => setOpened(true), [])
  const handleDone = useCallback(() => {
    document.documentElement.classList.remove('is-locked')
    setIntroGone(true)
    start()
    // Layout is final now — let every ScrollTrigger measure once more, then
    // allow off-screen sections to skip rendering.
    requestAnimationFrame(() => {
      ScrollTrigger.refresh()
      setSettled(true)
    })
    if (location.hash) window.setTimeout(() => scrollTo(location.hash), 300)
  }, [start, scrollTo])

  return (
    <>
      <SvgDefs />
      <a
        href="#families"
        className="sr-only z-[90] rounded-full bg-navy px-5 py-3 text-ivory focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to invitation
      </a>
      {!introGone && <IntroScreen canStart={sectionsReady} onOpen={handleOpen} onDone={handleDone} />}
      <MusicPlayer visible={opened} />
      <main inert={!introGone} aria-hidden={!introGone ? true : undefined}>
        <Hero opened={opened} />
        <Suspense fallback={null}>
          <Sections onReady={handleSectionsReady} />
        </Suspense>
      </main>
    </>
  )
}

export default function App() {
  return (
    <LenisProvider>
      <Experience />
    </LenisProvider>
  )
}
