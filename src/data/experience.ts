export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  type: 'Technical Internship' | 'Technical Training' | 'Job Simulation';
  duration: string;
  status: string;
  summary: string;
  details: string[];
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'emertxe',
    organization: 'Emertxe Information Technologies',
    role: 'MERN Stack Development Internship (5 Weeks)',
    type: 'Technical Internship',
    duration: '5 Weeks (Aug 2026 – Sep 2026)',
    status: 'Completed',
    summary:
      'Completed a 5-week technical internship focused on building the HomelyHub web platform—providing hands-on exposure to team collaboration, requirement analysis, and structured delivery.',
    details: [
      'Collaborated with peers to align frontend, backend, and database milestones',
      'Translated functional user requirements into clear application features',
      'Applied structured problem solving and debugging during development cycles',
      'Communicated progress clearly across feature reviews and project coordination',
    ],
  },
  {
    id: 'webstack',
    organization: 'WebStack Academy',
    role: 'Full Stack Web Development Training',
    type: 'Technical Training',
    duration: '2026–Present',
    status: 'Ongoing',
    summary:
      'Additional technical training program strengthening product literacy and end-to-end digital workflow understanding.',
    details: [
      'Structured learning across modern web application development workflows',
      'Understanding how software features address practical end-user needs',
      'Building technical fluency helpful when discussing digital solutions with clients and teams',
    ],
  },
];

export const JOB_SIMULATIONS: ExperienceItem[] = [
  {
    id: 'tata-forage',
    organization: 'Tata Group',
    role: 'Data Analytics Job Simulation',
    type: 'Job Simulation',
    duration: 'January 2026',
    status: 'Completed',
    summary:
      'Virtual corporate job simulation focused on analyzing customer data and presenting business-ready insights.',
    details: [
      'Exploratory data analysis and customer risk profiling',
      'Structuring business reports and data storytelling for collections strategy',
      'Framing analytical findings into clear, stakeholder-friendly recommendations',
    ],
  },
  {
    id: 'deloitte-forage',
    organization: 'Deloitte Australia',
    role: 'Data Analytics Job Simulation',
    type: 'Job Simulation',
    duration: 'December 2025',
    status: 'Completed',
    summary:
      'Practical virtual simulation modeling corporate analytical tasks and structured business reporting.',
    details: [
      'Completed practical tasks in real-world business data analysis workflows',
      'Organized insights clearly to support business decision-making',
    ],
  },
];
