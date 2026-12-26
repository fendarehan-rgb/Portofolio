import { useEffect, useRef, useState } from 'react'
import type { ProjectItem } from '../../data/projects'

const LOAD_TIMEOUT = 8000

/**
 * The screenshot is always rendered; the live iframe fades in over it only after it loads.
 * Unreachable or slow sites therefore keep showing the image. A browser cannot detect an
 * X-Frame-Options refusal from outside, so such sites must use preview.type "image".
 */
export function ProjectPreview({ preview, name }: { preview: NonNullable<ProjectItem['preview']>; name: string }) {
  const boxRef = useRef<HTMLDivElement | null>(null)
  const [frame, setFrame] = useState<{ width: number; height: number; scale: number } | null>(null)
  const [state, setState] = useState<'idle' | 'loading' | 'ready' | 'failed'>('idle')
  const liveUrl = preview.type === 'live' ? preview.url : undefined

  // Render the site at a real viewport width, then scale it into the box.
  useEffect(() => {
    const box = boxRef.current
    if (!box || !liveUrl) return
    const resize = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      if (!width) return
      const virtualWidth = width < 600 ? 390 : 1280
      const scale = width / virtualWidth
      setFrame({ width: virtualWidth, height: height / scale, scale })
    })
    resize.observe(box)
    return () => resize.disconnect()
  }, [liveUrl])

  // Load only when close to the viewport, and only if the host answers at all.
  useEffect(() => {
    const box = boxRef.current
    if (!box || !liveUrl) return
    const controller = new AbortController()
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        near.disconnect()
        fetch(liveUrl, { mode: 'no-cors', signal: controller.signal })
          .then(() => setState('loading'))
          .catch(() => setState('failed'))
      },
      { rootMargin: '300px' },
    )
    near.observe(box)
    return () => {
      near.disconnect()
      controller.abort()
    }
  }, [liveUrl])

  useEffect(() => {
    if (state !== 'loading') return
    const timer = window.setTimeout(() => setState('failed'), LOAD_TIMEOUT)
    return () => window.clearTimeout(timer)
  }, [state])

  return (
    <div ref={boxRef} className="relative aspect-[4/5] overflow-hidden bg-[var(--surface)] sm:aspect-[16/10]">
      <picture>
        {preview.imageMobile ? <source media="(max-width: 639px)" srcSet={preview.imageMobile} /> : null}
        <img
          src={preview.image}
          alt={preview.alt}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-top"
        />
      </picture>
      {liveUrl && frame && (state === 'loading' || state === 'ready') ? (
        <iframe
          src={liveUrl}
          title={`Live preview of ${name}`}
          tabIndex={-1}
          sandbox="allow-scripts allow-same-origin"
          onLoad={() => setState('ready')}
          className="pointer-events-none absolute top-0 left-0 origin-top-left border-0 transition-opacity duration-[var(--motion-slow)]"
          style={{
            width: frame.width,
            height: frame.height,
            transform: `scale(${frame.scale})`,
            opacity: state === 'ready' ? 1 : 0,
          }}
        />
      ) : null}
    </div>
  )
}
