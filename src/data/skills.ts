export interface CoreSkillItem {
  id: string;
  name: string;
  category: 'Communication & Clients' | 'Sales & Growth' | 'Execution & Tools';
  description: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  skills: string[];
}

export const CORE_SKILLS: CoreSkillItem[] = [
  {
    id: 'verbal-communication',
    name: 'Verbal Communication',
    category: 'Communication & Clients',
    description: 'Clear, confident, and respectful spoken communication tailored to diverse audiences.',
  },
  {
    id: 'active-listening',
    name: 'Active Listening',
    category: 'Communication & Clients',
    description: 'Paying close attention to client questions and concerns before framing a response.',
  },
  {
    id: 'presentation-skills',
    name: 'Presentation Skills',
    category: 'Communication & Clients',
    description: 'Structuring ideas and demonstrating product benefits clearly to stakeholders.',
  },
  {
    id: 'interpersonal-skills',
    name: 'Interpersonal Skills',
    category: 'Communication & Clients',
    description: 'Establishing approachable rapport and positive working relationships with peers and clients.',
  },
  {
    id: 'customer-understanding',
    name: 'Customer Understanding',
    category: 'Communication & Clients',
    description: 'Identifying user pain points, priorities, and practical expectations behind every request.',
  },
  {
    id: 'relationship-building',
    name: 'Relationship Building',
    category: 'Communication & Clients',
    description: 'Fostering trust through reliability, clear follow-ups, and consistent engagement.',
  },
  {
    id: 'negotiation-fundamentals',
    name: 'Negotiation Fundamentals',
    category: 'Sales & Growth',
    description: 'Foundational grasp of aligning customer expectations with constructive, win-win solutions.',
  },
  {
    id: 'sales-fundamentals',
    name: 'Sales Fundamentals',
    category: 'Sales & Growth',
    description: 'Understanding consultative discovery, value positioning, and structured outreach workflows.',
  },
  {
    id: 'business-development-fundamentals',
    name: 'Business Development Fundamentals',
    category: 'Sales & Growth',
    description: 'Core awareness of opportunity research, customer acquisition concepts, and growth support.',
  },
  {
    id: 'problem-solving',
    name: 'Problem Solving',
    category: 'Execution & Tools',
    description: 'Breaking challenges into clear steps and connecting customer needs to practical outcomes.',
  },
  {
    id: 'teamwork',
    name: 'Teamwork',
    category: 'Execution & Tools',
    description: 'Collaborating smoothly across technical and functional tasks to achieve shared deliverables.',
  },
  {
    id: 'adaptability',
    name: 'Adaptability',
    category: 'Execution & Tools',
    description: 'Adjusting quickly to new requirements, feedback, and evolving business priorities.',
  },
  {
    id: 'time-management',
    name: 'Time Management',
    category: 'Execution & Tools',
    description: 'Organizing tasks, honoring commitments, and balancing deadlines across projects and study.',
  },
  {
    id: 'ms-office-excel',
    name: 'MS Office and Excel',
    category: 'Execution & Tools',
    description: 'Preparing structured spreadsheets, tracking records, and building clean presentations.',
  },
];

export const SUPPORTING_TECHNICAL_SKILLS: string[] = [
  'Python',
  'Data Analysis & Visualization',
  'Generative AI & LLM Awareness',
  'React, Node.js & MongoDB Familiarity',
  'Git & GitHub',
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'communication-clients',
    title: 'Communication & Client Relations',
    skills: [
      'Verbal Communication',
      'Active Listening',
      'Presentation Skills',
      'Interpersonal Skills',
      'Customer Understanding',
      'Relationship Building',
    ],
  },
  {
    id: 'sales-bd',
    title: 'Sales & Business Growth',
    skills: [
      'Negotiation Fundamentals',
      'Sales Fundamentals',
      'Business Development Fundamentals',
    ],
  },
  {
    id: 'execution-tools',
    title: 'Professional Execution & Tools',
    skills: [
      'Problem Solving',
      'Teamwork',
      'Adaptability',
      'Time Management',
      'MS Office and Excel',
    ],
  },
];
