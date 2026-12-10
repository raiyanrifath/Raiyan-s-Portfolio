import projectsJson from './projects.json';
import {
  CertificationEntry,
  EducationEntry,
  ExperienceEntry,
  ProfileData,
  ProjectItem,
  SeoPillar,
  SkillGroup,
} from '../types/portfolio';

export const profileData: ProfileData = {
  fullName: 'Raiyan Chowdhury Rifath',
  shortBrand: 'Raiyan Rifath',
  title: 'Full-Stack Developer & SEO Specialist · CSE Undergraduate',
  location: 'Sylhet, Bangladesh',
  email: 'iitsmeraiyanrifath@gmail.com',
  // Image 1: Hero position
  heroImage: '/assets/aistudio/Raiyan3_d4d5b806.jpeg',
  heroImageAlt: 'Raiyan Chowdhury Rifath standing at the doorway of a red and green bus in Bangladesh',
  // Image 2: About section position
  aboutImage: '/assets/aistudio/Raiyan_cd627bfb.jpeg',
  aboutImageAlt: 'Raiyan Chowdhury Rifath in a black button-down shirt standing near a brick architectural backdrop',
  summary:
    'I am a Computer Science & Engineering undergraduate at Metropolitan University, Sylhet, building modern full-stack web applications with React, Next.js, Node.js, and relational or NoSQL databases. Alongside engineering, I work as a part-time SEO Specialist and Web Developer at MRM Infotech—combining clean code with Technical SEO, GEO, and Answer Engine Optimization so products rank and perform.',
  aboutBio: [
    'Based in Sylhet, Bangladesh, I bridge software engineering and organic search growth. Whether I am architecting REST APIs with Express and Better Auth or analyzing Search Console impressions, I care deeply about measurable performance, semantic markup, and user-first interfaces.',
    'Currently pursuing my B.Sc. in Computer Science & Engineering (CGPA 3.15), I sharpen my algorithmic thinking through 200+ solved problems on CodeChef and hands-on full-stack builds—while growing toward a dedicated SEO Specialist and Web Engineering impact at MRM Infotech.',
  ],
  careerGoal: 'SEO Specialist & Full-Stack Web Developer at MRM Infotech',
  socials: {
    github: 'https://github.com/raiyanrifath',
    linkedin: 'https://www.linkedin.com/in/ryanrifath/',
    codechef: 'https://www.codechef.com/users/raiyan_210',
    email: 'mailto:iitsmeraiyanrifath@gmail.com',
  },
  metrics: [
    {
      value: '200+',
      label: 'Problems Solved',
      context: 'CodeChef & Core DSA Practice',
    },
    {
      value: '10+',
      label: 'Projects Completed',
      context: 'Full-Stack & Client Web Builds',
    },
    {
      value: '3.15',
      label: 'B.Sc. CSE CGPA',
      context: 'Metropolitan University, Sylhet',
    },
    {
      value: '5.9%',
      label: 'Avg. Search CTR',
      context: '1.67k Impressions · 98 Clicks (3M)',
    },
  ],
  quickFacts: [
    { label: 'Location', value: 'Sylhet, Bangladesh' },
    { label: 'Education', value: 'B.Sc. in CSE · Metropolitan University' },
    { label: 'Current Role', value: 'Part-Time SEO & Web Dev · MRM Infotech' },
    { label: 'Campus Club', value: 'Metropolitan University Geographical Society' },
  ],
  // Replace with your live Formspree form ID (e.g. https://formspree.io/f/your_id)
  formspreeEndpoint: '',
};

export const projectsData: ProjectItem[] = projectsJson as ProjectItem[];

