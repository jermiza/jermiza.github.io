export type SkillProficiencyTier = 'core' | 'applied' | 'emerging';

export interface SkillItem {
  name: string;
  tier: SkillProficiencyTier;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: SkillItem[];
}

export const skillTierLegend: {
  tier: SkillProficiencyTier;
  label: string;
  description: string;
}[] = [
  {
    tier: 'core',
    label: 'Core Expertise',
    description: 'Primary production stack used extensively across shipped systems',
  },
  {
    tier: 'applied',
    label: 'Applied Stack',
    description: 'Technologies actively used in commercial, client, and remote engagements',
  },
  {
    tier: 'emerging',
    label: 'Foundational & Exploratory',
    description: 'Newer capabilities, foundational languages, and recent architectural focus areas',
  },
];

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'Core production programming languages and foundational exploration',
    items: [
      { name: 'PHP', tier: 'core' },
      { name: 'JavaScript', tier: 'core' },
      { name: 'SQL', tier: 'core' },
      { name: 'TypeScript', tier: 'applied' },
      { name: 'Dart', tier: 'applied' },
      { name: 'Python (foundational)', tier: 'emerging' },
      { name: 'Rust (foundational)', tier: 'emerging' },
      { name: 'Swift', tier: 'emerging' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    subtitle: 'Server-side architecture, frameworks, webhooks, and third-party APIs',
    items: [
      { name: 'Laravel', tier: 'core' },
      { name: 'RESTful APIs', tier: 'core' },
      { name: 'OOP', tier: 'core' },
      { name: 'MVC', tier: 'core' },
      { name: 'SOLID', tier: 'core' },
      { name: 'Webhooks', tier: 'core' },
      { name: 'Third-party Integrations', tier: 'core' },
      { name: 'Symfony', tier: 'applied' },
      { name: 'Yii2', tier: 'applied' },
      { name: 'Filament', tier: 'applied' },
      { name: 'Node.js', tier: 'applied' },
      { name: 'Ruby on Rails', tier: 'applied' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Engineering',
    subtitle: 'Modern SPAs, server-driven UI, and responsive component systems',
    items: [
      { name: 'Vue.js', tier: 'core' },
      { name: 'HTML5', tier: 'core' },
      { name: 'CSS3', tier: 'core' },
      { name: 'Tailwind CSS', tier: 'core' },
      { name: 'Nuxt 3', tier: 'applied' },
      { name: 'React', tier: 'applied' },
      { name: 'Next.js', tier: 'applied' },
      { name: 'Livewire', tier: 'applied' },
      { name: 'Alpine.js', tier: 'applied' },
      { name: 'Strapi CMS', tier: 'applied' },
      { name: 'SwiftUI', tier: 'emerging' },
    ],
  },
  {
    id: 'data-performance',
    title: 'Data & Performance',
    subtitle: 'Relational modeling, query tuning, caching, and background job queues',
    items: [
      { name: 'MySQL', tier: 'core' },
      { name: 'Eloquent', tier: 'core' },
      { name: 'Schema Design', tier: 'core' },
      { name: 'Query Optimization', tier: 'core' },
      { name: 'Caching', tier: 'core' },
      { name: 'Queues & Background Jobs', tier: 'core' },
      { name: 'PostgreSQL', tier: 'applied' },
      { name: 'JSONB', tier: 'applied' },
      { name: 'Redis', tier: 'applied' },
      { name: 'Firebase / Firestore', tier: 'applied' },
      { name: 'CockroachDB', tier: 'applied' },
      { name: 'pgvector', tier: 'emerging' },
      { name: 'PostGIS', tier: 'emerging' },
    ],
  },
  {
    id: 'security-quality',
    title: 'Security & Quality',
    subtitle: 'Access control, validation, automated testing, and code reliability',
    items: [
      { name: 'JWT', tier: 'core' },
      { name: 'OAuth', tier: 'core' },
      { name: 'Laravel Sanctum', tier: 'core' },
      { name: 'RBAC', tier: 'core' },
      { name: 'Validation', tier: 'core' },
      { name: 'Code Review', tier: 'core' },
      { name: 'Debugging', tier: 'core' },
      { name: 'Unit Testing', tier: 'applied' },
      { name: 'API Testing', tier: 'applied' },
      { name: 'Pest', tier: 'applied' },
      { name: 'End-to-End Testing', tier: 'applied' },
      { name: 'Postman', tier: 'applied' },
    ],
  },
  {
    id: 'mobile-ai',
    title: 'Mobile & AI',
    subtitle: 'Cross-platform mobile apps, LLM workflows, and semantic retrieval',
    items: [
      { name: 'OpenAI API', tier: 'applied' },
      { name: 'LLM Integration', tier: 'applied' },
      { name: 'Structured AI Outputs', tier: 'applied' },
      { name: 'Flutter', tier: 'applied' },
      { name: 'React Native', tier: 'applied' },
      { name: 'AI-assisted Dev (Codex, Claude Code)', tier: 'applied' },
      { name: 'Riverpod', tier: 'emerging' },
      { name: 'Semantic Search', tier: 'emerging' },
      { name: 'Vector Embeddings', tier: 'emerging' },
    ],
  },
  {
    id: 'infrastructure',
    title: 'Infrastructure & DevOps',
    subtitle: 'Containers, Linux servers, cloud functions, and CI/CD pipelines',
    items: [
      { name: 'Git', tier: 'core' },
      { name: 'GitHub', tier: 'core' },
      { name: 'Linux', tier: 'core' },
      { name: 'Nginx', tier: 'core' },
      { name: 'DigitalOcean', tier: 'core' },
      { name: 'Docker', tier: 'applied' },
      { name: 'Apache2', tier: 'applied' },
      { name: 'CI/CD & GitLab CI/CD', tier: 'applied' },
      { name: 'Google Cloud', tier: 'applied' },
      { name: 'Vercel', tier: 'applied' },
      { name: 'Kubernetes', tier: 'emerging' },
      { name: 'GitHub Actions', tier: 'emerging' },
    ],
  },
];
