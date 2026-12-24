import { useRef, type ButtonHTMLAttributes, type AnchorHTMLAttributes, type ReactNode } from 'react'
import { useGSAP } from '@gsap/react'
import { ensureGsapRegistered, gsap } from '../animations/gsapConfig'
import { motion } from '../config/motion'
import { usePointerDevice } from '../hooks/usePointerDevice'
import { useReducedMotion } from '../hooks/useReducedMotion'

type CommonProps = {
  children: ReactNode
  className?: string
  strength?: number
  maxOffset?: number
  cursorLabel?: string
}

type ButtonProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined
  }

type LinkProps = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string
  }

type MagneticButtonProps = ButtonProps | LinkProps

/**
 * Tactile magnetic wrapper for primary CTAs.
 * Active strictly on fine-pointer desktop devices when reduced motion is off.
 * Keeps displacement subtle (default max 16px) and returns smoothly with elastic settle.
 */
export function MagneticButton(props: MagneticButtonProps) {
  const {
    children,
    className = '',
    strength = motion.magnetic.strength,
    maxOffset = motion.magnetic.maxOffset,
    cursorLabel,
    ...rest
  } = props

  const elRef = useRef<HTMLElement | null>(null)
  const isPointer = usePointerDevice()
  const reducedMotion = useReducedMotion()
  const isMagneticActive = isPointer && !reducedMotion

  useGSAP(
    () => {
      const el = elRef.current
      if (!el || !isMagneticActive) return

      ensureGsapRegistered()

      const xTo = gsap.quickTo(el, 'x', {
        duration: motion.duration.normal,
        ease: motion.ease.smooth,
      })
      const yTo = gsap.quickTo(el, 'y', {
        duration: motion.duration.normal,
        ease: motion.ease.smooth,
      })

      const clamp = (value: number, limit: number) => Math.max(-limit, Math.min(limit, value))

      const handleMove = (e: PointerEvent) => {
        const rect = el.getBoundingClientRect()
        const relX = e.clientX - (rect.left + rect.width / 2)
        const relY = e.clientY - (rect.top + rect.height / 2)
        xTo(clamp(relX * strength, maxOffset))
        yTo(clamp(relY * strength, maxOffset))
      }

      const handleLeave = () => {
        gsap.to(el, {
          x: 0,
          y: 0,
          duration: motion.duration.slow,
          ease: motion.ease.magneticReturn,
          overwrite: 'auto',
        })
      }

      el.addEventListener('pointermove', handleMove)
      el.addEventListener('pointerleave', handleLeave)

      return () => {
        el.removeEventListener('pointermove', handleMove)
        el.removeEventListener('pointerleave', handleLeave)
        gsap.set(el, { x: 0, y: 0 })
      }
    },
    { scope: elRef, dependencies: [isMagneticActive, strength, maxOffset] },
  )

  const commonAttrs = {
    className: `inline-flex items-center justify-center ${className}`,
    'data-cursor': cursorLabel,
  }

  if ('href' in props && props.href !== undefined) {
    const { href, ...linkRest } = rest as AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }
    return (
      <a
        ref={(node) => {
          elRef.current = node
        }}
        href={href}
        {...commonAttrs}
        {...linkRest}
      >
        {children}
      </a>
    )
  }

  return (
    <button
      ref={(node) => {
        elRef.current = node
      }}
      type={(rest as ButtonHTMLAttributes<HTMLButtonElement>).type ?? 'button'}
      {...commonAttrs}
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  )
}
