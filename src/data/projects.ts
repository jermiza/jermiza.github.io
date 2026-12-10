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

// Ordered from most recent initiatives & active systems toward earlier builds.
export const projects: ProjectItem[] = [
  {
    id: 'hopehub',
    number: '01',
    name: 'HopeHub',
    category: 'Humanitarian Information System',
    filterCategories: ['Business Systems', 'Web Applications'],
    nature: 'professional',
    natureLabel: 'Professional Project · ASB Georgia & Armenia',
    status: 'Production system supporting 70,000+ individual records',
    role: 'Backend-focused Software Engineer',
    featured: true,
    description:
      'An internal humanitarian information management platform supporting over 70,000 individual records, monthly payment-related operations, beneficiary registration, program administration, and operational reporting.',
    highlights: [
      '70,000+ individual records & monthly payment operations',
      'Family, individual, application & program relationship modeling',
      'Role-based access controls & sensitive record handling',
      'Vulnerability classification & advanced record filtering',
      'Field visit management & administrative reporting',
      'Third-party API integrations & query optimization',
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
      'An intelligent recruitment platform designed to automate asynchronous CV extraction, candidate evaluation, and vacancy matching.',
    highlights: [
      'Bulk CV uploading & PDF processing',
      'AI-powered resume analysis via OpenAI API',
      'Structured candidate data extraction in PostgreSQL JSONB',
      'Candidate-to-vacancy matching',
      'Asynchronous Laravel queue job processing',
      'Recruitment dashboard, vacancy management & secure access',
    ],
    technologies: ['Laravel 12', 'PostgreSQL', 'JSONB', 'OpenAI API', 'Tailwind CSS', 'Sanctum', 'Queues'],
  },
  {
    id: 'winepass',
    number: '03',
    name: 'WinePass',
    category: 'SaaS / NFC / Product Authentication',
    filterCategories: ['AI & SaaS', 'Business Systems'],
    nature: 'independent',
    natureLabel: 'Independent Product Initiative',
    status: 'Independent product architecture & development initiative',
    role: 'Product Architect & Full-Stack Engineer',
    featured: true,
    description:
      'A multi-tenant platform designed to connect physical wine products with digital identities through NFC verification and scan analytics.',
    highlights: [
      'Multi-tenant organization management',
      'NFC-based product identification & verification',
      'Scan analytics & fraud detection rules',
      'Geographic validation',
      'Filament administrative dashboard',
      'Multilingual customer & admin interfaces',
    ],
    technologies: ['Laravel', 'React', 'PostgreSQL', 'Filament', 'Sanctum', 'NFC'],
  },
  {
    id: 'sqr-digital-ordering',
    number: '04',
    name: 'SQR Digital Ordering',
    category: 'Digital Ordering / SaaS',
    filterCategories: ['Web Applications', 'Business Systems'],
    nature: 'independent',
    natureLabel: 'Freelance / Product Build',
    status: 'Recent independent & client product work',
    role: 'Full-Stack Software Engineer',
    description:
      'A digital ordering platform engineered for hospitality workflows, bridging customer menu interaction with backend order and payment operations.',
    highlights: [
      'API-driven order & catalog management',
      'Authentication, access controls & payment workflows',
      'Relational data modeling & administrative tooling',
      'Responsive web ordering experience & Linux deployment',
    ],
    technologies: ['PHP', 'Laravel', 'MySQL', 'REST APIs', 'Vue.js', 'Linux'],
  },
  {
    id: 'ptc-translation-platform',
    number: '05',
    name: 'PTC Translation Platform',
    category: 'SaaS / LLM Translation',
    filterCategories: ['AI & SaaS', 'Web Applications'],
    nature: 'professional',
    natureLabel: 'International Remote · OnTheGoSystems',
    status: 'Production SaaS product engineering (Jan 2024 — Sep 2026)',
    role: 'Backend Software Engineer',
    description:
      'End-to-end backend services and React/TypeScript UI engineering for a production translation platform featuring an LLM integration layer and high-scale MySQL optimizations.',
    highlights: [
      'Ruby on Rails backend services & React/TypeScript UI',
      'LLM integration layer for ChatGPT translation analysis',
      'Query optimization eliminating repeated DB scan bottlenecks',
      'Safe MySQL migrations (unique indexes, generated columns, backfills)',
      'End-to-end test pipelines & GitLab CI/CD optimization',
    ],
    technologies: ['Ruby on Rails', 'React', 'TypeScript', 'MySQL', 'LLM APIs', 'GitLab CI/CD'],
  },
  {
    id: 'ski-boom-gudauri',
    number: '06',
    name: 'Ski Boom Gudauri',
    category: 'Booking / Tourism',
    filterCategories: ['Web Applications', 'Business Systems'],
    nature: 'professional',
    natureLabel: 'Client Production Platform',
    status: 'Live production website',
    role: 'Full-Stack Developer',
    description:
      'A modern rental and booking platform for ski and snowboard equipment and lessons in Gudauri, Georgia.',
    highlights: [
      'Equipment catalog & booking interface',
      'Multilingual content & lesson information',
      'Laravel & Filament administrative management',
      'Next.js responsive frontend & Linux/Nginx deployment',
    ],
    technologies: ['Laravel', 'Next.js', 'Filament', 'MySQL', 'Nginx', 'Linux'],
    website: 'https://gudauriboom.com',
  },
  {
    id: 'proxify-client-platforms',
    number: '07',
    name: 'SellerPoint, Easy PLU & AYO',
    category: 'Logistics & Training Systems',
    filterCategories: ['Web Applications', 'Business Systems'],
    nature: 'professional',
    natureLabel: 'International Remote · Proxify',
    status: 'Commercial client applications (Jul 2023 — Sep 2025)',
    role: 'Full-Stack Developer',
    description:
      'Multi-client engineering across logistics, retail training, and domain management platforms featuring Amazon Seller API throttling and automated test suites.',
    highlights: [
      'Amazon Seller API integration with token-bucket rate-limit throttling',
      'Laravel, Vue.js, Nuxt 3, Livewire & Alpine.js feature delivery',
      'PostgreSQL & CockroachDB data workflows + Strapi CMS',
      'Kubernetes deployment workflows & Pest automated test suites',
    ],
    technologies: ['Laravel', 'Vue.js', 'Nuxt 3', 'PostgreSQL', 'CockroachDB', 'Kubernetes', 'Pest'],
  },
  {
    id: 'supra-pos',
    number: '08',
    name: 'SUPRA POS',
    category: 'Business Management / POS',
    filterCategories: ['Business Systems'],
    nature: 'professional',
    natureLabel: 'Independent / Business System',
    status: 'Production / commercial system architecture',
    role: 'Backend & Full-Stack Developer',
    description:
      'A Laravel-powered restaurant point-of-sale and operational management API designed around waitstaff, kitchen, shift, and table workflows.',
    highlights: [
      'Device & shift management',
      'Table & order processing APIs',
      'Kitchen & waitstaff workflow coordination',
      'Product catalog management',
    ],
    technologies: ['Laravel', 'PHP', 'REST APIs', 'MySQL'],
  },
  {
    id: 'profy-matching-platform',
    number: '09',
    name: 'Profy Matching Platform & Portal',
    category: 'Service Marketplace',
    filterCategories: ['Business Systems', 'Web Applications'],
    nature: 'professional',
    natureLabel: 'International Remote · Home Jini',
    status: 'Production marketplace software (Jun 2022 — Jul 2023)',
    role: 'Backend Developer',
    description:
      'Service marketplace backend and management portal connecting customers with service providers via task-matching and booking APIs.',
    highlights: [
      'Task matching, service booking & operational workflows in Yii2',
      'Administrative dashboards & components in Laravel & Filament',
      'API design, staging/production debugging & DigitalOcean deployment',
    ],
    technologies: ['Yii2', 'Laravel', 'Filament', 'PHP', 'MySQL', 'DigitalOcean', 'Apache2'],
  },
  {
    id: 'asb-georgia-website',
    number: '10',
    name: 'ASB Georgia Website',
    category: 'Corporate Website / CMS',
    filterCategories: ['Web Applications'],
    nature: 'professional',
    natureLabel: 'Professional Project · ASB Georgia & Armenia',
    status: 'Live organizational website',
    role: 'Full-Stack Developer',
    description:
      'A public-facing organizational website with dynamic content management, banners, location management, and administrative functionality.',
    highlights: [
      'Dynamic content & banner management',
      'Rich text editing with CKEditor',
      'Location management & responsive pages',
    ],
    technologies: ['Laravel', 'Vue.js', 'CKEditor', 'MySQL'],
    website: 'https://asb.ge',
  },
  {
    id: 'pacman-educational-quiz',
    number: '11',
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
      'Six progressive game levels',
      'Interactive quiz mechanics',
      'Browser-based Phaser 3 gameplay',
    ],
    technologies: ['JavaScript', 'Phaser 3'],
    website: 'https://pacman.asb.ge',
  },
  {
    id: 'avail-catalogue',
    number: '12',
    name: 'Avail Catalogue (AvailCat)',
    category: 'Automotive Inventory Software',
    filterCategories: ['Business Systems'],
    nature: 'professional',
    natureLabel: 'International Remote · Nordic Car Company',
    status: 'Production automotive catalogue system (2020 — 2021)',
    role: 'PHP Developer',
    description:
      'Automotive catalogue and inventory software supporting high-volume car-part search, RBAC, and Redis caching.',
    highlights: [
      'Catalogue browsing, search & administrative operations',
      'RBAC authentication & SQL index optimization',
      'Redis & Laravel Cache performance tuning + Postman API docs',
    ],
    technologies: ['PHP', 'Laravel', 'MySQL', 'Redis', 'Docker', 'GitLab'],
  },
  {
    id: 'macinspect',
    number: '13',
    name: 'MacInspect',
    category: 'macOS Application',
    filterCategories: ['Business Systems'],
    nature: 'independent',
    natureLabel: 'Independent Native Application',
    status: 'Independent application project',
    role: 'macOS Developer',
    description:
      'A native macOS hardware diagnostic application designed to simplify inspecting and evaluating Mac computers.',
    highlights: [
      'Battery, keyboard & USB diagnostics',
      'Display dead-pixel, camera, mic & speaker testing',
      'Diagnostic report generation',
    ],
    technologies: ['Swift', 'SwiftUI', 'macOS'],
  },
  {
    id: 'lost-ge',
    number: '14',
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
      'Semantic search & vector embeddings (pgvector)',
      'Geographic search (PostGIS) & structured listings',
    ],
    technologies: ['Laravel', 'PostgreSQL', 'pgvector', 'PostGIS'],
  },
  {
    id: 'mobile-experiments',
    number: '15',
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
