import { useEffect, useRef } from 'react'
import { ensureGsapRegistered, gsap } from '../animations/gsapConfig'
import { useReducedMotion } from '../hooks/useReducedMotion'

/**
 * Minimal 1px scroll progress rule at the top edge of the viewport.
 * Animates exclusively via GPU-composited transform: scaleX.
 */
export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement | null>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const bar = barRef.current
    if (!bar || reducedMotion) return

    ensureGsapRegistered()

    const tween = gsap.fromTo(
      bar,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          start: 0,
          end: 'max',
          scrub: 0.25,
        },
      },
    )

    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [reducedMotion])

  if (reducedMotion) return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2px] bg-transparent"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-[var(--accent)] opacity-85"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  )
}
