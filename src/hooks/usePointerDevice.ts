import { useEffect, useState } from 'react'

/**
 * Returns true only on fine-pointer desktop devices supporting hover.
 * Used to guard custom cursor and magnetic button effects on touch screens.
 */
export function usePointerDevice(): boolean {
  const [isPointer, setIsPointer] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false
    return window.matchMedia('(hover: hover) and (pointer: fine)').matches
  })

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    const media = window.matchMedia('(hover: hover) and (pointer: fine)')
    const onChange = (event: MediaQueryListEvent) => setIsPointer(event.matches)
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  return isPointer
}
