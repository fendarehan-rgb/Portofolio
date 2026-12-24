import { useRef, useState, type FormEvent } from 'react'
import { useGSAP } from '@gsap/react'
import { ensureGsapRegistered, gsap } from '../animations/gsapConfig'
import { ArrowUpRight, CheckIcon, CopyIcon } from '../components/Icons'
import { MagneticButton } from '../components/MagneticButton'
import { motion } from '../config/motion'
import { site } from '../data/site'
import { socials } from '../data/socials'
import { useReducedMotion } from '../hooks/useReducedMotion'

type FormStatus = 'idle' | 'submitting' | 'submitted' | 'error'

interface FormValues {
  name: string
  email: string
  message: string
}

interface FormErrors {
  name?: string
  email?: string
  message?: string
}

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {}
  if (!values.name.trim()) errors.name = 'Please enter your name.'
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }
  if (values.message.trim().length < 10) {
    errors.message = 'Please include a short message (at least 10 characters).'
  }
  return errors
}

/**
 * Editorial Contact section with:
 * - Real clipboard copy email button with tactile state feedback
 * - Validated interactive form (idle -> focus -> typing -> valid -> submitted)
 * - Honest submission behavior: uses real POST if `site.contact.endpointUrl` is set,
 *   otherwise prepares a pre-filled mailto draft without pretending a backend exists.
 */
