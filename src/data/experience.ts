export type ExperienceTrack = 'core' | 'remote';

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  location: string;
  track: ExperienceTrack;
  trackLabel: string;
  summary: string;
  projects?: string[];
  responsibilities: string[];
  technologies: string[];
}

export const experienceList: ExperienceItem[] = [
  {
    id: 'asb-georgia-armenia',
    organization: 'ASB Georgia & Armenia',
    role: 'Backend-focused Software Engineer',
    period: '2023 — 2026',
    location: 'Tbilisi / Yerevan',
    track: 'core',
    trackLabel: 'Core Employment',
    summary:
      'Development and maintenance of internal information management systems supporting humanitarian and organizational operations.',
    projects: ['HopeHub', 'Enterprise intranet', 'Organizational web platforms'],
    responsibilities: [
      'Developed and maintained an internal information management platform supporting over 70,000 individual records and monthly payment-related operations.',
      'Modeled relationships between families, individuals, applications, programs, payments and visits; implemented administrative workflows, reporting and advanced record filtering.',
      'Built Laravel backend features and Vue.js interfaces for operational staff, with role-based access controls and secure handling of sensitive records.',
      'Developed third-party API integrations and optimized database queries and schema design for large record sets.',
      'Diagnosed production issues, reviewed code and maintained existing PHP applications while delivering new functionality.',
      'Collaborated with international colleagues to translate operational requirements into practical software solutions.',
    ],
    technologies: [
      'PHP',
      'Laravel',
      'MySQL',
      'PostgreSQL',
      'Vue.js',
      'React',
      'Next.js',
      'JavaScript',
      'REST APIs',
      'Git',
      'Linux',
      'Filament',
      'Docker',
      'Flutter',],
  },
  {
    id: 'wrx-it',
    organization: 'WRX IT',
    role: 'PHP Developer',
    period: '2022 — 2023',
    location: 'Georgia',
    track: 'core',
    trackLabel: 'Core Employment',
    summary: 'Development of PHP-based web applications and backend services.',
    responsibilities: [
      'Implemented server-side business logic and database-backed features using PHP and SQL.',
      'Improved database queries and schema design, supported debugging and application performance work.',
      'Built responsive JavaScript and CSS interfaces, and contributed to testing, version control and deployment workflows.',
    ],
    technologies: ['PHP', 'JavaScript', 'MySQL', 'HTML', 'CSS', 'Git', 'Testing & Deployment Tooling'],
  },
  {
    id: 'idea-design-group',
    organization: 'Idea Design Group',
    role: 'Junior Web Developer',
    period: '2020 — 2022',
    location: 'Tbilisi, Georgia',
    track: 'core',
    trackLabel: 'Core Employment',
    summary: 'Started in frontend web development and gradually expanded into server-side functionality.',
    responsibilities: [
      'Implemented responsive website layouts and interactive features from design specifications using HTML, CSS and JavaScript.',
      'Worked with designers and backend developers to integrate frontend components, troubleshoot browser issues and improve usability.',
      'Progressively learned PHP, relational database integration and backend application fundamentals.',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'jQuery', 'PHP', 'MySQL'],
  },
];
