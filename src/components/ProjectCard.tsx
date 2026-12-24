import type { ProjectItem } from '../data/projects'
import { ArrowUpRight } from './Icons'

interface ProjectCardProps {
  project: ProjectItem
  onSelect: (project: ProjectItem, triggerEl: HTMLElement | null) => void
  eager?: boolean
}

/**
 * Editorial project entry supporting 4 distinct asymmetric proportions.
 * Deliberately avoids repeated identical grid cards.
 */
export function ProjectCard({ project, onSelect, eager = false }: ProjectCardProps) {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    onSelect(project, e.currentTarget)
  }

  const imageBlock = (aspectClass: string) => (
    <div
      className={`project-media relative overflow-hidden bg-[var(--surface)] ${aspectClass}`}
      data-reveal="media"
    >
      <img
        src={project.image}
        alt={project.imageAlt}
        width={project.imageWidth}
        height={project.imageHeight}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className="project-img h-full w-full object-cover transition-transform duration-[var(--motion-slow)] ease-[var(--ease-standard)] group-hover:scale-[1.03] group-focus-visible:scale-[1.03]"
      />
      {/* Subtle dark tonal edge for material depth, no heavy glass/glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/28 via-transparent to-transparent opacity-60 transition-opacity duration-[var(--motion-normal)] group-hover:opacity-20"
      />
    </div>
  )

  const metadataBlock = (extraClass = '') => (
    <div className={`flex flex-col justify-between gap-6 ${extraClass}`}>
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-4 border-b border-[var(--line)] pb-3">
          <span className="meta-label flex items-center gap-2.5 text-[var(--ink-secondary)]">
            <span className="font-medium text-[var(--accent)] tabular-nums">{project.index}</span>
            <span>{project.category}</span>
          </span>
          <span className="meta-label tabular-nums">{project.year}</span>
        </div>

        <h3 className="font-[var(--font-display)] text-[clamp(1.65rem,3vw,2.6rem)] leading-[1.04] font-medium tracking-[-0.025em] text-[var(--ink)] transition-transform duration-[var(--motion-normal)] ease-[var(--ease-standard)] group-hover:translate-x-1">
          {project.title}
        </h3>

        <p className="max-w-[44ch] text-[0.95rem] leading-relaxed text-[var(--ink-secondary)]">
          {project.description}
        </p>
      </div>

      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[0.78rem] text-[var(--ink-muted)]">
          {project.stack.map((tech, i) => (
            <span key={tech} className="inline-flex items-center gap-4">
              {i > 0 ? <span aria-hidden="true" className="text-[var(--line-strong)]">/</span> : null}
              <span>{tech}</span>
            </span>
          ))}
        </div>

        <div className="inline-flex items-center gap-2 text-[0.84rem] font-medium text-[var(--ink)] transition-colors duration-[var(--motion-fast)] group-hover:text-[var(--accent)]">
          <span>View case note</span>
          <ArrowUpRight className="h-4 w-4 transition-transform duration-[var(--motion-normal)] ease-[var(--ease-standard)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    </div>
  )

  return (
    <article
      data-flip-id={project.id}
      className="project-entry border-t border-[var(--line)] pt-10 md:pt-14"
    >
      <button
        type="button"
        onClick={handleClick}
        data-cursor="VIEW"
        aria-label={`Open case note for ${project.title}`}
        className="group block w-full cursor-pointer text-left focus-visible:outline-offset-8"
      >
        {project.layout === 'wide-left' ? (
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-8">{imageBlock('aspect-[16/9]')}</div>
            <div className="lg:col-span-4 lg:pb-2">{metadataBlock()}</div>
          </div>
        ) : null}

        {project.layout === 'portrait-right' ? (
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="order-2 lg:order-1 lg:col-span-4 lg:col-start-2">
              {metadataBlock()}
            </div>
            <div className="order-1 lg:order-2 lg:col-span-5 lg:col-start-8">
              {imageBlock('aspect-[3/4]')}
            </div>
          </div>
        ) : null}

        {project.layout === 'cinema-full' ? (
          <div className="space-y-8">
            {imageBlock('aspect-[16/9] lg:aspect-[21/9]')}
            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <div className="flex items-center gap-3 pb-2">
                  <span className="meta-label font-medium text-[var(--accent)] tabular-nums">
                    {project.index}
                  </span>
                  <span className="meta-label">{project.category}</span>
                  <span className="meta-label tabular-nums">— {project.year}</span>
                </div>
                <h3 className="font-[var(--font-display)] text-[clamp(1.75rem,3.3vw,2.85rem)] leading-[1.03] font-medium tracking-[-0.025em] text-[var(--ink)] transition-transform duration-[var(--motion-normal)] ease-[var(--ease-standard)] group-hover:translate-x-1">
                  {project.title}
                </h3>
              </div>
              <div className="space-y-4 lg:col-span-5 lg:col-start-7">
                <p className="max-w-[54ch] text-[0.95rem] leading-relaxed text-[var(--ink-secondary)]">
                  {project.description}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-4">
                  <span className="text-[0.78rem] text-[var(--ink-muted)]">
                    {project.stack.join(' / ')}
                  </span>
                  <span className="inline-flex items-center gap-2 text-[0.84rem] font-medium text-[var(--ink)] transition-colors duration-[var(--motion-fast)] group-hover:text-[var(--accent)]">
                    <span>View case note</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-[var(--motion-normal)] ease-[var(--ease-standard)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        ) : null}

        {project.layout === 'offset-left' ? (
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6 lg:col-start-2">{imageBlock('aspect-[4/3]')}</div>
            <div className="lg:col-span-4 lg:col-start-9 lg:pt-8">{metadataBlock()}</div>
          </div>
        ) : null}
      </button>
    </article>
  )
}
