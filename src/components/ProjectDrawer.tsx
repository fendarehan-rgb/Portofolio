import { useEffect, useRef } from 'react'
import type { ProjectItem } from '../data/projects'
import { ArrowLeft, ArrowRight, ArrowUpRight, CloseIcon } from './Icons'

interface ProjectDrawerProps {
  project: ProjectItem | null
  onClose: () => void
  onNavigateProject: (direction: 'prev' | 'next') => void
}

/**
 * Editorial case note overlay drawer.
 * Uses CSS View Transitions API (`view-transition-name: project-drawer`) when active,
 * supports keyboard Escape, ArrowLeft/ArrowRight navigation, and locks body scroll.
 */
export function ProjectDrawer({ project, onClose, onNavigateProject }: ProjectDrawerProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null)

  useEffect(() => {
    if (!project) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    // Move keyboard focus safely inside drawer on open
    window.requestAnimationFrame(() => closeBtnRef.current?.focus())

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNavigateProject('next')
      if (e.key === 'ArrowLeft') onNavigateProject('prev')
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [project, onClose, onNavigateProject])

  if (!project) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-drawer-title"
      className="fixed inset-0 z-[80] flex justify-end"
    >
      {/* Dim backdrop */}
      <button
        type="button"
        aria-label="Close project detail"
        onClick={onClose}
        className="absolute inset-0 cursor-pointer bg-black/75 backdrop-blur-[2px] transition-opacity"
      />

      {/* Drawer panel */}
      <div
        className="relative z-10 flex h-full w-full max-w-3xl flex-col overflow-y-auto border-l border-[var(--line)] bg-[var(--bg)]"
        style={{ viewTransitionName: 'project-drawer' }}
      >
        {/* Top bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[var(--line)] bg-[var(--bg)]/90 px-[var(--gutter)] py-5 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <span className="meta-label text-[var(--accent)] tabular-nums">{project.index}</span>
            <span className="meta-label">{project.category}</span>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 text-[0.8rem] font-medium tracking-[0.1em] text-[var(--ink)] uppercase transition-colors hover:text-[var(--accent)]"
          >
            <span>Close</span>
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 space-y-10 px-[var(--gutter)] py-10">
          <header className="space-y-4">
            <p className="meta-label tabular-nums">
              {project.year} — {project.role}
            </p>
            <h2
              id="project-drawer-title"
              className="font-[var(--font-display)] text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.02] font-medium tracking-[-0.03em] text-[var(--ink)]"
            >
              {project.title}
            </h2>
            <p className="max-w-[58ch] text-[1.02rem] leading-relaxed text-[var(--ink-secondary)]">
              {project.description}
            </p>
          </header>

          {/* Media frame */}
          <div className="overflow-hidden bg-[var(--surface)]">
            <img
              src={project.image}
              alt={project.imageAlt}
              width={project.imageWidth}
              height={project.imageHeight}
              className="max-h-[460px] w-full object-cover"
            />
          </div>

          {/* Overview */}
          <section className="space-y-3 border-t border-[var(--line)] pt-8">
            <h3 className="meta-label">Overview</h3>
            <p className="max-w-[62ch] text-[0.96rem] leading-[1.7] text-[var(--ink-secondary)]">
              {project.overview}
            </p>
          </section>

          {/* Metadata split */}
          <div className="grid grid-cols-1 gap-8 border-t border-[var(--line)] pt-8 sm:grid-cols-2">
            <div className="space-y-3">
              <h3 className="meta-label">Deliverables</h3>
              <ul className="space-y-2 text-[0.92rem] text-[var(--ink)]">
                {project.deliverables.map((item) => (
                  <li key={item} className="border-b border-[var(--line)] pb-2 last:border-b-0">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="meta-label">Technical Stack</h3>
              <ul className="space-y-2 text-[0.92rem] text-[var(--ink)]">
                {project.stack.map((tech) => (
                  <li key={tech} className="border-b border-[var(--line)] pb-2 last:border-b-0">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Links — honestly reflect placeholder state when URLs are null */}
          <div className="flex flex-wrap items-center gap-4 border-t border-[var(--line)] pt-8">
            {project.url ? (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 bg-[var(--accent)] px-6 text-[0.86rem] font-medium text-[#0b0b0a] transition-colors hover:bg-[var(--accent-hover)]"
              >
                <span>Visit live project</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            ) : (
              <span className="inline-flex min-h-[46px] items-center border border-[var(--line)] px-5 text-[0.82rem] text-[var(--ink-muted)]">
                Live URL placeholder — set <code className="mx-1 text-[var(--ink-secondary)]">url</code> in src/data/projects.ts
              </span>
            )}

            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link min-h-[44px] px-2 text-[0.86rem] font-medium text-[var(--ink)]"
              >
                <span>Source repository</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            ) : null}
          </div>
        </div>

        {/* Footer prev / next navigation */}
        <div className="flex items-center justify-between border-t border-[var(--line)] px-[var(--gutter)] py-5">
          <button
            type="button"
            onClick={() => onNavigateProject('prev')}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 text-[0.84rem] font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink)]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Previous</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigateProject('next')}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 text-[0.84rem] font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink)]"
          >
            <span>Next project</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
