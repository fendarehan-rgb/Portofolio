import posterDesktop from '../assets/projects/martabak-studio-desktop.webp'
import posterMobile from '../assets/projects/martabak-studio-mobile.webp'

export type ProjectType = 'Website' | 'Application' | 'Game' | 'AI' | 'Tool'
export type ProjectStatus = 'Completed' | 'In Development' | 'Coming Soon' | 'Archived'

export interface ProjectItem {
  id: string
  name: string
  type: ProjectType
  date: string
  status: ProjectStatus
  purpose: string
  technologies: string[]
  url: string | null
  preview: {
    /** "live" embeds `url`; use "image" for sites that refuse iframes, apps, or games. */
    type: 'live' | 'image'
    url?: string
    image: string
    imageMobile?: string
    alt: string
  }
}

/** Add an object here and a new showcase appears. Only real projects and real facts. */
export const projects: ProjectItem[] = [
  {
    id: 'martabak-studio',
    name: 'Martabak Studio',
    type: 'Website',
    date: '2026',
    status: 'Completed',
    purpose:
      'Official studio website introducing The Day I Found You, an Indonesian-language visual novel, with download, news, and support pages.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Supabase'],
    url: 'https://martabakstudio.my.id/',
    preview: {
      type: 'live',
      url: 'https://martabakstudio.my.id/',
      image: posterDesktop,
      imageMobile: posterMobile,
      alt: 'Martabak Studio home page',
    },
  },
]
