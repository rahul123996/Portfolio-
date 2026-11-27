export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score: string;
  note?: string;
}

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Tech, AI Specialization',
    institution: 'Sushila Devi Bansal College of Engineering, Indore',
    period: 'Expected Graduation: 2027',
    score: 'CGPA: 7.33',
    note: 'No active backlogs',
  },
  {
    degree: 'Class XII – Science',
    institution: 'Shri Maheshwari Higher Secondary School, Mhow',
    period: 'Senior Secondary',
    score: 'Percentage: 70%',
  },
  {
    degree: 'Class X',
    institution: 'Secondary Education',
    period: 'Secondary',
    score: 'Percentage: 74%',
  },
];

export const ACHIEVEMENTS = [
  {
    title: 'Viksit Bharat Young Leaders Dialogue 2026',
    organizer: 'Ministry of Youth Affairs and Sports – MY Bharat',
    highlights: [
      'Completed online quiz.',
      'Essay selected for state-level round.',
      'Invited to Bhopal for the state-level round.',
    ],
  },
] as const;
