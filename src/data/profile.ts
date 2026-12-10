export interface LanguageProficiency {
  language: string;
  level: string;
}

export interface OverviewItem {
  label: string;
  detail: string;
}

export interface SocialLink {
  id: 'github' | 'linkedin' | 'email';
  label: string;
  href: string;
  displayValue: string;
}

export const profile = {
  brand: 'JERMIZA.',
  domain: 'jermiza.github.io',
  name: 'Niko Jermizashvili',
  initials: 'NJ',
  title: 'Full-Stack Software Engineer | AI-Powered Applications',
  shortTitle: 'Software Engineer & Product Builder',
  location: 'Tbilisi, Georgia',
  experienceSummary: '5+ years of professional software development experience',
  availability: {
    enabled: true,
    label: 'Open to new opportunities',
  },
  hero: {
    eyebrow: 'SOFTWARE ENGINEER / TBILISI, GEORGIA',
    heading: 'I build software that solves real problems.',
    supportingParagraphs: [
      "I'm Niko Jermizashvili, a Full-Stack Software Engineer with over five years of experience building scalable web applications, backend systems, mobile products, and AI-powered solutions.",
      'I combine software engineering with product thinking to turn complex ideas into reliable, intuitive digital experiences.',
    ],
    primaryCta: {
      label: 'Explore my work',
      href: '#projects',
    },
    secondaryCta: {
      label: 'Download CV',
      href: '/Niko-Jermizashvili-CV.pdf',
      filename: 'Niko-Jermizashvili-CV.pdf',
    },
    portrait: {
      src: '/images/profile.webp',
      alt: 'Portrait of Niko Jermizashvili, Full-Stack Software Engineer',
      caption: 'Based in Tbilisi, Georgia · Available for remote opportunities',
    },
  },
  overview: [
    {
      label: '5+ years of software development',
      detail: 'Production web systems & product engineering',
    },
    {
      label: 'Full-stack engineering',
      detail: 'Backend architecture, APIs, databases & UI',
    },
    {
      label: 'Web and mobile development',
      detail: 'Responsive web apps, Flutter & native macOS',
    },
    {
      label: 'AI-powered product development',
      detail: 'LLM workflows, structured outputs & semantic search',
    },
  ] satisfies OverviewItem[],
  about: {
    title: 'Engineering with purpose.',
    paragraphs: [
      "I'm a Full-Stack Software Engineer based in Tbilisi, Georgia, with over five years of experience developing and maintaining software applications.",
      'My background spans backend engineering, frontend development, REST API design, relational databases, mobile applications, and production deployment.',
      'I have worked on humanitarian information systems, business management platforms, e-commerce-related solutions, booking platforms, and custom digital products.',
      'My current focus is building intelligent applications by combining traditional software engineering with AI integration, automation, and modern application architecture.',
      'I enjoy taking ownership of products, understanding the underlying business problem, and developing solutions that are practical, maintainable, and scalable.',
    ],
    subsectionTitle: 'What I bring to a team',
    capabilities: [
      'End-to-end product development',
      'Backend architecture and API design',
      'Database modeling and optimization',
      'Modern frontend development',
      'AI integration and automation',
      'Mobile application development',
      'Production deployment and maintenance',
      'Independent problem-solving',
    ],
    languages: [
      { language: 'Georgian', level: 'Native' },
      { language: 'English', level: 'B2, Upper Intermediate' },
      { language: 'Russian', level: 'Basic conversational understanding' },
    ] satisfies LanguageProficiency[],
  },
  // Update these profile URLs and email address before publishing if your handles differ.
  email: 'njermizashvili@gmail.com',
  socialLinks: [
    {
      id: 'github',
      label: 'GitHub',
      href: 'https://github.com/jermiza',
      displayValue: 'github.com/jermiza',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/jermiza',
      displayValue: 'linkedin.com/in/jermiza',
    },
    {
      id: 'email',
      label: 'Email',
      href: 'mailto:njermizashvili@gmail.com',
      displayValue: 'njermizashvili@gmail.com',
    },
  ] satisfies SocialLink[],
} as const;
