import Lenis from 'lenis'
import { useEffect, useRef } from 'react'
import { ensureGsapRegistered, gsap, ScrollTrigger } from '../animations/gsapConfig'
import { motion } from '../config/motion'

/**
 * Initializes Lenis smooth scrolling synchronized to GSAP's ticker and ScrollTrigger.
 * Automatically disabled when `enabled` is false (e.g. prefers-reduced-motion).
 */
export function useLenis(enabled: boolean) {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') {
      lenisRef.current?.destroy()
      lenisRef.current = null
      return
    }

    ensureGsapRegistered()

    const lenis = new Lenis({
      lerp: motion.scroll.lenisLerp,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
    })

    lenisRef.current = lenis

    const onScroll = () => {
      ScrollTrigger.update()
    }

    const onTick = (time: number) => {
      lenis.raf(time * 1000)
    }

    lenis.on('scroll', onScroll)
    gsap.ticker.add(onTick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      lenis.off('scroll', onScroll)
      gsap.ticker.remove(onTick)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [enabled])

  return lenisRef
}
