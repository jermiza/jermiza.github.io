export type ProjectFilterCategory =
  | 'All'
  | 'Web Applications'
  | 'AI & SaaS'
  | 'Mobile'
  | 'Business Systems';

export type ProjectNature = 'professional' | 'independent' | 'concept';

export interface MobileInitiative {
  name: string;
  summary: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  name: string;
  category: string;
  filterCategories: Exclude<ProjectFilterCategory, 'All'>[];
  nature: ProjectNature;
  natureLabel: string;
  status: string;
  role: string;
  featured?: boolean;
  description: string;
  highlights: string[];
  technologies: string[];
  website?: string;
  github?: string;
  screenshot?: string;
  privacyNote?: string;
  subInitiatives?: MobileInitiative[];
}

export const projectFilterCategories: ProjectFilterCategory[] = [
  'All',
  'Web Applications',
  'AI & SaaS',
  'Mobile',
  'Business Systems',
];

export const projects: ProjectItem[] = [
  {
    id: 'hopehub',
    number: '01',
    name: 'HopeHub',
    category: 'Humanitarian Information System',
    filterCategories: ['Business Systems', 'Web Applications'],
    nature: 'professional',
    natureLabel: 'Professional Project · ASB Georgia',
    status: 'Production system developed at ASB Georgia',
    role: 'Full-Stack Developer',
    featured: true,
    description:
      'A humanitarian information management platform designed to support beneficiary registration, program administration, application processing, payments, household data, and operational reporting.',
    highlights: [
      'Family and individual beneficiary management',
      'Application processing',
      'Program administration',
      'Payment records',
      'Vulnerability classification',
      'Advanced search and filtering',
      'Field visit management',
      'Activity and incident reporting',
    ],
    technologies: ['Laravel', 'PHP', 'Vue.js', 'MySQL', 'REST APIs'],
    privacyNote:
      'Private beneficiary records and internal screenshots are intentionally omitted for data protection.',
  },
  {
    id: 'ai-recruitment-assistant',
    number: '02',
    name: 'AI Recruitment Assistant',
    category: 'AI / SaaS',
    filterCategories: ['AI & SaaS', 'Web Applications'],
    nature: 'independent',
    natureLabel: 'Independent Product',
    status: 'Independent product under development',
    role: 'Architect & Full-Stack Engineer',
    featured: true,
    description:
      'An intelligent recruitment platform designed to automate CV processing, candidate evaluation, and vacancy matching.',
    highlights: [
      'Bulk CV uploading',
      'PDF processing',
      'AI-powered resume analysis',
      'Structured candidate data extraction',
      'Candidate-to-vacancy matching',
      'Background job processing',
      'Recruitment dashboard',
      'Vacancy management',
      'Secure document access',
    ],
    technologies: ['Laravel 12', 'PostgreSQL', 'OpenAI API', 'Tailwind CSS', 'Sanctum', 'Queues'],
  },
  {
    id: 'winepass',
    number: '03',
    name: 'WinePass',
    category: 'SaaS / NFC / Product Authentication',
    filterCategories: ['AI & SaaS', 'Business Systems'],
    nature: 'independent',
    natureLabel: 'Independent Product Initiative',
    status: 'Independent product architecture and development initiative',
    role: 'Product Architect & Full-Stack Engineer',
    featured: true,
    description:
      'A multi-tenant platform designed to connect physical wine products with digital identities through NFC technology.',
    highlights: [
      'Organization management',
      'NFC-based product identification',
      'Product authentication workflows',
      'Scan analytics',
      'Fraud detection rules',
      'Geographic validation',
      'Administrative dashboard',
      'Multilingual interfaces',
    ],
    technologies: ['Laravel', 'React', 'PostgreSQL', 'Filament', 'Sanctum', 'NFC'],
  },
  {
    id: 'ski-boom-gudauri',
    number: '04',
    name: 'Ski Boom Gudauri',
    category: 'Booking / Tourism',
    filterCategories: ['Web Applications', 'Business Systems'],
    nature: 'professional',
    natureLabel: 'Client Production Platform',
    status: 'Live production website',
    role: 'Full-Stack Developer',
    description:
      'A modern digital platform for ski and snowboard rental services in Gudauri, Georgia.',
    highlights: [
      'Equipment catalog',
      'Booking interface',
      'Multilingual content',
      'Ski and snowboard lesson information',
      'Administrative content management',
      'Responsive frontend',
      'API-driven architecture',
    ],
    technologies: ['Laravel', 'Next.js', 'Filament', 'MySQL', 'Nginx'],
    website: 'https://gudauriboom.com',
  },
  {
    id: 'supra-pos',
    number: '05',
    name: 'SUPRA POS',
    category: 'Business Management / POS',
    filterCategories: ['Business Systems'],
    nature: 'professional',
    natureLabel: 'Business Software System',
    status: 'Production / commercial system architecture',
    role: 'Backend & Full-Stack Developer',
    description:
      'A restaurant point-of-sale and operational management system designed around restaurant staff workflows.',
    highlights: [
      'Device management',
      'Shift management',
      'Table management',
      'Order processing',
      'Kitchen workflows',
      'Product management',
      'Waitstaff interfaces',
    ],
    technologies: ['Laravel', 'PHP', 'REST APIs'],
  },
  {
    id: 'asb-georgia-website',
    number: '06',
    name: 'ASB Georgia Website',
    category: 'Corporate Website / CMS',
    filterCategories: ['Web Applications'],
    nature: 'professional',
    natureLabel: 'Professional Project · ASB Georgia',
    status: 'Live organizational website',
    role: 'Full-Stack Developer',
    description:
      'A public-facing organizational website with dynamic content management and administrative functionality.',
    highlights: [
      'Content management',
      'Dynamic banners',
      'Rich text editing',
      'Location management',
      'Responsive pages',
    ],
    technologies: ['Laravel', 'Vue.js', 'CKEditor'],
    website: 'https://asb.ge',
  },
  {
    id: 'pacman-educational-quiz',
    number: '07',
    name: 'PacMan Educational Quiz',
    category: 'Interactive Web Application',
    filterCategories: ['Web Applications'],
    nature: 'professional',
    natureLabel: 'Professional Project · ASB Georgia',
    status: 'Live interactive web application',
    role: 'Frontend & Game Developer',
    description:
      'An interactive educational game combining classic arcade-inspired gameplay with structured quiz-based learning.',
    highlights: [
      'Six levels',
      'Interactive quizzes',
      'Game progression',
      'Browser-based gameplay',
    ],
    technologies: ['JavaScript', 'Phaser 3'],
    website: 'https://pacman.asb.ge',
  },
  {
    id: 'macinspect',
    number: '08',
    name: 'MacInspect',
    category: 'macOS Application',
    filterCategories: ['Business Systems'],
    nature: 'independent',
    natureLabel: 'Independent Native Application',
    status: 'Independent application project',
    role: 'macOS Developer',
    description:
      'A macOS hardware diagnostic application designed to simplify the process of inspecting and evaluating Mac computers.',
    highlights: [
      'Battery diagnostics',
      'Keyboard testing',
      'Display and dead pixel testing',
      'Microphone and speaker testing',
      'Camera testing',
      'USB inspection',
      'Diagnostic report generation',
    ],
    technologies: ['Swift', 'SwiftUI', 'macOS'],
  },
  {
    id: 'lost-ge',
    number: '09',
    name: 'Lost.ge',
    category: 'AI / Semantic Search',
    filterCategories: ['AI & SaaS', 'Web Applications'],
    nature: 'concept',
    natureLabel: 'Independent Product Concept',
    status: 'Independent product concept',
    role: 'System Architect & Developer',
    description:
      'An intelligent lost-and-found platform designed to connect people through semantic search and location-aware matching.',
    highlights: [
      'Conversational listing creation',
      'Semantic search',
      'Vector embeddings',
      'Geographic search',
      'Structured listing management',
    ],
    technologies: ['Laravel', 'PostgreSQL', 'pgvector', 'PostGIS'],
  },
  {
    id: 'mobile-experiments',
    number: '10',
    name: 'Mobile Application Experiments',
    category: 'Mobile Development',
    filterCategories: ['Mobile'],
    nature: 'concept',
    natureLabel: 'Independent Prototypes',
    status: 'Independent mobile prototypes & initiatives',
    role: 'Mobile Application Developer',
    description:
      'A focused collection of independent mobile application initiatives and functional prototypes exploring location-based services and everyday utility workflows.',
    highlights: [
      'Cross-platform mobile UI & state management',
      'Location services and Google Maps integration',
      'Firebase authentication and real-time data workflows',
      'REST API client integration',
    ],
    subInitiatives: [
      { name: 'Gamykole', summary: 'Ride-sharing application prototype' },
      { name: 'Evacuator', summary: 'Vehicle towing services prototype' },
      { name: 'Gudauri Instructors', summary: 'Instructor discovery concept' },
      { name: 'AutoRush', summary: 'Automotive service discovery prototype' },
    ],
    technologies: ['Flutter', 'Dart', 'Firebase', 'REST APIs', 'Google Maps'],
  },
];
