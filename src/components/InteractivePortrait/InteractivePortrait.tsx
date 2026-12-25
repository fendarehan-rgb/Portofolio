import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import './styles.css'

interface InteractivePortraitProps {
  normalSrc: string
  alternateSrc: string
  alt: string
}

/**
 * Two stacked photos; a soft radial CSS mask opens the top one around the pointer.
 * The rAF loop only runs while the mask is still moving.
 */
export function InteractivePortrait({ normalSrc, alternateSrc, alt }: InteractivePortraitProps) {
  const frameRef = useRef<HTMLDivElement | null>(null)
  const reducedMotion = useReducedMotion()
  const [showAll, setShowAll] = useState(false)

  useEffect(() => {
    const frame = frameRef.current
    if (!frame) return

    const current = { x: 0, y: 0, r: 0 }
    const target = { x: 0, y: 0, r: 0 }
    let raf = 0

    const tick = () => {
      const ease = reducedMotion ? 1 : 0.22
      current.x += (target.x - current.x) * ease
      current.y += (target.y - current.y) * ease
      current.r += (target.r - current.r) * (reducedMotion ? 1 : 0.14)

      const settled =
        Math.abs(target.x - current.x) < 0.5 &&
        Math.abs(target.y - current.y) < 0.5 &&
        Math.abs(target.r - current.r) < 0.5
      if (settled) Object.assign(current, target)

      frame.style.setProperty('--reveal-x', `${current.x}px`)
      frame.style.setProperty('--reveal-y', `${current.y}px`)
      frame.style.setProperty('--reveal-r', `${current.r}px`)
      frame.toggleAttribute('data-revealing', current.r > 0)

      raf = settled ? 0 : requestAnimationFrame(tick)
    }

    const wake = () => {
      if (!raf) raf = requestAnimationFrame(tick)
    }

    const move = (e: PointerEvent) => {
      const rect = frame.getBoundingClientRect()
      target.x = e.clientX - rect.left
      target.y = e.clientY - rect.top
      target.r = Math.max(70, rect.width * (e.pointerType === 'touch' ? 0.32 : 0.26))
      // Start the reveal where the pointer is, not at the last exit point.
      if (current.r < 1) {
        current.x = target.x
        current.y = target.y
      }
      wake()
    }

    const hide = () => {
      target.r = 0
      wake()
    }

    const release = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') hide()
    }

    frame.addEventListener('pointerenter', move)
    frame.addEventListener('pointerdown', move)
    frame.addEventListener('pointermove', move, { passive: true })
    frame.addEventListener('pointerleave', hide)
    frame.addEventListener('pointercancel', hide)
    frame.addEventListener('pointerup', release)

    return () => {
      cancelAnimationFrame(raf)
      frame.removeEventListener('pointerenter', move)
      frame.removeEventListener('pointerdown', move)
      frame.removeEventListener('pointermove', move)
      frame.removeEventListener('pointerleave', hide)
      frame.removeEventListener('pointercancel', hide)
      frame.removeEventListener('pointerup', release)
    }
  }, [reducedMotion])

  return (
    <figure className="space-y-3">
      <div ref={frameRef} className="portrait-frame" data-show-all={showAll || undefined}>
        <img src={normalSrc} alt={alt} width={1200} height={1500} loading="lazy" decoding="async" draggable={false} />
        <img
          className="portrait-alternate"
          src={alternateSrc}
          alt=""
          aria-hidden="true"
          width={1200}
          height={1500}
          loading="lazy"
          decoding="async"
          draggable={false}
        />
      </div>
      <figcaption className="flex items-center justify-between gap-4">
        <span className="meta-label">Hover or touch to reveal</span>
        {/* Keyboard and non-pointer access to the second photo */}
        <button
          type="button"
          aria-pressed={showAll}
          onClick={() => setShowAll((v) => !v)}
          className="editorial-link min-h-[44px] cursor-pointer text-[0.82rem] font-medium text-[var(--ink-secondary)] hover:text-[var(--ink)]"
        >
          {showAll ? 'Original photo' : 'Alternate photo'}
        </button>
      </figcaption>
    </figure>
  )
}
