import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { ensureGsapRegistered, gsap, SplitText } from '../animations/gsapConfig'
import { HeroBackground } from '../components/HeroBackground'
import { ArrowRight } from '../components/Icons'
import { MagneticButton } from '../components/MagneticButton'
import { motion } from '../config/motion'
import { site } from '../data/site'
import { useReducedMotion } from '../hooks/useReducedMotion'

interface HeroProps {
  ready: boolean
  onExploreWork: () => void
}

/**
 * Full-viewport editorial hero.
 * Uses GSAP SplitText mask reveals synchronized to the preloader curtain exit.
 */
export function Hero({ ready, onExploreWork }: HeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const reducedMotion = useReducedMotion()

  useGSAP(
    () => {
      if (!ready || reducedMotion) return

      ensureGsapRegistered()

      const headline = sectionRef.current?.querySelector('.hero-headline') as HTMLElement | null
      const split = headline
        ? SplitText.create(headline, {
            type: 'lines,words',
            mask: 'lines',
          })
        : null

      const tl = gsap.timeline({
        defaults: { ease: motion.ease.entrance },
      })

      tl.fromTo(
        '.hero-eyebrow',
        { opacity: 0, y: motion.distance.small },
        { opacity: 1, y: 0, duration: motion.duration.normal },
      )

      if (split?.words?.length) {
        tl.fromTo(
          split.words,
          { yPercent: 112, opacity: 0.01 },
          {
            yPercent: 0,
            opacity: 1,
            duration: motion.duration.narrative,
            stagger: motion.stagger.word,
          },
          '-=0.22',
        )
      }

      tl.fromTo(
        '.hero-supporting, .hero-cta-wrap, .hero-footer-meta',
        { opacity: 0, y: motion.distance.medium },
        {
          opacity: 1,
          y: 0,
          duration: motion.duration.slow,
          stagger: motion.stagger.item,
        },
        '-=0.58',
      )

      return () => {
        tl.kill()
        split?.revert()
      }
    },
    { scope: sectionRef, dependencies: [ready, reducedMotion] },
  )

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-label="Introduction"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-28 pb-10 md:pt-36 md:pb-12"
    >
      <HeroBackground />

      <div className="site-container relative z-10 flex flex-1 flex-col justify-center py-8 md:py-12">
        <div className="space-y-8 md:space-y-10">
          {/* Plain editorial eyebrow metadata (no cliché pill badge) */}
          <p
            className="hero-eyebrow meta-label flex flex-wrap items-center gap-3 text-[var(--ink-secondary)]"
            style={!reducedMotion && !ready ? { opacity: 0 } : undefined}
          >
            <span aria-hidden="true" className="inline-block h-[1px] w-7 bg-[var(--accent)]" />
            <span>{site.hero.eyebrow}</span>
          </p>

          {/* Primary headline — strong composition & typographic authority */}
          <h1 className="hero-headline font-display-hero max-w-[14ch] text-[var(--ink)]">
            {site.hero.headlineLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>

          {/* Supporting copy + single primary magnetic CTA */}
          <div className="grid grid-cols-1 items-end gap-8 pt-2 md:grid-cols-12 md:gap-10">
            <p
              className="hero-supporting max-w-[46ch] text-[clamp(0.98rem,1.25vw,1.1rem)] leading-[1.65] text-[var(--ink-secondary)] md:col-span-6 lg:col-span-5"
              style={!reducedMotion && !ready ? { opacity: 0 } : undefined}
            >
              {site.hero.supporting}
            </p>

            <div
              className="hero-cta-wrap flex md:col-span-6 md:justify-end lg:col-span-7"
              style={!reducedMotion && !ready ? { opacity: 0 } : undefined}
            >
              <MagneticButton
                onClick={onExploreWork}
                className="group min-h-[54px] cursor-pointer gap-3 bg-[var(--accent)] px-7 py-3.5 text-[0.9rem] font-medium tracking-[-0.005em] text-[#0b0b0a] transition-colors duration-[var(--motion-fast)] hover:bg-[var(--accent-hover)]"
              >
                <span>{site.hero.ctaLabel}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-[var(--motion-normal)] ease-[var(--ease-standard)] group-hover:translate-x-1" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom quiet metadata row */}
      <div
        className="hero-footer-meta site-container relative z-10 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-5"
        style={!reducedMotion && !ready ? { opacity: 0 } : undefined}
      >
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-[0.78rem] text-[var(--ink-muted)]">
          <span>{site.location}</span>
          <span aria-hidden="true" className="text-[var(--line-strong)]">/</span>
          <span>{site.availability}</span>
        </div>

        <span className="meta-label text-[var(--ink-secondary)]">{site.hero.scrollHint}</span>
      </div>
    </section>
  )
}
