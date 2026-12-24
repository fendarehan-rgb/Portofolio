import { gsap } from 'gsap'
import { Flip } from 'gsap/Flip'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

let registered = false

/**
 * Registers GSAP plugins exactly once in browser environments.
 * GSAP 3.13+ bundles ScrollTrigger, Flip, and SplitText directly.
 */
export function ensureGsapRegistered() {
  if (typeof window === 'undefined' || registered) return
  gsap.registerPlugin(ScrollTrigger, Flip, SplitText)
  gsap.config({ nullTargetWarn: false })
  registered = true
}

export { gsap, ScrollTrigger, Flip, SplitText }
