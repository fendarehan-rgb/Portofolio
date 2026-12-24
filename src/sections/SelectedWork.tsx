import { useLayoutEffect, useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { ensureGsapRegistered, Flip, gsap, ScrollTrigger } from '../animations/gsapConfig'
import { ProjectCard } from '../components/ProjectCard'
import { motion } from '../config/motion'
import { projectCategories, projects, type ProjectCategory, type ProjectItem } from '../data/projects'
import { useReducedMotion } from '../hooks/useReducedMotion'

interface SelectedWorkProps {
  onSelectProject: (project: ProjectItem, triggerEl: HTMLElement | null) => void
}

/**
 * Asymmetric Selected Work gallery.
 * Uses GSAP Flip for smooth category filtering and ScrollTrigger clip-path/parallax reveals.
 */
export function SelectedWork({ onSelectProject }: SelectedWorkProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const listRef = useRef<HTMLDivElement | null>(null)
  const flipStateRef = useRef<Flip.FlipState | null>(null)

  const [activeCategory, setActiveCategory] = useState<'All' | ProjectCategory>('All')
  const reducedMotion = useReducedMotion()

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory)

  // Capture Flip state right before React updates the filtered list DOM
  const handleCategoryChange = (nextCategory: 'All' | ProjectCategory) => {
    if (nextCategory === activeCategory) return

    if (!reducedMotion && listRef.current) {
      ensureGsapRegistered()
      const items = listRef.current.querySelectorAll('.project-entry')
      if (items.length > 0) {
        flipStateRef.current = Flip.getState(items)
      }
    }

    setActiveCategory(nextCategory)
  }

  // Play Flip layout transition after DOM updates on filter change
  useLayoutEffect(() => {
    const state = flipStateRef.current
    if (!state || reducedMotion || !listRef.current) return
    flipStateRef.current = null

    Flip.from(state, {
      duration: motion.duration.normal,
      ease: motion.ease.smooth,
      absolute: false,
      fade: true,
      onEnter: (elements) =>
        gsap.fromTo(
          elements,
          { opacity: 0, y: motion.distance.small },
          {
            opacity: 1,
            y: 0,
            duration: motion.duration.normal,
            ease: motion.ease.smooth,
            stagger: motion.stagger.item,
          },
        ),
      onComplete: () => {
        ScrollTrigger.refresh()
      },
    })
  }, [activeCategory, reducedMotion])

  // Initial ScrollTrigger reveal & subtle desktop image parallax
  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return

      ensureGsapRegistered()

      // Heading reveal
      gsap.fromTo(
        '.work-heading-reveal',
        { opacity: 0, y: motion.distance.medium },
        {
          opacity: 1,
          y: 0,
          duration: motion.duration.slow,
          ease: motion.ease.smooth,
          stagger: motion.stagger.item,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: motion.scroll.revealStart,
            once: true,
          },
        },
      )

      // Media frame clip-path entrance per project card
      const mediaFrames = gsap.utils.toArray<HTMLElement>('.project-media')
      mediaFrames.forEach((frame) => {
        gsap.fromTo(
          frame,
          { clipPath: 'inset(10% 0% 0% 0%)', opacity: 0.35 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: motion.duration.slow,
            ease: motion.ease.entrance,
            scrollTrigger: {
              trigger: frame,
              start: motion.scroll.imageRevealStart,
              once: true,
            },
          },
        )
      })

      // Subtle scrubbed vertical parallax strictly on desktop viewports
      const mm = gsap.matchMedia()
      mm.add('(min-width: 1024px)', () => {
        const imgs = gsap.utils.toArray<HTMLElement>('.project-img')
        imgs.forEach((img) => {
          gsap.fromTo(
            img,
            { yPercent: -3.5 },
            {
              yPercent: 3.5,
              ease: 'none',
              scrollTrigger: {
                trigger: img.closest('.project-media'),
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.6,
              },
            },
          )
        })
      })

      return () => {
        mm.revert()
      }
    },
    { scope: sectionRef, dependencies: [reducedMotion] },
  )

  return (
    <section
      id="work"
      ref={sectionRef}
      aria-labelledby="selected-work-heading"
      className="section-py relative border-t border-[var(--line)]"
    >
      <div className="site-container space-y-12 md:space-y-16">
        {/* Section header + hairline category filter */}
        <header className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            <p className="work-heading-reveal meta-label flex items-center gap-3 text-[var(--ink-secondary)]">
              <span className="text-[var(--accent)] tabular-nums">01</span>
              <span>Selected Work</span>
            </p>
            <h2
              id="selected-work-heading"
              className="work-heading-reveal font-display-section text-[var(--ink)]"
            >
              Curated index
            </h2>
          </div>

          <div className="work-heading-reveal flex flex-wrap items-center gap-x-6 gap-y-2 lg:col-span-6 lg:justify-end">
            <div role="tablist" aria-label="Filter projects by category" className="flex flex-wrap gap-x-5 gap-y-2">
              {projectCategories.map((cat) => {
                const isActive = cat === activeCategory
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleCategoryChange(cat)}
                    className={`editorial-link min-h-[44px] cursor-pointer text-[0.84rem] font-medium transition-colors duration-[var(--motion-fast)] ${
                      isActive
                        ? 'text-[var(--ink)]'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink-secondary)]'
                    }`}
                    data-active={isActive ? 'true' : undefined}
                  >
                    {isActive ? (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                      />
                    ) : null}
                    <span>{cat}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </header>

        {/* Asymmetric editorial project sequence */}
        <div ref={listRef} className="space-y-16 md:space-y-24">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={onSelectProject}
              eager={index === 0}
            />
          ))}
        </div>

        {/* Quiet placeholder reminder keeping data separation transparent */}
        <p className="border-t border-[var(--line)] pt-6 text-[0.78rem] text-[var(--ink-muted)]">
          Placeholder case entries — edit titles, descriptions, links, and media in{' '}
          <code className="text-[var(--ink-secondary)]">src/data/projects.ts</code>.
        </p>
      </div>
    </section>
  )
}
