/**
 * Core personal identity & copy configuration.
 * Replace every placeholder value here without touching any layout component.
 */
export interface SiteConfig {
  name: string
  initials: string
  role: string
  location: string
  availability: string
  email: string
  hero: {
    eyebrow: string
    headlineLines: string[]
    supporting: string
    ctaLabel: string
    scrollHint: string
  }
  about: {
    label: string
    statement: string
    paragraphs: string[]
    details: Array<{ label: string; value: string }>
    capabilities: string[]
  }
  contact: {
    label: string
    heading: string
    supporting: string
    formNote: string
    endpointUrl: string | null // Set to your real form endpoint (e.g. Formspree/API route) to enable live submission
  }
  footer: {
    meta: string
    year: number
  }
}

export const site: SiteConfig = {
  name: 'Your Name',
  initials: 'YN',
  role: 'Creative Developer & Interaction Designer',
  location: 'Your City, Country',
  availability: 'Available for selected work',
  email: 'your.email@example.com',

  hero: {
    eyebrow: 'Your Name — Creative Developer & Interaction Designer',
    headlineLines: ['Interfaces', 'built with', 'restraint.'],
    supporting:
      'Replace this line with a concise summary of what you design, build, and focus on.',
    ctaLabel: 'View selected work',
    scrollHint: 'Scroll to explore',
  },

  about: {
    label: 'About',
    statement:
      'I build web experiences where typography, structure, and motion carry the hierarchy instead of decoration.',
    paragraphs: [
      'Replace this paragraph with your real background, working philosophy, and the kinds of digital products or interfaces you care most about crafting.',
      'Mention the tools, disciplines, or collaboration style you bring to a project — keep it concrete and free of exaggerated claims.',
    ],
    details: [
      { label: 'Based in', value: 'Your City, Country' },
      { label: 'Focused on', value: 'Frontend Architecture · Interaction Design' },
      { label: 'Status', value: 'Open to select commissions / roles' },
      { label: 'Primary Stack', value: 'TypeScript · React · GSAP · CSS' },
    ],
    capabilities: [
      'Editorial Web Interfaces',
      'Motion & Interaction Systems',
      'Design Systems & Tokens',
      'Frontend Performance & Accessibility',
    ],
  },

  contact: {
    label: 'Contact',
    heading: 'Start a conversation.',
    supporting:
      'Use the form below or copy the email directly. Replace placeholder contact details in src/data/site.ts before publishing.',
    formNote:
      'Placeholder integration: no backend endpoint is configured yet. Submitting prepares a pre-filled email draft you can open directly.',
    endpointUrl: null,
  },

  footer: {
    meta: 'Portfolio template — replace placeholders in src/data/',
    year: 2026,
  },
}
