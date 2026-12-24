import { useEffect, useRef } from 'react'
import { usePointerDevice } from '../hooks/usePointerDevice'
import { useReducedMotion } from '../hooks/useReducedMotion'

/**
 * Lightweight atmospheric Canvas 2D hero background.
 * Renders subtle architectural light sweeps & hairline horizon planes on obsidian.
 * - Zero heavy WebGL / Three.js payload
 * - Auto-pauses via IntersectionObserver when scrolled off-screen
 * - Respects prefers-reduced-motion and caps DPR at 1.5 for steady 60fps
 * - Falls back gracefully to a static tonal vignette if Canvas is unavailable
 */
export function HeroBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const reducedMotion = useReducedMotion()
  const isPointer = usePointerDevice()

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container || reducedMotion) return

    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return

    let width = 0
    let height = 0
    let rafId = 0
    let isVisible = true
    let pointerX = 0.68
    let pointerY = 0.36
    let targetX = 0.68
    let targetY = 0.36
    let time = 0

    const resize = () => {
      const rect = container.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      width = Math.max(1, rect.width)
      height = Math.max(1, rect.height)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const onPointerMove = (e: PointerEvent) => {
      if (!isPointer) return
      targetX = e.clientX / Math.max(1, window.innerWidth)
      targetY = e.clientY / Math.max(1, window.innerHeight)
    }

    const renderFrame = () => {
      if (!isVisible) {
        rafId = 0
        return
      }

      time += 0.0045
      pointerX += (targetX - pointerX) * 0.035
      pointerY += (targetY - pointerY) * 0.035

      ctx.clearRect(0, 0, width, height)

      // Subtle architectural light wash (extremely restrained, zero neon blobs)
      const lightX = width * (0.62 + (pointerX - 0.5) * 0.22 + Math.sin(time * 0.7) * 0.03)
      const lightY = height * (0.4 + (pointerY - 0.5) * 0.16 + Math.cos(time * 0.5) * 0.025)
      const radius = Math.max(width, height) * 0.58

      const warmWash = ctx.createRadialGradient(lightX, lightY, 0, lightX, lightY, radius)
      warmWash.addColorStop(0, 'rgba(217, 93, 57, 0.095)')
      warmWash.addColorStop(0.38, 'rgba(241, 238, 230, 0.035)')
      warmWash.addColorStop(1, 'rgba(11, 11, 10, 0)')

      ctx.fillStyle = warmWash
      ctx.fillRect(0, 0, width, height)

      // Three calm architectural contour planes (thin, low-contrast, moving slowly)
      const lines = width < 768 ? 5 : 8
      ctx.lineWidth = 1

      for (let i = 0; i < lines; i++) {
        const progress = i / (lines - 1)
        const baseY = height * (0.28 + progress * 0.56)
        const alpha = 0.028 + (1 - Math.abs(progress - 0.5) * 2) * 0.035

        ctx.strokeStyle = `rgba(241, 238, 230, ${alpha.toFixed(3)})`
        ctx.beginPath()

        const step = width < 768 ? 48 : 36
        for (let x = 0; x <= width + step; x += step) {
          const normX = x / Math.max(1, width)
          const wave =
            Math.sin(normX * Math.PI * 1.35 + time * 1.1 + i * 0.45) * 14 +
            (pointerY - 0.5) * 28 * Math.sin(normX * Math.PI)
          const y = baseY + wave * (0.6 + progress * 0.65)
          if (x === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.stroke()
      }

      // Single crisp vertical architectural slit accent echoing project-01 visual language
      const slitX = Math.round(width * (width < 768 ? 0.84 : 0.76 + (pointerX - 0.5) * 0.04)) + 0.5
      const slitGrad = ctx.createLinearGradient(slitX, height * 0.14, slitX, height * 0.88)
      slitGrad.addColorStop(0, 'rgba(217, 93, 57, 0)')
      slitGrad.addColorStop(0.5, 'rgba(217, 93, 57, 0.28)')
      slitGrad.addColorStop(1, 'rgba(217, 93, 57, 0)')

      ctx.strokeStyle = slitGrad
      ctx.beginPath()
      ctx.moveTo(slitX, height * 0.14)
      ctx.lineTo(slitX, height * 0.88)
      ctx.stroke()

      rafId = window.requestAnimationFrame(renderFrame)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        isVisible = Boolean(entry?.isIntersecting)
        if (isVisible && !rafId) {
          rafId = window.requestAnimationFrame(renderFrame)
        }
      },
      { threshold: 0.02 },
    )

    resize()
    observer.observe(container)
    window.addEventListener('resize', resize, { passive: true })
    if (isPointer) window.addEventListener('pointermove', onPointerMove, { passive: true })

    rafId = window.requestAnimationFrame(renderFrame)

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      observer.disconnect()
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointerMove)
    }
  }, [isPointer, reducedMotion])

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Static architectural fallback lighting for reduced motion / no-canvas / initial paint */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 55% at 72% 38%, rgba(217, 93, 57, 0.075) 0%, rgba(241, 238, 230, 0.02) 40%, rgba(11, 11, 10, 0) 78%)',
        }}
      />
      {!reducedMotion ? <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" /> : null}
      {/* Subtle bottom vignette blending hero smoothly into Selected Work */}
      <div
        className="absolute inset-x-0 bottom-0 h-44"
        style={{
          background: 'linear-gradient(to bottom, rgba(11, 11, 10, 0) 0%, var(--bg) 100%)',
        }}
      />
    </div>
  )
}
