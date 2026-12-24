/**
 * Safely invokes the View Transitions API when supported and motion is allowed.
 * Falls back immediately to a synchronous state update.
 */
export function withViewTransition(callback: () => void, reducedMotion = false) {
  if (typeof document === 'undefined' || reducedMotion) {
    callback()
    return
  }

  const doc = document as Document & {
    startViewTransition?: (cb: () => void) => { finished: Promise<void> }
  }

  if (typeof doc.startViewTransition === 'function') {
    doc.startViewTransition(callback)
  } else {
    callback()
  }
}