export const skillGroups: SkillGroup[] = [
  {
    id: 'fullstack',
    title: 'Full-Stack Engineering',
    subtitle: 'Languages, responsive frontend interfaces, and server-side APIs',
    proficiencyLabel: 'Intermediate',
    skills: [
      { name: 'HTML5 & Semantic CSS3', level: 'Intermediate', progress: 85, detail: 'Accessible semantic markup & responsive layouts' },
      { name: 'JavaScript (ES6+)', level: 'Intermediate', progress: 80, detail: 'Async flows, DOM, and modern client/server JS' },
      { name: 'React.js & Next.js', level: 'Intermediate', progress: 78, detail: 'Component architecture, routing, SSR/SEO fundamentals' },
      { name: 'Tailwind CSS & DaisyUI', level: 'Intermediate', progress: 84, detail: 'Mobile-first design systems & rapid UI delivery' },
      { name: 'Node.js & Express.js', level: 'Intermediate', progress: 75, detail: 'REST API development, routing, and middleware' },
      { name: 'Better Auth', level: 'Intermediate', progress: 74, detail: 'OAuth social sign-in & session security' },
    ],
  },
  {
    id: 'seo',
    title: 'SEO, GEO, AEO & Paid Search',
    subtitle: 'Traditional search ranking, AI answer engines, and campaign growth',
    proficiencyLabel: 'Core Specialization',
    skills: [
      { name: 'Search Engine Optimization (SEO)', level: 'Core Focus', progress: 86, detail: 'On-page, technical audits, Search Console & indexing' },
      { name: 'Generative Engine Optimization (GEO)', level: 'Core Focus', progress: 80, detail: 'Entity clarity & citation readiness for AI search' },
      { name: 'Answer Engine Optimization (AEO)', level: 'Core Focus', progress: 78, detail: 'Structured Q&A, Schema.org JSON-LD & snippet capture' },
      { name: 'Google Ads Specialist', level: 'Intermediate', progress: 75, detail: 'Keyword intent targeting, ad copy & conversion tracking' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases & Developer Tooling',
    subtitle: 'Data modeling, cloud persistence, API testing, and deployment',
    proficiencyLabel: 'Intermediate',
    skills: [
      { name: 'MongoDB & MongoDB Atlas', level: 'Intermediate', progress: 78, detail: 'Document schemas, aggregations & cloud clusters' },
      { name: 'PostgreSQL & MySQL', level: 'Intermediate', progress: 74, detail: 'Relational schemas, joins & SQL querying' },
      { name: 'Git, GitHub & Vercel', level: 'Intermediate', progress: 82, detail: 'Branch workflows, CI previews & edge deployments' },
      { name: 'VS Code, Postman & Figma', level: 'Intermediate', progress: 80, detail: 'Endpoint verification, debugging & UI handoff' },
    ],
  },
  {
    id: 'cs_soft',
    title: 'Core CS & Professional Strengths',
    subtitle: 'Academic computer science fundamentals and team collaboration',
    proficiencyLabel: 'Intermediate',
    skills: [
      { name: 'DSA & Problem-Solving', level: 'Intermediate', progress: 78, detail: '200+ problems solved across CodeChef & practice sets' },
      { name: 'OOP, DBMS & OS', level: 'Intermediate', progress: 76, detail: 'University coursework applied to production design' },
      { name: 'SDLC & Agile Delivery', level: 'Intermediate', progress: 74, detail: 'Structured planning, testing & iterative shipping' },
      { name: 'Communication & Adaptability', level: 'Intermediate', progress: 85, detail: 'Cross-functional teamwork, time management & critical thinking' },
    ],
  },
];

// Image 4: SEO section (Google Search Console screenshot)
export const seoShowcase = {
  image: '/assets/aistudio/Screenshot_11_136cf466.png',
  imageAlt:
    'Google Search Console performance dashboard for edumanagebd.com displaying 98 total clicks, 1.67k total impressions, 5.9% average CTR, and 11.8 average position',
  domain: 'edumanagebd.com',
  timeframe: '3-Month Search Console Window',
  stats: [
    { label: 'Total Clicks', value: '98' },
    { label: 'Total Impressions', value: '1.67k' },
    { label: 'Average CTR', value: '5.9%' },
    { label: 'Average Position', value: '11.8' },
  ],
  pillars: [
    {
      id: 'seo',
      title: 'Technical & On-Page SEO',
      summary:
        'Structuring crawlable sitemaps, clean canonical URLs, semantic HTML headings, and fast Core Web Vitals so search engines index every high-value route accurately.',
      tactics: [
        'Google Search Console query & impression diagnostics',
        'Meta title/description optimization for higher organic CTR',
        'Clean URL hierarchy and internal link architecture',
      ],
    },
    {
      id: 'geo',
      title: 'Generative Engine Optimization (GEO)',
      summary:
        'Optimizing content structure, authoritative entities, and factual clarity so modern AI-powered search overviews surface and cite client domains reliably.',
      tactics: [
        'Entity-rich headings and direct, verifiable statements',
        'Structured topical depth aligned with conversational queries',
        'Cross-page consistency for brand and author authority',
      ],
    },
    {
      id: 'aeo',
      title: 'Answer Engine Optimization (AEO)',
      summary:
        'Implementing Schema.org JSON-LD structured data and concise Q&A blocks designed to win featured snippets and zero-click answer placements.',
      tactics: [
        'Schema.org Person, WebSite, and FAQ structured data',
        'Search-intent alignment for informational and local queries',
        'Snippet-friendly summary formatting near top of page',
      ],
    },
    {
      id: 'ads',
      title: 'Google Ads Strategy',
      summary:
        'Pairing organic search insights with targeted Google Ads campaigns to capture immediate high-intent traffic while organic rankings compound.',
      tactics: [
        'High-intent keyword segmentation and negative keyword hygiene',
        'Landing page relevance and conversion-focused copy',
        'CTR and cost-per-click monitoring against search trends',
      ],
    },
  ] as SeoPillar[],
};

// Image 5: Different section — Backend Authentication & Full-Stack Architecture
export const authArchitectureShowcase = {
  image: '/assets/aistudio/Screenshot_12_5fe97046.png',
  imageAlt:
    'Better Auth documentation showing Google social sign-in implementation with createAuthClient and authClient.signIn.social',
  title: 'Authentication & API Engineering in Practice',
  subtitle:
    'How I wire secure, developer-friendly social authentication and backend data layers across full-stack JavaScript applications.',
  codeSnippet: `import { createAuthClient } from "better-auth/client";

export const authClient = createAuthClient();

export const signInWithGoogle = async () => {
  const { data, error } = await authClient.signIn.social({
    provider: "google",
    callbackURL: "/dashboard",
  });
  return { data, error };
};`,
  highlights: [
    {
      label: 'Identity Layer',
      value: 'Better Auth · OAuth 2.0 & Credential Sessions',
    },
    {
      label: 'API Runtime',
      value: 'Node.js · Express.js REST Endpoints',
    },
    {
      label: 'Persistence',
      value: 'PostgreSQL · MongoDB Atlas · MySQL',
    },
    {
      label: 'Verification',
      value: 'Postman Collections · Role-Scoped Middleware',
    },
  ],
};

export const educationData: EducationEntry[] = [
  {
    id: 'mu-bsc',
    degree: 'B.Sc. in Computer Science & Engineering',
    institution: 'Metropolitan University, Sylhet',
    location: 'Sylhet, Bangladesh',
    period: '2023 – Present',
    score: 'CGPA: 3.15',
    coursework: [
      'Data Structures',
      'Algorithms',
      'Database Management Systems (DBMS)',
      'Object-Oriented Programming (OOP)',
      'Operating Systems (OS)',
    ],
    notes:
      'Active problem-solver and member of the Metropolitan University Geographical Society, balancing CS coursework with real-world web and SEO delivery.',
  },
  {
    id: 'bluebird-hsc',
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'Blue Bird High School and College',
    location: 'Sylhet, Bangladesh',
    period: '2022',
    score: 'Science Background',
    notes: 'Completed higher secondary education with a strong foundation in mathematics and analytical sciences.',
  },
  {
    id: 'scholarshome-ssc',
    degree: 'Secondary School Certificate (SSC)',
    institution: 'Scholarshome Majortila College',
    location: 'Sylhet, Bangladesh',
    period: '2020',
    score: 'Science Background',
    notes: 'Built early academic discipline and curiosity in computing and quantitative problem-solving.',
  },
];

export const experienceData: ExperienceEntry[] = [
  {
    id: 'mrm-infotech',
    role: 'SEO Specialist & Web Developer (Part-Time)',
    organization: 'MRM Infotech',
    type: 'Part-Time Role',
    period: 'Present',
    description:
      'Supporting client web properties with technical SEO audits, Google Search Console tracking, Answer/Generative Engine Optimization, and modern web development.',
    highlights: [
      'Monitored search impressions, click-through rates, and average keyword positions via Google Search Console',
      'Implemented semantic HTML, Open Graph metadata, and Schema.org markup for stronger indexing',
      'Collaborated on responsive front-end improvements and Google Ads alignment',
    ],
  },
  {
    id: 'mugs-club',
    role: 'Active Member',
    organization: 'Metropolitan University Geographical Society',
    type: 'Campus Organization',
    period: '2023 – Present',
    description:
      'Engaging with fellow undergraduates in campus initiatives, teamwork, and community-driven academic events at Metropolitan University.',
    highlights: [
      'Strengthened communication, event coordination, and collaborative problem-solving',
    ],
  },
  {
    id: 'codechef-cp',
    role: 'Competitive Programmer (200+ Problems Solved)',
    organization: 'CodeChef & Algorithmic Practice',
    type: 'Achievement',
    period: 'Ongoing',
    description:
      'Consistent practice in data structures, greedy strategies, sorting, and algorithmic efficiency under timed constraints.',
    highlights: [
      'Solved 200+ algorithmic challenges to reinforce university DSA coursework',
      'Active profile at codechef.com/users/raiyan_210',
    ],
  },
];

export const certificationsData: CertificationEntry[] = [
  {
    id: 'seo-geo-practice',
    title: 'Technical SEO, GEO & AEO Specialization Track',
    issuer: 'Applied Industry Practice · MRM Infotech',
    year: '2026',
    credentialNote: 'Search Console diagnostics, structured data, and AI-search readiness',
  },
  {
    id: 'google-ads-cert',
    title: 'Google Ads Search & Performance Foundations',
    issuer: 'Google Ads Ecosystem',
    year: '2025',
    credentialNote: 'Campaign structure, keyword intent mapping, and CTR optimization',
  },
  {
    id: 'fullstack-js',
    title: 'Full-Stack Web Development (React, Node.js, MongoDB & PostgreSQL)',
    issuer: 'Project-Based Engineering & CSE Coursework',
    year: '2025',
    credentialNote: 'End-to-end REST APIs, Better Auth OAuth, and responsive UI architecture',
  },
  {
    id: 'cp-milestone',
    title: '200+ Algorithmic Problems Milestone',
    issuer: 'CodeChef (raiyan_210)',
    year: 'Ongoing',
    credentialNote: 'Verified competitive programming profile and DSA proficiency',
    verifyUrl: 'https://www.codechef.com/users/raiyan_210',
  },
];
