import { ArrowUp } from '../components/Icons'
import { MagneticButton } from '../components/MagneticButton'
import { site } from '../data/site'
import { socials } from '../data/socials'

interface FooterProps {
  onBackToTop: () => void
}

export function Footer({ onBackToTop }: FooterProps) {
  return (
    <footer className="border-t border-[var(--line)] py-10 md:py-12">
      <div className="site-container flex flex-col gap-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="space-y-1">
            <p className="font-[var(--font-display)] text-[1.05rem] font-medium text-[var(--ink)]">
              {site.name}
            </p>
            <a
              href={`mailto:${site.email}`}
              className="text-[0.86rem] text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink)]"
            >
              {site.email}
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link text-[0.84rem] text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink)]"
              >
                {social.label}
              </a>
            ))}
          </div>

          <MagneticButton
            onClick={onBackToTop}
            maxOffset={10}
            aria-label="Scroll back to top"
            className="min-h-[44px] cursor-pointer gap-2 border border-[var(--line)] px-4 text-[0.8rem] font-medium tracking-[0.08em] text-[var(--ink-secondary)] uppercase transition-colors hover:border-[var(--line-strong)] hover:text-[var(--ink)]"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </MagneticButton>
        </div>

        <div className="flex flex-col justify-between gap-2 border-t border-[var(--line)] pt-5 text-[0.76rem] text-[var(--ink-muted)] sm:flex-row sm:items-center">
          <p>
            © {site.footer.year} {site.name}. All rights reserved.
          </p>
          <p>{site.footer.meta}</p>
        </div>
      </div>
    </footer>
  )
}
