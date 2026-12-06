/**
 * Centralized dataset for Vezajiva's non-technical & leadership journey:
 * Organizations, event committees, competitions, and community initiatives.
 */

export const EXPERIENCES_DATA = [
  {
    id: 'gdgoc-ipb',
    title: 'Core Team Community & External',
    organization: 'GDGoC IPB (Google Developer Groups on Campus)',
    category: 'Community & Tech',
    year: '2026',
    images: ['/experience/gdgcomex.webp', '/experience/gdgcore.webp'],
    image: '/experience/gdgcomex.webp',
    hasCertificate: false,
    certificateImage: null,
    description:
      'Bridging developer student communities, initiating external tech collaborations, and facilitating interactive tech sharing ecosystems.',
    isFeatured: true,
  },
  {
    id: 'nova-essay',
    title: 'Runner-up Essay Competition',
    organization: 'Network of Visionary Academia',
    category: 'Achievement & Research',
    year: '2025',
    images: ['/experience/nova1.webp', '/experience/nova2.webp'],
    image: '/experience/nova1.webp',
    hasCertificate: true,
    certificateImage: '/experience/nova-ctf.webp',
    description:
      'Awarded 2nd place for structured problem-solving and critical analysis on contemporary challenges through research-backed essay formulation.',
    isFeatured: true,
  },
  {
    id: 'journal-published',
    title: 'Journal Publication',
    organization: 'Djtechno : Jurnal Teknologi Informasi',
    category: 'Scientific Publication',
    year: '2025',
    images: ['/experience/articlepublished.webp'],
    image: '/experience/articlepublished.webp',
    hasCertificate: false,
    actionType: 'pdf',
    actionLabel: 'Read Article',
    pdfUrl: '/jurnal-saintara.pdf',
    description:
      'Co-authored a peer-reviewed research paper titled "Analisis dan Perancangan Sistem Informasi Layanan Tes Kepribadian SAINTARA Berbasis Website" published in Djtechno: Jurnal Teknologi Informasi (DOI: 10.46576/djtechno.v6i3.7988).',
    isFeatured: false,
  },
  {
    id: 'pkm-gft',
    title: 'PKM-GFT Internal Pass & Simbelmawa Upload',
    organization: 'IPB University & Simbelmawa',
    category: 'Scientific Innovation',
    year: '2026',
    images: ['/experience/pkm1.webp', '/experience/pkm2.webp'],
    image: '/experience/pkm1.webp',
    hasCertificate: false,
    certificateImage: null,
    description:
      "Passed IPB University's internal selection and officially submitted a scientific futuristic concept paper (PKM-GFT) to Simbelmawa.",
    isFeatured: false,
  },
  {
    id: 'it-fest-lo',
    title: 'IT Fest Liaison Officer',
    organization: 'IT Festival IPB',
    category: 'Event Coordination',
    year: '2025',
    images: ['/experience/lo.webp'],
    image: '/experience/lo.webp',
    hasCertificate: false,
    certificateImage: null,
    description:
      'Acted as the main point of contact for two competition teams, coordinating participant communications, event logistics, and administrative documentation for certificates and prizes.',
    isFeatured: true,
  },
  {
    id: 'it-fest-humas',
    title: 'IT Fest Public Relation',
    organization: 'IT Festival IPB',
    category: 'Public Relations',
    year: '2025',
    images: ['/experience/humas.webp'],
    image: '/experience/humas.webp',
    hasCertificate: false,
    certificateImage: null,
    description:
      'Executed social media campaign strategies and promotional Instagram Reels for IT Festival 2025, boosting event visibility and organic audience engagement.',
    isFeatured: false,
  },
  {
    id: 'mc-site-62',
    title: 'Master of Ceremonies (MC)',
    organization: 'Pembekalan SITE 62',
    category: 'Public Speaking',
    year: '2025',
    images: ['/experience/mc1.webp', '/experience/mc2.webp'],
    image: '/experience/mc1.webp',
    hasCertificate: false,
    certificateImage: null,
    description:
      'Led event flow and audience engagement as Master of Ceremonies for Road to SITE 62, an onboarding session for incoming Software Engineering Technology students at IPB University.',
    isFeatured: false,
  },
  {
    id: 'ruma-treasurer',
    title: 'Treasurer',
    organization: 'Social Mini Project (RUMA)',
    category: 'Leadership & Finance',
    year: '2026',
    images: ['/experience/treasurer.webp'],
    image: '/experience/treasurer.webp',
    hasCertificate: false,
    certificateImage: null,
    description:
      'Managed event budgeting, vendor coordination, and fundraising via Instagram and direct outreach, raising over IDR 1,000,000 for the RUMA charity program.',
    isFeatured: false,
  },
  {
    id: 'ruma-volunteer',
    title: 'Volunteer',
    organization: 'Social Mini Project (RUMA)',
    category: 'Social Impact',
    year: '2026',
    images: ['/experience/volunteer.webp'],
    image: '/experience/volunteer.webp',
    hasCertificate: true,
    certificateImage: null,
    actionType: 'link',
    actionLabel: 'View Article',
    articleUrl:
      'https://www.kompasiana.com/velovevexia8134/6a030ecced64155b675730c2/mahasiswa-ipb-kenalkan-edukasi-emosi-dasar-bagi-anak-panti-asuhan-al-atiqiyyah-kota-bogor',
    description:
      'Initiated and facilitated social-emotional learning sessions on basic emotional intelligence for children at Panti Asuhan Al-Atiqiyyah, Bogor.',
    isFeatured: false,
  },
]

/**
 * 4 Scalable Core Identity Pillars:
 * Grouping all 8 experiences into permanent, scalable competence pillars.
 */
export const EXPERIENCE_PILLARS = [
  {
    id: 'community-tech',
    title: 'Community & Tech Ecosystem',
    tagline: 'Developer Community & Strategic Partnerships',
    categoryBadge: 'Community & Tech',
    itemIds: ['gdgoc-ipb'],
  },
  {
    id: 'competition-innovation',
    title: 'Competition & Scientific Innovation',
    tagline: 'National Writing & Futuristic Proposals',
    categoryBadge: 'Achievement & Research',
    itemIds: ['nova-essay', 'journal-published', 'pkm-gft'],
  },
  {
    id: 'event-pr',
    title: 'Event Orchestration & Public Relations',
    tagline: 'VIP Liaison, Media Relations & MC Onboarding',
    categoryBadge: 'Communication & Media',
    itemIds: [ 'it-fest-humas', 'it-fest-lo', 'mc-site-62'],
  },
  {
    id: 'leadership-social',
    title: 'Leadership & Social Impact',
    tagline: 'Financial Governance & Community Empowerment',
    categoryBadge: 'Leadership & Service',
    itemIds: ['ruma-volunteer', 'ruma-treasurer'],
  },
]
