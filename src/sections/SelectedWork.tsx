import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { ensureGsapRegistered, gsap } from '../animations/gsapConfig'
import { ProjectShowcase } from '../components/ProjectShowcase/ProjectShowcase'
import { motion } from '../config/motion'
import { projects } from '../data/projects'
import { useReducedMotion } from '../hooks/useReducedMotion'

/** Selected Work: one showcase per entry in `src/data/projects.ts`. */
export function SelectedWork() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const reducedMotion = useReducedMotion()

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return
      ensureGsapRegistered()

      const reveal = (targets: Element[], trigger: Element) =>
        gsap.fromTo(
          targets,
          { opacity: 0, y: motion.distance.medium },
          {
            opacity: 1,
            y: 0,
            duration: motion.duration.slow,
            ease: motion.ease.smooth,
            stagger: motion.stagger.item,
            scrollTrigger: { trigger, start: motion.scroll.revealStart, once: true },
          },
        )

      reveal(gsap.utils.toArray('.work-heading-reveal'), sectionRef.current)
      gsap.utils.toArray<HTMLElement>('.project-entry').forEach((entry) => {
        reveal(gsap.utils.toArray('.project-media, .project-detail', entry), entry)
      })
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
        <header className="space-y-4">
          <p className="work-heading-reveal meta-label flex items-center gap-3 text-[var(--ink-secondary)]">
            <span className="text-[var(--accent)] tabular-nums">01</span>
            <span>Selected Work</span>
          </p>
          <h2 id="selected-work-heading" className="work-heading-reveal font-display-section text-[var(--ink)]">
            Curated index
          </h2>
        </header>

        <div className="space-y-16 md:space-y-24">
          {projects.map((project, index) => (
            <ProjectShowcase key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
