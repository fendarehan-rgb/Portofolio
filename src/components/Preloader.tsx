import { useEffect, useRef, useState } from 'react'
import { ensureGsapRegistered, gsap } from '../animations/gsapConfig'
import { motion } from '../config/motion'
import { site } from '../data/site'
import { useReducedMotion } from '../hooks/useReducedMotion'

interface PreloaderProps {
  onComplete: () => void
}

/**
 * Brief branded preloader (target ~600ms–950ms).
 * Uses numeric progress + hairline bar + clip-path lift curtain.
 * Immediately exits on reduced motion so users are never delayed.
 */
export function Preloader({ onComplete }: PreloaderProps) {
  const reducedMotion = useReducedMotion()
  const overlayRef = useRef<HTMLDivElement | null>(null)
  const barRef = useRef<HTMLDivElement | null>(null)
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (reducedMotion) return

    ensureGsapRegistered()

    const counter = { value: 0 }
    const startTime = performance.now()
    let finished = false

    const tl = gsap.timeline()

    tl.to(counter, {
      value: 100,
      duration: motion.duration.preloaderMin,
      ease: motion.ease.exit,
      onUpdate: () => {
        const rounded = Math.round(counter.value)
        setProgress(rounded)
        if (barRef.current) {
          barRef.current.style.transform = `scaleX(${counter.value / 100})`
        }
      },
      onComplete: () => {
        if (finished) return
        finished = true
        const elapsed = (performance.now() - startTime) / 1000
        const minHold = Math.max(0, 0.62 - elapsed)

        gsap.to(overlayRef.current, {
          clipPath: 'inset(0% 0% 100% 0%)',
          duration: motion.duration.slow,
          delay: minHold,
          ease: motion.ease.exit,
          onStart: () => {
            // Release hero reveal slightly before curtain clears for seamless continuity
            window.setTimeout(onComplete, 120)
          },
          onComplete: () => {
            setDone(true)
          },
        })
      },
    })

    // Hard safety cap so preloader can never trap a user
    const safetyTimer = window.setTimeout(() => {
      if (!finished) {
        finished = true
        setDone(true)
        onComplete()
      }
    }, motion.duration.preloaderMax * 1000 + 600)

    return () => {
      tl.kill()
      window.clearTimeout(safetyTimer)
    }
  }, [onComplete, reducedMotion])

  if (done || reducedMotion) return null

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-[var(--bg)] px-[var(--gutter)] py-8 text-[var(--ink)]"
      style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
    >
      <div className="flex items-center justify-between">
        <span className="font-[var(--font-display)] text-sm font-medium tracking-[0.04em]">
          {site.name}
        </span>
        <span className="meta-label">Portfolio</span>
      </div>

      <div className="flex items-end justify-between gap-6">
        <span className="meta-label text-[var(--ink-secondary)]">Loading</span>
        <span className="font-[var(--font-display)] text-[clamp(3.25rem,10vw,6.5rem)] leading-none font-medium tracking-[-0.04em] tabular-nums">
          {String(progress).padStart(2, '0')}
        </span>
      </div>

      <div className="relative h-[1px] w-full overflow-hidden bg-[var(--line)]">
        <div
          ref={barRef}
          className="h-full w-full origin-left bg-[var(--accent)] will-change-transform"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>
    </div>
  )
}
