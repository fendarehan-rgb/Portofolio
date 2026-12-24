import { useEffect, useState } from 'react'

/**
 * Tracks the currently active section ID using scroll geometry rather than
 * intersection ratio alone — stays accurate across very tall editorial sections
 * such as Selected Work.
 */
export function useActiveSection(sectionIds: string[]): string {
  const [activeId, setActiveId] = useState<string>('')

  useEffect(() => {
    if (typeof window === 'undefined') return

    let ticking = false

    const computeActive = () => {
      ticking = false
      const scrollMarker = window.scrollY + window.innerHeight * 0.36
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40

      if (nearBottom && sectionIds.length > 0) {
        setActiveId(sectionIds[sectionIds.length - 1])
        return
      }

      let current = ''
      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (!el) continue
        if (el.offsetTop <= scrollMarker) {
          current = id
        }
      }

      setActiveId(current)
    }

    const onScroll = () => {
      if (!ticking) {
        ticking = true
        window.requestAnimationFrame(computeActive)
      }
    }

    computeActive()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [sectionIds])

  return activeId
}