export function Contact() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const reducedMotion = useReducedMotion()

  const [values, setValues] = useState<FormValues>({ name: '', email: '', message: '' })
  const [touched, setTouched] = useState<Record<keyof FormValues, boolean>>({
    name: false,
    email: false,
    message: false,
  })
  const [status, setStatus] = useState<FormStatus>('idle')
  const [submitError, setSubmitError] = useState<string>('')
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [copiedDraft, setCopiedDraft] = useState(false)

  const errors = validate(values)
  const isValid = Object.keys(errors).length === 0

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return
      ensureGsapRegistered()

      gsap.fromTo(
        '.contact-reveal',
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
    },
    { scope: sectionRef, dependencies: [reducedMotion] },
  )

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 2200)
    } catch {
      // Fallback for restricted clipboard contexts
      window.location.href = `mailto:${site.email}`
    }
  }

  const handleCopyDraft = async () => {
    const draftText = `From: ${values.name} <${values.email}>\n\n${values.message}`
    try {
      await navigator.clipboard.writeText(draftText)
      setCopiedDraft(true)
      window.setTimeout(() => setCopiedDraft(false), 2200)
    } catch {
      setCopiedDraft(false)
    }
  }

  const mailtoHref = `mailto:${encodeURIComponent(site.email)}?subject=${encodeURIComponent(
    `Portfolio inquiry from ${values.name.trim() || 'Visitor'}`,
  )}&body=${encodeURIComponent(
    `${values.message.trim()}\n\n—\n${values.name.trim()}\n${values.email.trim()}`,
  )}`

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setTouched({ name: true, email: true, message: true })
    setSubmitError('')

    if (!isValid) return

    if (!site.contact.endpointUrl) {
      // Transparent placeholder mode — do not fake network delivery
      setStatus('submitted')
      return
    }

    try {
      setStatus('submitting')
      const response = await fetch(site.contact.endpointUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
      })
      if (!response.ok) {
        throw new Error('Submission failed. Please try emailing directly.')
      }
      setStatus('submitted')
    } catch (err) {
      setStatus('error')
      setSubmitError(err instanceof Error ? err.message : 'Unable to send message right now.')
    }
  }

  const handleReset = () => {
    setValues({ name: '', email: '', message: '' })
    setTouched({ name: false, email: false, message: false })
    setStatus('idle')
    setSubmitError('')
  }

  const fieldBase =
    'w-full border-b border-[var(--line-strong)] bg-transparent py-3.5 text-[1rem] text-[var(--ink)] placeholder:text-[var(--ink-muted)] transition-colors duration-[var(--motion-fast)] focus:border-[var(--accent)] focus:outline-none'

  return (
    <section
      id="contact"
      ref={sectionRef}
      aria-labelledby="contact-heading"
      className="section-py relative border-t border-[var(--line)]"
    >
      <div className="site-container grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
        {/* Left editorial column */}
        <div className="space-y-8 lg:col-span-5">
          <p className="contact-reveal meta-label flex items-center gap-3 text-[var(--ink-secondary)]">
            <span className="text-[var(--accent)] tabular-nums">03</span>
            <span>{site.contact.label}</span>
          </p>

          <h2
            id="contact-heading"
            className="contact-reveal font-display-section text-[var(--ink)]"
          >
            {site.contact.heading}
          </h2>

          <p className="contact-reveal max-w-[42ch] text-[0.98rem] leading-[1.68] text-[var(--ink-secondary)]">
            {site.contact.supporting}
          </p>

          {/* Direct email copy control */}
          <div className="contact-reveal space-y-2 border-t border-[var(--line)] pt-6">
            <span className="meta-label">Direct email</span>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={`Copy email address ${site.email}`}
                className="group inline-flex min-h-[46px] cursor-pointer items-center gap-3 text-left font-[var(--font-display)] text-[clamp(1.1rem,2vw,1.45rem)] font-medium tracking-[-0.02em] text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
              >
                <span>{site.email}</span>
                {copiedEmail ? (
                  <CheckIcon className="h-4 w-4 text-[var(--accent)]" />
                ) : (
                  <CopyIcon className="h-4 w-4 text-[var(--ink-muted)] transition-colors group-hover:text-[var(--accent)]" />
                )}
              </button>
              <span
                role="status"
                aria-live="polite"
                className="text-[0.76rem] font-medium tracking-[0.06em] text-[var(--accent)] uppercase"
              >
                {copiedEmail ? 'Copied' : ''}
              </span>
            </div>
          </div>

          {/* Social links */}
          <div className="contact-reveal space-y-3 border-t border-[var(--line)] pt-6">
            <span className="meta-label">Elsewhere</span>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-1">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link inline-flex min-h-[44px] items-center gap-1.5 text-[0.9rem] text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink)]"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right form column */}
        <div className="contact-reveal lg:col-span-6 lg:col-start-7">
          {status === 'submitted' ? (
            <div
              role="status"
              aria-live="polite"
              className="space-y-6 border border-[var(--line)] bg-[var(--surface)] p-7 md:p-10"
            >
              <div className="flex items-center gap-2.5 text-[var(--accent)]">
                <CheckIcon className="h-5 w-5" />
                <span className="meta-label text-[var(--accent)]">
                  {site.contact.endpointUrl ? 'Message sent' : 'Draft ready'}
                </span>
              </div>

              <h3 className="font-[var(--font-display)] text-[1.6rem] font-medium tracking-[-0.02em] text-[var(--ink)]">
                {site.contact.endpointUrl
                  ? 'Thank you for reaching out.'
                  : 'Your message is validated and ready to send.'}
              </h3>

              <p className="max-w-[52ch] text-[0.94rem] leading-relaxed text-[var(--ink-secondary)]">
                {site.contact.endpointUrl
                  ? 'Your inquiry was delivered successfully. You should receive a reply soon.'
                  : 'Because no backend endpoint is connected yet, this form did not transmit data automatically. Open the pre-filled email draft below or copy your message.'}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                {!site.contact.endpointUrl ? (
                  <>
                    <MagneticButton
                      href={mailtoHref}
                      className="min-h-[48px] gap-2 bg-[var(--accent)] px-6 text-[0.86rem] font-medium text-[#0b0b0a] transition-colors hover:bg-[var(--accent-hover)]"
                    >
                      <span>Open email draft</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </MagneticButton>

                    <button
                      type="button"
                      onClick={handleCopyDraft}
                      className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 border border-[var(--line-strong)] px-5 text-[0.84rem] font-medium text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
                    >
                      {copiedDraft ? <CheckIcon className="h-4 w-4 text-[var(--accent)]" /> : <CopyIcon className="h-4 w-4" />}
                      <span>{copiedDraft ? 'Draft copied' : 'Copy message'}</span>
                    </button>
                  </>
                ) : null}

                <button
                  type="button"
                  onClick={handleReset}
                  className="editorial-link min-h-[44px] cursor-pointer text-[0.84rem] text-[var(--ink-secondary)] hover:text-[var(--ink)]"
                >
                  Write another message
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-8">
              {/* Name */}
              <div className="space-y-1.5">
                <label htmlFor="contact-name" className="meta-label block text-[var(--ink-secondary)]">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="Your name"
                  value={values.name}
                  onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
                  onBlur={() => setTouched((t) => ({ ...t, name: true }))}
                  aria-invalid={Boolean(touched.name && errors.name)}
                  aria-describedby={touched.name && errors.name ? 'contact-name-error' : undefined}
                  className={fieldBase}
                />
                {touched.name && errors.name ? (
                  <p id="contact-name-error" className="text-[0.8rem] text-[var(--accent)]">
                    {errors.name}
                  </p>
                ) : null}
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label htmlFor="contact-email" className="meta-label block text-[var(--ink-secondary)]">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="you@domain.com"
                  value={values.email}
                  onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
                  onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                  aria-invalid={Boolean(touched.email && errors.email)}
                  aria-describedby={touched.email && errors.email ? 'contact-email-error' : undefined}
                  className={fieldBase}
                />
                {touched.email && errors.email ? (
                  <p id="contact-email-error" className="text-[0.8rem] text-[var(--accent)]">
                    {errors.email}
                  </p>
                ) : null}
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="meta-label block text-[var(--ink-secondary)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  placeholder="Share a brief note about your project, timeline, or question."
                  value={values.message}
                  onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
                  onBlur={() => setTouched((t) => ({ ...t, message: true }))}
                  aria-invalid={Boolean(touched.message && errors.message)}
                  aria-describedby={
                    touched.message && errors.message ? 'contact-message-error' : undefined
                  }
                  className={`${fieldBase} resize-y`}
                />
                {touched.message && errors.message ? (
                  <p id="contact-message-error" className="text-[0.8rem] text-[var(--accent)]">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              {status === 'error' && submitError ? (
                <p role="alert" className="text-[0.86rem] text-[var(--accent)]">
                  {submitError}
                </p>
              ) : null}

              <div className="flex flex-col items-start gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                <MagneticButton
                  type="submit"
                  disabled={status === 'submitting'}
                  className="min-h-[54px] cursor-pointer gap-3 bg-[var(--accent)] px-8 text-[0.9rem] font-medium text-[#0b0b0a] transition-colors duration-[var(--motion-fast)] hover:bg-[var(--accent-hover)] disabled:opacity-60"
                >
                  <span>
                    {status === 'submitting'
                      ? 'Sending…'
                      : site.contact.endpointUrl
                        ? 'Send message'
                        : 'Prepare email draft'}
                  </span>
                  <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>

                <span className="text-[0.78rem] text-[var(--ink-muted)]">
                  {isValid ? 'Ready to submit' : 'All fields required'}
                </span>
              </div>

              {!site.contact.endpointUrl ? (
                <p className="text-[0.78rem] leading-relaxed text-[var(--ink-muted)]">
                  {site.contact.formNote}
                </p>
              ) : null}
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
