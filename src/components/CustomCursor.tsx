import { useEffect, useRef, useState } from 'react'
import { ensureGsapRegistered, gsap } from '../animations/gsapConfig'
import { motion } from '../config/motion'
import { usePointerDevice } from '../hooks/usePointerDevice'
import { useReducedMotion } from '../hooks/useReducedMotion'

/**
 * Optional contextual cursor indicator for fine-pointer desktop devices.
 * Native cursor remains preserved for usability and accessibility.
 * Shows contextual labels (e.g. "VIEW", "COPY") on elements marked with `data-cursor`.
 */
export function CustomCursor() {
  const isPointer = usePointerDevice()
  const reducedMotion = useReducedMotion()
  const active = isPointer && !reducedMotion

  const dotRef = useRef<HTMLDivElement | null>(null)
  const [label, setLabel] = useState<string>('')
  const [visible, setVisible] = useState<boolean>(false)
  const [expanded, setExpanded] = useState<boolean>(false)

  useEffect(() => {
    if (!active) return
    const dot = dotRef.current
    if (!dot) return

    ensureGsapRegistered()

    const xTo = gsap.quickTo(dot, 'x', {
      duration: motion.duration.fast,
      ease: motion.ease.smooth,
    })
    const yTo = gsap.quickTo(dot, 'y', {
      duration: motion.duration.fast,
      ease: motion.ease.smooth,
    })

    const onMove = (e: PointerEvent) => {
      setVisible(true)
      xTo(e.clientX)
      yTo(e.clientY)

      const target = e.target as HTMLElement | null
      if (!target) {
        setLabel('')
        setExpanded(false)
        return
      }

      const cursorEl = target.closest<HTMLElement>('[data-cursor]')
      const cursorText = cursorEl?.getAttribute('data-cursor') || ''
      if (cursorText) {
        setLabel(cursorText)
        setExpanded(true)
        return
      }

      const interactive = target.closest('a, button, input, textarea, [role="button"]')
      setLabel('')
      setExpanded(Boolean(interactive))
    }

    const onLeaveWindow = () => setVisible(false)

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeaveWindow)

    return () => {
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeaveWindow)
    }
  }, [active])

  if (!active) return null

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[90] -translate-x-1/2 -translate-y-1/2 will-change-transform"
      style={{ opacity: visible ? 1 : 0, transition: 'opacity 200ms ease' }}
    >
      <div
        className={`flex items-center justify-center rounded-full border transition-[width,height,background-color,border-color,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          label
            ? 'h-14 w-14 border-[var(--accent)] bg-[var(--accent)] text-[#0b0b0a]'
            : expanded
              ? 'h-8 w-8 border-[var(--ink)]/55 bg-transparent'
              : 'h-2.5 w-2.5 border-transparent bg-[var(--ink)]/80'
        }`}
      >
        {label ? (
          <span className="text-[10px] font-semibold tracking-[0.12em] uppercase">{label}</span>
        ) : null}
      </div>
    </div>
  )
}
