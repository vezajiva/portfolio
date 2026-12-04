/**
 * Centralized project dataset for Vezajiva's portfolio.
 * Order is intentionally curated for the FeaturedProjects interactive stage:
 * - [0] Saintara (left flank on entrance)
 * - [1] Eyva (active center spotlight on entrance — UI/UX + Frontend Engineering)
 * - [2] Synapse (right flank on entrance)
 * - [3] Bogor Livable City (sheer half-body archive gateway card)
 */

export const PROJECTS_DATA = [
  {
    id: 'saintara',
    slug: 'saintara',
    shortIndex: '01',
    title: 'Saintara',
    tagline: 'Personality Test Package & Assessment Portal',
    fullTitle: 'Saintara',
    year: '2025',
    image: '/saintara-overview.svg',
    logo: '/saintara-logo.png',
    categoryPills: [],
    disciplineBadge: 'Client UI/UX',
    cardDescription:
      'Web-based personality assessment portal and guided test flow crafted for Qbest Saintara.',
    overview:
      'Designed as a website prototype for Qbest Saintara that bridges users to a personality test, with the core test flow already prepared by the client. Rather than designing the test flow itself, the work centers on shaping the surrounding web experience across both customer and admin perspectives.',
    processNote:
      'Focused on keeping the design clear, structured, and trustworthy workflows in Figma, so both customers and admins can navigate their tasks effortlessly',
    client: 'Client - Qbest Saintara',
    role: 'UI/UX Designer',
    duration: '2 Months · 2025',
    projectUrl: 'https://bit.ly/saintara-mockup',
    projectUrlLabel: 'Open Interactive Prototype',
    isExternal: true,
    stacks: [
      {
        name: 'Figma',
        icon: '/figma-logo.svg',
      },
    ],
  },
  {
    id: 'eyva',
    slug: 'eyva',
    shortIndex: '02',
    title: 'Eyva',
    tagline: 'Smart Focus & Break Companion',
    fullTitle: 'Eyva',
    year: '2026',
    image: '/eyva-overview.svg',
    logo: '/eyva-logo.png',
    categoryPills: ['Web App', 'Smart Study Companion'],
    disciplineBadge: 'UI/UX + Frontend',
    cardDescription:
      'Focus timer and webcam drowsiness tracker designed and engineered with Next.js, React, and WebRTC.',
    overview:
      'Designed and built as a drowsiness-monitoring web application for students and learners to sustain healthy focus. The platform supports structured focus sessions and guides users into a break session whenever drowsiness is detected.',
    processNote:
      'Shaped both the visual interface and frontend flow so real-time monitoring feels less like a strict alert system and more like a quiet, supportive companion that gently encourages rest when needed.',
    client: 'Academic Project',
    role: 'UI/UX Designer & Frontend Developer',
    duration: '3 Months · 2026',
    projectUrl: 'https://eyva-smart-study.vercel.app/',
    projectUrlLabel: 'Open Website',
    isExternal: true,
    stacks: [
      {
        name: 'Figma',
        icon: '/figma-logo.svg',
      },
      {
        name: 'Next.js',
        icon: '/nextjs-icon.svg',
      },
      {
        name: 'React',
        icon: '/react-logo.svg',
      },
      {
        name: 'WebRTC MediaDevices',
        icon: '/webrtc-logo.svg',
      },
      {
        name: 'Tailwind CSS',
        icon: '/tailwind-logo.svg',
      },
    ],
  },
  {
    id: 'synapse',
    slug: 'synapse',
    shortIndex: '03',
    title: 'Synapse',
    tagline: 'Interactive Study Experience',
    fullTitle: 'Synapse',
    year: '2026',
    image: '/synapse-overview.svg',
    logo: '/synapse-logo.png',
    categoryPills: ['Mobile App', 'E-Learning Platform'],
    disciplineBadge: 'Mobile UI/UX',
    cardDescription:
      'Mobile e-learning prototype exploring structured, intuitive self-paced study flows in Figma.',
    overview:
      'Designed as a mobile learning prototype for a Probability and Statistics course, developed in collaboration with the course lecturer. Built around the student experience, the app brings course materials and interactive study tools together in a straightforward, accessible format.',
    processNote:
      'Working from a brief that favored simplicity over novelty, I focused on translating broad academic needs into a clear, practical student experience. Inspired by how synapses connect and pass signals, the interface aims to make learning and exchanging information feel direct, helpful, and free of clutter.',
    client: 'Academic Project',
    role: 'UI/UX Designer',
    duration: '1 Month · 2026',
    projectUrl: 'https://bit.ly/synapse-mockup',
    projectUrlLabel: 'Open Interactive Prototype',
    isExternal: true,
    stacks: [
      {
        name: 'Figma',
        icon: '/figma-logo.svg',
      },
    ],
  },
  {
    id: 'bogorlivablecity',
    slug: 'bogorlivablecity',
    shortIndex: '04',
    title: 'Bogor Livable City',
    tagline: 'Interactive WebGIS & Urban Livability Analytics',
    fullTitle: 'Bogor Livable City',
    year: '2026',
    image: '/bogorlivablecity-overview.svg',
    logo: '/bogorlivablecity-logo.png',
    categoryPills: ['Web App', 'Spatial Analytics'],
    disciplineBadge: 'WebGIS UI/UX',
    cardDescription:
      'Interactive WebGIS interface organizing spatial layers and urban livability indicators for Bogor.',
    overview:
      'An academic UI/UX concept for an interactive WebGIS and spatial analytics platform examining urban livability across Bogor, translating dense map layers and civic metrics into an intelligible interface.',
    processNote:
      'Balanced map-first spatial exploration with scannable analytical drawers so multi-layered urban data stays readable without crowding the map.',
    client: 'Academic Project',
    role: 'UI/UX Designer',
    duration: '2 Months · 2026',
    projectUrl: 'https://bit.ly/bogorlivablecity-prototype',
    projectUrlLabel: 'Open Interactive Prototype',
    isExternal: true,
    stacks: [
      {
        name: 'Figma',
        icon: '/figma-logo.svg',
      },
    ],
  },
]

export function getProjectBySlug(slug) {
  if (!slug) return null
  const normalized = slug.toLowerCase().trim()
  return (
    PROJECTS_DATA.find(
      (p) =>
        p.slug.toLowerCase() === normalized ||
        p.id.toLowerCase() === normalized ||
        p.shortIndex === normalized
    ) || null
  )
}
