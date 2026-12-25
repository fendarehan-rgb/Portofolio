import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { ensureGsapRegistered, gsap, SplitText } from '../animations/gsapConfig'
import { Profile } from '../components/Profile/Profile'
import { motion } from '../config/motion'
import { site } from '../data/site'
import { useReducedMotion } from '../hooks/useReducedMotion'

/**
 * Editorial About section structured around typography rather than boxy cards.
 * Uses GSAP SplitText line reveal for the main statement.
 */
export function About() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const reducedMotion = useReducedMotion()

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return

      ensureGsapRegistered()

      const statementEl = sectionRef.current.querySelector('.about-statement') as HTMLElement | null
      const split = statementEl
        ? SplitText.create(statementEl, {
            type: 'lines',
            mask: 'lines',
          })
        : null

      if (split?.lines?.length) {
        gsap.fromTo(
          split.lines,
          { yPercent: 108, opacity: 0.01 },
          {
            yPercent: 0,
            opacity: 1,
            duration: motion.duration.narrative,
            ease: motion.ease.entrance,
            stagger: motion.stagger.line,
            scrollTrigger: {
              trigger: statementEl,
              start: motion.scroll.revealStart,
              once: true,
            },
          },
        )
      }

      gsap.fromTo(
        '.about-reveal',
        { opacity: 0, y: motion.distance.medium },
        {
          opacity: 1,
          y: 0,
          duration: motion.duration.slow,
          ease: motion.ease.smooth,
          stagger: motion.stagger.item,
          scrollTrigger: {
            trigger: '.about-body-grid',
            start: motion.scroll.revealStart,
            once: true,
          },
        },
      )

      return () => {
        split?.revert()
      }
    },
    { scope: sectionRef, dependencies: [reducedMotion] },
  )

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="section-py relative border-t border-[var(--line)]"
    >
      <div className="site-container space-y-14 md:space-y-20">
        {/* Eyebrow */}
        <p className="meta-label flex items-center gap-3 text-[var(--ink-secondary)]">
          <span className="text-[var(--accent)] tabular-nums">02</span>
          <span>{site.about.label}</span>
        </p>

        {/* Oversized editorial statement */}
        <h2
          id="about-heading"
          className="about-statement font-display-statement max-w-[24ch] text-[var(--ink)]"
        >
          {site.about.statement}
        </h2>

        {/* Asymmetric supporting grid */}
        <div className="about-body-grid grid grid-cols-1 gap-12 border-t border-[var(--line)] pt-12 lg:grid-cols-12 lg:gap-12">
          {/* Narrative + capabilities */}
          <div className="space-y-10 lg:col-span-6">
            <div className="about-reveal space-y-5 text-[1rem] leading-[1.72] text-[var(--ink-secondary)]">
              {site.about.paragraphs.map((paragraph, idx) => (
                <p key={idx} className="max-w-[54ch]">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="about-reveal space-y-4">
              <h3 className="meta-label">Capabilities</h3>
              <ul className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
                {site.about.capabilities.map((cap, idx) => (
                  <li
                    key={cap}
                    className="flex items-center justify-between py-3.5 text-[0.94rem] text-[var(--ink)]"
                  >
                    <span>{cap}</span>
                    <span className="meta-label tabular-nums">0{idx + 1}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Structured key details */}
          <div className="about-reveal lg:col-span-4 lg:col-start-9">
            <h3 className="meta-label mb-4">Profile Snapshot</h3>
            <dl className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
              {site.about.details.map((detail) => (
                <div key={detail.label} className="space-y-1 py-4">
                  <dt className="meta-label">{detail.label}</dt>
                  <dd className="text-[0.96rem] text-[var(--ink)]">{detail.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <Profile />
      </div>
    </section>
  )
}
