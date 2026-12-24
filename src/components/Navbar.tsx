import { useEffect, useState } from 'react'
import { site } from '../data/site'
import { useActiveSection } from '../hooks/useActiveSection'
import { CloseIcon } from './Icons'

interface NavbarProps {
  onNavigate: (targetId: string) => void
}

const NAV_ITEMS = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

const SECTION_IDS = ['hero', 'work', 'about', 'contact']

export function Navbar({ onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const activeSection = useActiveSection(SECTION_IDS)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile drawer on Escape key and lock background scroll while open
  useEffect(() => {
    if (!menuOpen) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    setMenuOpen(false)
    onNavigate(id)
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,padding,backdrop-filter] duration-[var(--motion-normal)] ease-[var(--ease-standard)] ${
          scrolled
            ? 'border-b border-[var(--line)] bg-[var(--bg)]/82 py-4 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent py-6 md:py-7'
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="site-container flex items-center justify-between gap-6"
        >
          {/* Brand / Name */}
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, 'hero')}
            className="group inline-flex min-h-[44px] items-center gap-2.5 text-[0.95rem] font-medium tracking-[-0.015em] text-[var(--ink)] transition-colors hover:text-[var(--ink)]"
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] transition-transform duration-[var(--motion-fast)] group-hover:scale-125"
            />
            <span className="var-type-hover font-[var(--font-display)]">{site.name}</span>
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-8 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleLinkClick(e, item.id)}
                    data-active={isActive ? 'true' : undefined}
                    className={`editorial-link py-2 text-[0.86rem] font-medium tracking-[-0.005em] transition-colors duration-[var(--motion-fast)] ${
                      isActive ? 'text-[var(--ink)]' : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {isActive ? (
                      <span
                        aria-hidden="true"
                        className="h-1 w-1 rounded-full bg-[var(--accent)]"
                      />
                    ) : null}
                    <span>{item.label}</span>
                  </a>
                </li>
              )
            })}
          </ul>

          {/* Mobile menu toggle (min 44px touch target) */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-end gap-2 text-[0.82rem] font-medium tracking-[0.06em] text-[var(--ink)] uppercase md:hidden"
          >
            <span>{menuOpen ? 'Close' : 'Menu'}</span>
            {menuOpen ? (
              <CloseIcon className="h-4 w-4" />
            ) : (
              <span aria-hidden="true" className="flex flex-col gap-1.5">
                <span className="block h-[1px] w-5 bg-current" />
                <span className="block h-[1px] w-5 bg-current" />
              </span>
            )}
          </button>
        </nav>
      </header>

      {/* Mobile drawer — minimal, high contrast, readable, generous touch targets */}
      <div
        id="mobile-navigation-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className={`fixed inset-0 z-[60] flex flex-col justify-between bg-[var(--bg)] px-[var(--gutter)] py-7 transition-[opacity,clip-path,visibility] duration-[var(--motion-normal)] ease-[var(--ease-standard)] md:hidden ${
          menuOpen
            ? 'visible opacity-100 [clip-path:inset(0%_0%_0%_0%)]'
            : 'invisible pointer-events-none opacity-0 [clip-path:inset(0%_0%_100%_0%)]'
        }`}
      >
        <div className="flex items-center justify-between border-b border-[var(--line)] pb-5">
          <span className="font-[var(--font-display)] text-sm font-medium text-[var(--ink)]">
            {site.name}
          </span>
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Close navigation menu"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-end gap-2 text-[0.82rem] font-medium tracking-[0.06em] text-[var(--ink)] uppercase"
          >
            <span>Close</span>
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        <ul className="my-auto flex flex-col gap-3">
          {NAV_ITEMS.map((item, idx) => (
            <li key={item.id} className="border-b border-[var(--line)] pb-3">
              <a
                href={`#${item.id}`}
                onClick={(e) => handleLinkClick(e, item.id)}
                className="flex min-h-[56px] items-baseline justify-between gap-4 font-[var(--font-display)] text-[clamp(2.2rem,10vw,3.5rem)] leading-tight font-medium tracking-[-0.03em] text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
              >
                <span>{item.label}</span>
                <span className="font-[var(--font-sans)] text-xs font-normal tracking-[0.14em] text-[var(--ink-muted)] tabular-nums">
                  0{idx + 1}
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-1.5 border-t border-[var(--line)] pt-5 text-sm text-[var(--ink-secondary)]">
          <span className="meta-label">Contact</span>
          <a
            href={`mailto:${site.email}`}
            className="inline-flex min-h-[44px] items-center text-[var(--ink)] underline-offset-4 hover:underline"
          >
            {site.email}
          </a>
        </div>
      </div>
    </>
  )
}
