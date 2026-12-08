export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  category: 'web' | 'uiux' | 'graphic' | 'upcoming';
  status: 'live' | 'showcase' | 'in-progress';
  liveUrl?: string;
  year: string;
  featured: boolean;
  summary: string;
  role: string[];
  tools: string[];
  visual: { image: string; alt: string };
  highlights: string[];
  sections: { title: string; body: string }[];
  outcomes: string;
};

export const projects: Project[] = [
  {
    slug: 'ember-and-oak',
    title: 'Ember & Oak',
    subtitle: 'Bespoke Hospitality & Culinary Website',
    category: 'web',
    status: 'live',
    liveUrl: 'https://ember-oak-xiqs.netlify.app/',
    year: '2025',
    featured: true,
    summary:
      'A rich, atmospheric digital flagship designed and engineered for Ember & Oak—combining editorial typography, tactile visual storytelling, and frictionless reservation flows.',
    role: ['Website Development', 'UI/UX Direction', 'Responsive Architecture'],
    tools: ['HTML5 / Modern CSS', 'JavaScript', 'Netlify CI/CD'],
    visual: {
      image: '/projects/ember-and-oak.jpg',
      alt: 'Live preview of Ember & Oak bespoke wood-fired hospitality website (ember-oak-xiqs.netlify.app)',
    },
    highlights: [
      'Atmospheric palette calibrated for upscale hospitality and culinary storytelling',
      'Fluid mobile-first showcase layout with zero layout shift',
      'Deployed on Netlify edge CDN for sub-second global load times',
    ],
    sections: [
      {
        title: 'Overview',
        body: 'Ember & Oak required a digital presence capable of translating physical warmth, craft, and curated dining aesthetics onto mobile and desktop screens without clutter.',
      },
      {
        title: 'Design & Engineering Approach',
        body: 'I structured the experience around generous negative space, crisp serif/sans pairings, and clear visual hierarchy so visitors move effortlessly from brand story to action.',
      },
      {
        title: 'Execution & Performance',
        body: 'Built with clean semantic markup, responsive grid systems, and optimized asset delivery hosted live at ember-oak-xiqs.netlify.app.',
      },
    ],
    outcomes:
      'Live production website delivering fast load performance across mobile networks and a cohesive, high-trust brand impression.',
  },
  {
    slug: 'lena-okoro',
    title: 'Lena Okoro',
    subtitle: 'Executive Personal Brand & Editorial Website',
    category: 'web',
    status: 'live',
    liveUrl: 'https://lena-okoro-ufah.netlify.app/',
    year: '2025',
    featured: true,
    summary:
      'An editorial personal brand platform built for Lena Okoro—crafted to spotlight authority, featured work, and direct client engagement with refined typographic poise.',
    role: ['Website Development', 'Brand Web Design', 'Interaction Polish'],
    tools: ['Modern CSS', 'JavaScript', 'Responsive Grid', 'Netlify'],
    visual: {
      image: '/projects/lena-okoro.jpg',
      alt: 'Live preview of Lena Okoro executive personal brand and advisory website (lena-okoro-ufah.netlify.app)',
    },
    highlights: [
      'Editorial asymmetric grid tailored for personal authority and storytelling',
      'Clean section pacing that keeps visitors engaged from hero to contact',
      'Fully responsive typography and touch-friendly mobile navigation',
    ],
    sections: [
      {
        title: 'Overview',
        body: 'Personal brands live or die by clarity and credibility. For Lena Okoro, the objective was an understated yet commanding online home that positions her work at an international standard.',
      },
      {
        title: 'Visual System',
        body: 'By pairing disciplined grid alignment with expressive headlines and restrained accent tones, the interface lets photography and copy carry the narrative.',
      },
      {
        title: 'Live Deployment',
        body: 'Engineered from scratch and deployed at lena-okoro-ufah.netlify.app with cross-browser compatibility and crisp responsive scaling.',
      },
    ],
    outcomes:
      'Live personal brand flagship providing a polished central hub for speaking, collaborations, and client inquiries.',
  },
  {
    slug: 'ui-ux-app-systems',
    title: 'UI/UX & App Systems Vault',
    subtitle: 'Mobile App Interfaces, SaaS Dashboards & Design Systems',
    category: 'uiux',
    status: 'showcase',
    year: '2025–2026',
    featured: true,
    summary:
      'A dedicated showcase slot for my UI/UX product designs, mobile app wireframes, and interactive Figma component systems—curated and ready for upcoming full case-study uploads.',
    role: ['UI/UX Design', 'App Prototyping', 'Design Systems'],
    tools: ['Figma', 'React Native / Next.js', 'Interactive Prototyping'],
    visual: {
      image: '/projects/uiux-app-systems.jpg',
      alt: 'Mobile app UI/UX interface and SaaS design system workspace',
    },
    highlights: [
      'End-to-end mobile app user flows, dark/light design tokens & component libraries',
      'Conversion-engineered SaaS dashboards and fintech/lifestyle prototypes',
      'Dedicated gallery slot ready for individual UI/UX & app case studies',
    ],
    sections: [
      {
        title: 'Discipline Focus',
        body: 'This dedicated pane represents my UI/UX and application architecture practice—bridging user research, wireframing, interactive prototyping, and developer-ready handoff systems.',
      },
      {
        title: 'Design Methodology',
        body: 'Every mobile screen and web dashboard is structured around clear thumb-zone ergonomics, accessible contrast ratios, and modular component reuse.',
      },
      {
        title: 'Expanding Archive',
        body: 'Individual interactive prototypes and mobile app case studies are continuously added here as client NDAs conclude and builds ship.',
      },
    ],
    outcomes:
      'Modular UI/UX & App showcase ready for individual project uploads and client walkthroughs.',
  },
  {
    slug: 'graphic-design-identity-vault',
    title: 'Graphic Design & Visual Identity',
    subtitle: 'Brand Marks, Campaign Posters & Social Art Direction',
    category: 'graphic',
    status: 'showcase',
    year: '2025–2026',
    featured: true,
    summary:
      'A dedicated visual space representing my graphic design portfolio—encompassing logo systems, typography specimens, promotional flyers, and digital brand collateral.',
    role: ['Graphic Design', 'Brand Identity', 'Art Direction'],
    tools: ['Adobe Illustrator', 'Photoshop', 'Figma', 'Typography Systems'],
    visual: {
      image: '/projects/graphic-identity-vault.jpg',
      alt: 'Graphic design brand identity specimen, campaign posters, and color swatches',
    },
    highlights: [
      'Distinctive logo marks, monograms, and cohesive brand color/type guidelines',
      'High-impact event, creator, and product launch posters',
      'Dedicated archive ready to showcase individual graphic design pieces',
    ],
    sections: [
      {
        title: 'Visual Craft',
        body: 'Before code brings an experience to life, graphic design establishes its soul. This section houses my identity design, poster art direction, and social visual systems.',
      },
      {
        title: 'Systems Over One-Offs',
        body: 'Whether crafting a minimalist brand mark or an editorial campaign flyer, every graphic deliverable is built on balanced grid geometry and deliberate color psychology.',
      },
      {
        title: 'Portfolio Expansion',
        body: 'High-resolution brand boards, flyers, and identity guidelines can be dropped directly into this showcase archive at any time.',
      },
    ],
    outcomes:
      'Dedicated brand & graphic design showcase slot integrated seamlessly into the ARIES® portfolio.',
  },
  {
    slug: 'lumiere-visuals-photography',
    title: 'Studio Lumière (In Production)',
    subtitle: 'Bespoke Visual Portfolio for an Editorial Photographer',
    category: 'upcoming',
    status: 'in-progress',
    year: '2026',
    featured: true,
    summary:
      'Currently in active development: an ultra-minimal, gallery-grade website and print booking platform engineered for a commercial and editorial photographer.',
    role: ['Website Development', 'Art Direction', 'Gallery UX Engineering'],
    tools: ['Next.js', 'TypeScript', 'CSS Grid', 'Optimized Image Pipeline'],
    visual: {
      image: '/projects/studio-lumiere.jpg',
      alt: 'Studio Lumière upcoming photographer portfolio interface preview',
    },
    highlights: [
      'Zero-compression lightbox & aspect-ratio-aware masonry galleries',
      'Commission booking flow & private client proofing experience',
      'Launching soon — preview architecture available upon request',
    ],
    sections: [
      {
        title: 'Project Status (In the Works)',
        body: 'This project is currently in active build and serves as a live preview placeholder in my portfolio. Final client photography and domain launch are scheduled shortly.',
      },
      {
        title: 'Architectural Vision',
        body: 'Photographers need interfaces that disappear behind their frames. I am engineering an adaptive gallery system with smooth slide transitions, lens/EXIF metadata tags, and instant mobile swiping.',
      },
      {
        title: 'Technical Priorities',
        body: 'Progressive image loading, next-gen AVIF/WebP delivery, and hardware-accelerated layout transitions ensure high-resolution galleries feel instantaneous.',
      },
    ],
    outcomes:
      'Currently in active development. Full case study and live URL will be published immediately upon client launch.',
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
