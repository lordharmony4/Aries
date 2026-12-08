export type Service = {
  slug: string;
  num: string;
  tag: string;
  title: string;
  summary: string;
  value: string;
  timeline: string;
  deliverables: string[];
};

export const services: Service[] = [
  {
    slug: 'web-development',
    num: '01',
    tag: 'Web Engineering',
    title: 'Website Development',
    summary: 'Flagship websites engineered for speed, authority, and conversion.',
    timeline: '2 – 4 Weeks',
    value:
      'Your website is your highest-leverage digital storefront. I architect and code fast, responsive, SEO-ready websites—from personal brand flagships to hospitality and commercial platforms.',
    deliverables: [
      'Custom Next.js, React & TypeScript Web Builds',
      'Personal Brand, Agency & Hospitality Websites',
      'High-Converting Product Landing Pages',
      'Edge Deployment, Speed Optimization & Technical SEO',
    ],
  },
  {
    slug: 'app-development',
    num: '02',
    tag: 'Product & Mobile',
    title: 'App Development',
    summary: 'Scalable mobile apps and interactive web applications built end-to-end.',
    timeline: '4 – 8 Weeks',
    value:
      'Turning product concepts into intuitive, reliable applications. I build responsive web apps, booking engines, client portals, and cross-platform mobile experiences with clean state architecture.',
    deliverables: [
      'Full-Stack Web Applications & SaaS Dashboards',
      'Cross-Platform Mobile App Interfaces & MVPs',
      'API Integrations, Auth & Database Workflows',
      'Interactive Client Portals & Booking Systems',
    ],
  },
  {
    slug: 'ui-ux-design',
    num: '03',
    tag: 'Interface Systems',
    title: 'UI / UX Design',
    summary: 'Human-centered user journeys, wireframes, and scalable design systems.',
    timeline: '1 – 3 Weeks',
    value:
      'Great interfaces feel effortless because every spacing token, typographic hierarchy, and user flow is solved intentionally. I craft high-contrast UI/UX systems that elevate product trust.',
    deliverables: [
      'User Research, Flows & Low/High-Fidelity Wireframes',
      'Interactive Figma Prototypes & Micro-Interactions',
      'Design Systems, Component Libraries & Style Guides',
      'Mobile & Web UX Audits & Interface Overhauls',
    ],
  },
  {
    slug: 'graphic-design',
    num: '04',
    tag: 'Visual Identity',
    title: 'Graphic Design',
    summary: 'Distinctive brand identities, campaign posters, and visual collateral.',
    timeline: '1 – 2 Weeks',
    value:
      'Visual consistency makes a brand instantly recognizable across every touchpoint. From custom marks and typography systems to launch flyers and social art direction, I design graphics that command a stare.',
    deliverables: [
      'Logo Marks & Complete Visual Identity Systems',
      'Event, Music & Commercial Campaign Posters',
      'Social Media Art Direction & Brand Templates',
      'Pitch Decks, Packaging & Print-Ready Collateral',
    ],
  },
  {
    slug: 'others-in-the-works',
    num: '05',
    tag: 'Studio Lab · R&D',
    title: 'Others in the Works',
    summary: 'Creator partnerships (@badlikearies), AI workflows & experimental builds.',
    timeline: 'Ongoing / Custom',
    value:
      'Beyond core client builds, the ARIES® studio actively ships creator campaigns under @badlikearies, AI-assisted business automations, and upcoming digital products currently in development.',
    deliverables: [
      'Influencer & Brand Storytelling (@badlikearies)',
      'AI-Assisted Workflow & Content Automation Tools',
      'Upcoming Photographer & Creative Templates (2026)',
      'Custom Digital Consulting & Rapid Prototyping',
    ],
  },
];
