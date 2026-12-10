export interface LanguageProficiency {
  language: string;
  level: string;
}

export interface EducationItem {
  institution: string;
  location: string;
  degree: string;
  period: string;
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
  title: 'Software Engineer | Backend & Full-Stack Development',
  shortTitle: 'Software Engineer & Product Builder',
  location: 'Tbilisi, Georgia',
  experienceSummary: '6+ years of software development across local, freelance & international remote teams',
  availability: {
    enabled: true,
    label: 'Available for international remote work',
  },
  hero: {
    eyebrow: 'SOFTWARE ENGINEER / TBILISI, GEORGIA',
    heading: 'I build software that solves real problems.',
    supportingParagraphs: [
      "I'm Niko Jermizashvili, a backend-focused Full-Stack Software Engineer experienced in PHP-based business applications, relational databases, REST APIs, and modern JavaScript frontends.",
      'I build and maintain systems across the full application lifecycle—from requirements and data modeling to AI-enabled workflows, deployment, and production support with international remote teams.',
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
      caption: 'Based in Tbilisi, Georgia · Available for international remote work',
    },
  },
  overview: [
    {
      label: '2019 — Present',
      detail: 'Progressive experience across agency, enterprise & remote teams',
    },
    {
      label: 'Backend & Full-Stack',
      detail: 'PHP/Laravel, Ruby on Rails, Node.js, Vue.js & React/TypeScript',
    },
    {
      label: '70,000+ record systems',
      detail: 'Enterprise data modeling, payments, logistics & POS workflows',
    },
    {
      label: 'AI-powered products',
      detail: 'OpenAI API, asynchronous LLM pipelines & semantic search',
    },
  ] satisfies OverviewItem[],
  about: {
    title: 'Engineering with purpose.',
    paragraphs: [
      "I'm a backend-focused Full-Stack Software Engineer based in Tbilisi, Georgia, building software since 2019 across local engineering teams, independent products, and international remote companies.",
      'My background spans PHP/Laravel services, Ruby on Rails, Node.js, relational databases (MySQL, PostgreSQL), REST APIs, caching, queues, and modern frontends in Vue.js, Nuxt, React, and Next.js.',
      'I have delivered and maintained enterprise information systems supporting 70,000+ individual records, payment and logistics workflows, translation platforms, service marketplaces, booking systems, and internal tools.',
      'My current focus is combining proven backend architecture with AI-enabled workflows—such as asynchronous CV parsing, LLM translation analysis, and vector/spatial search—while building practical, maintainable products.',
      'Comfortable collaborating asynchronously across time zones with international teams and taking end-to-end ownership of technically demanding features.',
    ],
    subsectionTitle: 'What I bring to a team',
    capabilities: [
      'End-to-end product & feature ownership',
      'Backend architecture & RESTful API design',
      'Relational data modeling & query optimization',
      'Modern frontend development (Vue, React, Next.js)',
      'AI/LLM integration & queue-based automation',
      'Third-party integrations & rate-limited APIs',
      'Linux production deployment & CI/CD reliability',
      'Cross-functional international remote collaboration',
    ],
    education: {
      institution: 'Business and Technology University (BTU)',
      location: 'Tbilisi, Georgia',
      degree: 'B.Sc. Information Technologies',
      period: 'Oct 2022 — Present',
    } satisfies EducationItem,
    languages: [
      { language: 'Georgian', level: 'Native' },
      { language: 'English', level: 'B2 (Upper-Intermediate)' },
      { language: 'Russian', level: 'A2 (Pre-Intermediate)' },
    ] satisfies LanguageProficiency[],
  },
  email: 'njermizashvili@gmail.com',
  messaging: {
    whatsappUrl: 'https://wa.me/995501003489',
    whatsappMessage: 'Hi Niko! I came across your portfolio and would like to get in touch.',
    telegramUrl: 'https://t.me/Jermiza',
  },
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
