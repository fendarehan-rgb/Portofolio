import posterDesktop from '../assets/projects/martabak-studio-desktop.webp'
import posterMobile from '../assets/projects/martabak-studio-mobile.webp'
import pulauPixel from '../assets/projects/pulau-pixel-desktop.webp'
import pulauPixelMobile from '../assets/projects/pulau-pixel-mobile.webp'
import sampaikan from '../assets/projects/sampaikan-desktop.webp'
import sampaikanMobile from '../assets/projects/sampaikan-mobile.webp'
import gameMaker from '../assets/projects/game-maker-desktop.webp'
import gameMakerMobile from '../assets/projects/game-maker-mobile.webp'
import aiGameStudio from '../assets/projects/ai-game-studio-desktop.webp'
import aiGameStudioMobile from '../assets/projects/ai-game-studio-mobile.webp'
import liryzz from '../assets/projects/liryzz-desktop.webp'
import liryzzMobile from '../assets/projects/liryzz-mobile.webp'

export type ProjectType = 'Website' | 'Application' | 'Game' | 'AI' | 'Tool'
export type ProjectStatus = 'Completed' | 'In Development' | 'Coming Soon' | 'Archived' | 'Malas Lanjutin'

export interface ProjectItem {
  id: string
  name: string
  type: ProjectType
  date: string
  status: ProjectStatus
  purpose: string
  technologies: string[]
  url: string | null
  /** Attribution for third-party work the project builds on. */
  credit?: { label: string; url: string }
  /** Omit when there is no interface to show yet. */
  preview?: {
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
  {
    id: 'pulau-pixel',
    name: 'Pulau Pixel',
    type: 'Game',
    date: '2026',
    status: 'In Development',
    purpose:
      'An isometric pixel-art island with a rural Japanese theme: place nature, buildings, and lamps, with changing weather and seasons.',
    technologies: ['Next.js', 'React', 'PixiJS', 'Zustand', 'TypeScript'],
    url: 'https://fendarehan-rgb.github.io/Game/',
    preview: {
      type: 'image',
      image: pulauPixel,
      imageMobile: pulauPixelMobile,
      alt: 'Pulau Pixel interface',
    },
  },
  {
    id: 'sampaikan',
    name: 'Sampaikan',
    type: 'Website',
    date: '2026',
    status: 'Malas Lanjutin',
    purpose:
      'A digital greeting website maker: pick a template, add photos and words, and share the result as one link. Payments are still simulated.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Cloudflare Workers', 'Supabase'],
    url: 'https://sampaikan.fendarehan-ultah.workers.dev/',
    preview: {
      type: 'image',
      image: sampaikan,
      imageMobile: sampaikanMobile,
      alt: 'Sampaikan interface',
    },
  },
  {
    id: 'game-maker',
    name: 'Visual Novel Game Maker',
    type: 'Tool',
    date: '2026',
    status: 'Malas Lanjutin',
    purpose:
      'A browser editor for building visual novels, with scenes, story flow, assets, preview, and JSON import and export.',
    technologies: ['React', 'Vite', 'JavaScript', 'Supabase'],
    url: 'https://game-maker-dusky.vercel.app/',
    preview: {
      type: 'image',
      image: gameMaker,
      imageMobile: gameMakerMobile,
      alt: 'Visual Novel Game Maker interface',
    },
  },
  {
    id: 'ai-game-studio',
    name: 'AI Game Studio',
    type: 'AI',
    date: '2026',
    status: 'Malas Lanjutin',
    purpose:
      'An AI office for building games: a manager agent delegates tasks to specialist agents, shown in a dashboard with a 3D virtual office.',
    technologies: ['Node.js', 'JavaScript', 'PostgreSQL', 'Three.js'],
    url: null,
    credit: {
      label: '3D office layer: Template oleh Maliki Saputra (@malikisaputra)',
      url: 'https://malikisaputra.biz.id',
    },
    preview: {
      type: 'image',
      image: aiGameStudio,
      imageMobile: aiGameStudioMobile,
      alt: 'AI Game Studio interface',
    },
  },
  {
    id: 'vibely',
    name: 'Vibely',
    type: 'Application',
    date: '2026',
    status: 'Malas Lanjutin',
    purpose:
      'A social space for roleplay characters in an academy with three majors. So far: design system, API contract, and database schema.',
    technologies: ['SQL', 'Design Tokens'],
    url: null,
  },
  {
    id: 'liryzz',
    name: 'LiRyzz',
    type: 'Website',
    date: '2026',
    status: 'Malas Lanjutin',
    purpose:
      'A links and community page for LiRyzz, with content managed from a data file.',
    technologies: ['HTML', 'JavaScript', 'Tailwind CSS', 'GitHub API'],
    url: 'https://liryzzstore.web.id/',
    preview: {
      type: 'image',
      image: liryzz,
      imageMobile: liryzzMobile,
      alt: 'LiRyzz interface',
    },
  },
]
