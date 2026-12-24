import project01Img from '../assets/project-01.webp'
import project02Img from '../assets/project-02.webp'
import project03Img from '../assets/project-03.webp'
import project04Img from '../assets/project-04.webp'

export type ProjectCategory = 'Web' | 'Interaction' | 'Design System'
export type ProjectLayout = 'wide-left' | 'portrait-right' | 'cinema-full' | 'offset-left'

export interface ProjectItem {
  id: string
  index: string
  title: string
  category: ProjectCategory
  year: string
  role: string
  description: string
  overview: string
  deliverables: string[]
  stack: string[]
  image: string
  imageAlt: string
  imageWidth: number
  imageHeight: number
  url: string | null // Replace with live URL when ready; null displays placeholder state
  repoUrl: string | null
  featured: boolean
  layout: ProjectLayout
}

/**
 * Selected Work data.
 * Swap titles, descriptions, metadata, URLs, and images here — layout adapts automatically.
 */
export const projects: ProjectItem[] = [
  {
    id: 'project-01',
    index: '01',
    title: 'Project Title 01',
    category: 'Web',
    year: '2026',
    role: 'Design & Frontend Engineering',
    description:
      'Short editorial summary describing the problem, visual direction, and technical focus of this featured project.',
    overview:
      'Replace this overview with a concise narrative about how the project was framed, key architectural or typographic decisions, and what the final deliverable accomplished. Avoid fabricated statistics or unverified client claims.',
    deliverables: ['Art Direction', 'Responsive Interface', 'Motion Choreography'],
    stack: ['React', 'TypeScript', 'GSAP', 'Tailwind CSS'],
    image: project01Img,
    imageAlt: 'Architectural concrete corridor illuminated by a narrow vertical slice of warm terracotta light',
    imageWidth: 1344,
    imageHeight: 756,
    url: null,
    repoUrl: null,
    featured: true,
    layout: 'wide-left',
  },
  {
    id: 'project-02',
    index: '02',
    title: 'Project Title 02',
    category: 'Interaction',
    year: '2025',
    role: 'Interaction Design & Prototyping',
    description:
      'Focused interaction study exploring tactile state transitions, typographic pacing, and restrained depth.',
    overview:
      'Replace this placeholder with the actual story behind your interaction study or product interface — including interaction constraints, accessibility considerations, and iteration takeaways.',
    deliverables: ['Interaction Prototype', 'Micro-Interaction Spec', 'Accessibility QA'],
    stack: ['TypeScript', 'Lenis', 'ScrollTrigger', 'CSS'],
    image: project02Img,
    imageAlt: 'Matte black anodized monolith paired with ribbed smoked glass on a dark basalt plinth',
    imageWidth: 864,
    imageHeight: 1152,
    url: null,
    repoUrl: null,
    featured: true,
    layout: 'portrait-right',
  },
  {
    id: 'project-03',
    index: '03',
    title: 'Project Title 03',
    category: 'Design System',
    year: '2025',
    role: 'System Architecture & UI Tokens',
    description:
      'Tokenized visual grammar unifying spacing, color contrast, typography scale, and motion timing across surfaces.',
    overview:
      'Replace this overview with details of the design system you created or contributed to — naming token layers, component API principles, documentation workflow, and how engineering adopted it.',
    deliverables: ['Design Tokens', 'Component Library', 'Motion Guidelines'],
    stack: ['CSS Custom Properties', 'React', 'TypeScript'],
    image: project03Img,
    imageAlt: 'Overhead study of matte obsidian ceramic louver fins lit with warm grazing light',
    imageWidth: 1344,
    imageHeight: 756,
    url: null,
    repoUrl: null,
    featured: true,
    layout: 'cinema-full',
  },
  {
    id: 'project-04',
    index: '04',
    title: 'Project Title 04',
    category: 'Interaction',
    year: '2024',
    role: 'Creative Engineering',
    description:
      'Minimal hardware-inspired web control study focused on precision feedback, pointer inertia, and keyboard parity.',
    overview:
      'Replace this placeholder with the context, technical architecture, and lessons learned from this experiment or shipped feature.',
    deliverables: ['Frontend Prototype', 'Pointer & Keyboard Input', 'Performance Tuning'],
    stack: ['Canvas 2D', 'React', 'TypeScript'],
    image: project04Img,
    imageAlt: 'Precision-machined dark charcoal rotary dial with a single terracotta index mark on volcanic stone',
    imageWidth: 1152,
    imageHeight: 864,
    url: null,
    repoUrl: null,
    featured: false,
    layout: 'offset-left',
  },
]

export const projectCategories: Array<'All' | ProjectCategory> = [
  'All',
  'Web',
  'Interaction',
  'Design System',
]
