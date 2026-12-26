import type { ProjectItem } from '../../data/projects'
import { ArrowUpRight } from '../Icons'
import { ProjectPreview } from './ProjectPreview'

/** One case-study entry: preview top-left, facts beside it. */
export function ProjectShowcase({ project, index }: { project: ProjectItem; index: number }) {
  const number = String(index + 1).padStart(2, '0')
  const facts = [
    { label: 'Type', value: project.type },
    { label: 'Created', value: project.date },
    { label: 'Status', value: project.status },
  ]
  const host = project.url ? new URL(project.url).hostname : null

  return (
    <article
      aria-labelledby={`${project.id}-title`}
      className="project-entry grid grid-cols-1 items-start gap-8 border-t border-[var(--line)] pt-10 md:pt-14 lg:grid-cols-12 lg:gap-12"
    >
      <div className="project-media lg:col-span-8">
        {/* Quiet browser frame; the whole preview opens the real site */}
        <a
          href={project.url ?? undefined}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor={project.url ? 'OPEN' : undefined}
          aria-label={project.url ? `Open ${project.name} in a new tab` : undefined}
          className="block border border-[var(--line)] transition-colors duration-[var(--motion-normal)] hover:border-[var(--line-strong)]"
        >
          {host ? (
            <span className="flex items-center gap-3 border-b border-[var(--line)] px-4 py-2.5">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              <span className="truncate text-[0.74rem] text-[var(--ink-muted)]">{host}</span>
            </span>
          ) : null}
          {project.preview ? (
            <ProjectPreview preview={project.preview} name={project.name} />
          ) : (
            <span className="flex aspect-[16/10] items-center justify-center bg-[var(--surface)] px-6 text-center text-[0.9rem] text-[var(--ink-muted)]">
              No interface to preview yet
            </span>
          )}
        </a>
      </div>

      <div className="space-y-7 lg:col-span-4">
        <div className="project-detail space-y-3">
          <p className="meta-label">
            <span className="text-[var(--accent)] tabular-nums">{number}</span> / Project
          </p>
          <h3
            id={`${project.id}-title`}
            className="font-[var(--font-display)] text-[clamp(1.9rem,3.2vw,2.8rem)] leading-[1.04] font-medium tracking-[-0.025em] text-[var(--ink)]"
          >
            {project.name}
          </h3>
        </div>

        <dl className="project-detail grid grid-cols-3 gap-4 border-y border-[var(--line)] py-4">
          {facts.map((fact) => (
            <div key={fact.label} className="space-y-1">
              <dt className="meta-label">{fact.label}</dt>
              <dd className="text-[0.92rem] text-[var(--ink)]">{fact.value}</dd>
            </div>
          ))}
        </dl>

        <dl className="project-detail space-y-5">
          <div className="space-y-1.5">
            <dt className="meta-label">Purpose</dt>
            <dd className="max-w-[44ch] text-[0.95rem] leading-relaxed text-[var(--ink-secondary)]">
              {project.purpose}
            </dd>
          </div>
          <div className="space-y-1.5">
            <dt className="meta-label">Technologies Used</dt>
            <dd className="text-[0.92rem] text-[var(--ink)]">{project.technologies.join(' · ')}</dd>
          </div>
        </dl>

        {project.credit ? (
          <p className="project-detail text-[0.78rem] leading-relaxed text-[var(--ink-muted)]">
            <a href={project.credit.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
              {project.credit.label}
            </a>
          </p>
        ) : null}

        {project.url ? (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="project-detail editorial-link min-h-[44px] text-[0.9rem] font-medium text-[var(--ink)] hover:text-[var(--accent)]"
          >
            <span>Open Project</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        ) : null}
      </div>
    </article>
  )
}
