import { useCallback, useEffect, useState } from 'react'
import { ensureGsapRegistered, ScrollTrigger } from './animations/gsapConfig'
import { CustomCursor } from './components/CustomCursor'
import { Navbar } from './components/Navbar'
import { Preloader } from './components/Preloader'
import { ScrollProgress } from './components/ScrollProgress'
import { useLenis } from './hooks/useLenis'
import { useReducedMotion } from './hooks/useReducedMotion'
import { About } from './sections/About'
import { Contact } from './sections/Contact'
import { Footer } from './sections/Footer'
import { Hero } from './sections/Hero'
import { SelectedWork } from './sections/SelectedWork'

export function App() {
  const reducedMotion = useReducedMotion()
  const [preloaderDone, setPreloaderDone] = useState(false)
  const heroReady = preloaderDone || reducedMotion
  // Synchronize Lenis smooth scroll with GSAP ticker; disabled automatically on reduced motion
  const lenisRef = useLenis(!reducedMotion)

  useEffect(() => {
    ensureGsapRegistered()
    // Ensure ScrollTrigger positions stay accurate after webfonts settle
    const onFontsReady = () => ScrollTrigger.refresh()
    if (document.fonts?.ready) {
      document.fonts.ready.then(onFontsReady).catch(() => {})
    }
  }, [])

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true)
    window.requestAnimationFrame(() => ScrollTrigger.refresh())
  }, [])

  const scrollToSection = useCallback(
    (targetId: string) => {
      const target = document.getElementById(targetId)
      if (!target) return

      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(target, { offset: -20, duration: 0.9 })
      } else {
        target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' })
      }
    },
    [lenisRef, reducedMotion],
  )

  const handleBackToTop = useCallback(() => {
    if (lenisRef.current && !reducedMotion) {
      lenisRef.current.scrollTo(0, { duration: 0.95 })
    } else {
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })
    }
  }, [lenisRef, reducedMotion])

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Global ultra-subtle film grain texture */}
      <div aria-hidden="true" className="grain-overlay" />

      {!reducedMotion ? <Preloader onComplete={handlePreloaderComplete} /> : null}
      <ScrollProgress />
      <CustomCursor />

      <Navbar onNavigate={scrollToSection} />

      <main id="main-content">
        <Hero ready={heroReady} onExploreWork={() => scrollToSection('work')} />
        <SelectedWork />
        <About />
        <Contact />
      </main>

      <Footer onBackToTop={handleBackToTop} />
    </>
  )
}

export default App
