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
    description: 'Technologies actively used in client, product, and full-stack builds',
  },
  {
    tier: 'emerging',
    label: 'Emerging & Exploratory',
    description: 'Newer capabilities applied in recent AI, spatial, and native initiatives',
  },
];

export const skillCategories: SkillCategory[] = [
  {
    id: 'backend',
    title: 'Backend Engineering',
    subtitle: 'Server-side architecture, APIs, auth, and asynchronous workflows',
    items: [
      { name: 'PHP', tier: 'core' },
      { name: 'Laravel', tier: 'core' },
      { name: 'Symfony', tier: 'applied' },
      { name: 'REST API Development', tier: 'core' },
      { name: 'Authentication and Authorization', tier: 'core' },
      { name: 'Laravel Sanctum', tier: 'core' },
      { name: 'Background Jobs and Queues', tier: 'core' },
      { name: 'MVC Architecture', tier: 'core' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Engineering',
    subtitle: 'Modern interfaces, component architecture, and responsive design',
    items: [
      { name: 'JavaScript', tier: 'core' },
      { name: 'TypeScript', tier: 'applied' },
      { name: 'Vue.js', tier: 'core' },
      { name: 'Nuxt.js', tier: 'applied' },
      { name: 'React', tier: 'applied' },
      { name: 'Next.js', tier: 'applied' },
      { name: 'HTML5', tier: 'core' },
      { name: 'CSS3', tier: 'core' },
      { name: 'Tailwind CSS', tier: 'core' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Relational schema design, indexing, spatial data, and vector storage',
    items: [
      { name: 'MySQL', tier: 'core' },
      { name: 'PostgreSQL', tier: 'applied' },
      { name: 'SQL', tier: 'core' },
      { name: 'Database Design', tier: 'core' },
      { name: 'JSONB', tier: 'applied' },
      { name: 'pgvector', tier: 'emerging' },
      { name: 'PostGIS', tier: 'emerging' },
    ],
  },
  {
    id: 'mobile-native',
    title: 'Mobile & Native Development',
    subtitle: 'Cross-platform mobile apps and native macOS utilities',
    items: [
      { name: 'Flutter', tier: 'applied' },
      { name: 'Dart', tier: 'applied' },
      { name: 'Firebase', tier: 'applied' },
      { name: 'Riverpod', tier: 'emerging' },
      { name: 'Swift', tier: 'emerging' },
      { name: 'SwiftUI', tier: 'emerging' },
    ],
  },
  {
    id: 'ai-automation',
    title: 'AI & Automation',
    subtitle: 'Practical LLM integration, structured extraction, and semantic retrieval',
    items: [
      { name: 'OpenAI API', tier: 'applied' },
      { name: 'LLM Integration', tier: 'applied' },
      { name: 'Structured AI Outputs', tier: 'applied' },
      { name: 'Semantic Search', tier: 'emerging' },
      { name: 'Vector Embeddings', tier: 'emerging' },
      { name: 'AI-powered Workflows', tier: 'applied' },
      { name: 'AI-assisted Software Development', tier: 'applied' },
    ],
  },
  {
    id: 'infrastructure',
    title: 'Infrastructure & Development Tools',
    subtitle: 'Version control, containers, Linux servers, and CI/CD pipelines',
    items: [
      { name: 'Git', tier: 'core' },
      { name: 'GitHub', tier: 'core' },
      { name: 'Docker', tier: 'applied' },
      { name: 'Linux', tier: 'core' },
      { name: 'Nginx', tier: 'core' },
      { name: 'DigitalOcean', tier: 'applied' },
      { name: 'Vercel', tier: 'applied' },
      { name: 'GitHub Actions', tier: 'emerging' },
    ],
  },
];
