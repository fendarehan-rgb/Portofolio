export interface SocialLink {
  label: string
  handle: string
  href: string
  placeholder: boolean
}

/**
 * Replace these example URLs with your real profile links.
 */
export const socials: SocialLink[] = [
  {
    label: 'GitHub',
    handle: '@your-handle',
    href: 'https://github.com/your-handle',
    placeholder: true,
  },
  {
    label: 'LinkedIn',
    handle: '/in/your-handle',
    href: 'https://linkedin.com/in/your-handle',
    placeholder: true,
  },
  {
    label: 'X / Twitter',
    handle: '@your-handle',
    href: 'https://x.com/your-handle',
    placeholder: true,
  },
  {
    label: 'Read.cv',
    handle: '@your-handle',
    href: 'https://read.cv/your-handle',
    placeholder: true,
  },
]
