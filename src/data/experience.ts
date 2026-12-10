export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period?: string;
  contextLabel?: string;
  summary: string;
  responsibilities: string[];
  technologies?: string[];
}

export const experienceList: ExperienceItem[] = [
  {
    id: 'asb-georgia',
    organization: 'ASB Georgia',
    role: 'Full-Stack Software Developer',
    period: '2022 — 2025',
    summary:
      'Worked on internal and public-facing software solutions supporting organizational operations and humanitarian programs.',
    responsibilities: [
      'Developed and maintained full-stack web applications.',
      'Designed REST APIs and backend business logic.',
      'Built relational database structures and complex data filtering systems.',
      'Developed administrative interfaces and reporting functionality.',
      'Worked on humanitarian beneficiary management systems.',
      'Implemented data management workflows involving families, individuals, applications, payments, programs, and visits.',
      'Maintained public-facing websites and content management functionality.',
      'Developed interactive educational applications.',
      'Supported software deployment, maintenance, and continuous improvements.',
    ],
    technologies: ['PHP', 'Laravel', 'Vue.js', 'JavaScript', 'MySQL', 'REST APIs', 'Git', 'Linux'],
  },
  {
    id: 'freelance-independent',
    organization: 'Freelance & Independent Software Development',
    role: 'Full-Stack Software Engineer',
    contextLabel: 'Independent Practice',
    summary:
      'Designing and engineering custom web platforms, SaaS product concepts, and mobile prototypes from architecture to deployment.',
    responsibilities: [
      'Developed custom web applications and digital products.',
      'Designed and implemented backend architectures.',
      'Built booking and business management platforms.',
      'Developed mobile application prototypes.',
      'Integrated third-party services and AI capabilities.',
      'Managed application deployment and technical maintenance.',
      'Designed and developed independent SaaS product concepts.',
    ],
    technologies: [
      'Laravel',
      'Next.js',
      'React',
      'TypeScript',
      'PostgreSQL',
      'OpenAI API',
      'Flutter',
      'Nginx',
    ],
  },
];
