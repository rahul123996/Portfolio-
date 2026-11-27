export interface Project {
  id: string;
  title: string;
  category: string;
  customerProblem: string;
  solution: string;
  practicalValue: string;
  features: string[];
  technologies: string[];
  deployment?: string;
  highlight?: string;
}

export const PROJECTS: Project[] = [
  {
    id: 'homelyhub',
    title: 'HomelyHub',
    category: 'AI-Powered Property Discovery & Booking Platform',
    customerProblem:
      'Travelers spend excessive time sorting through inconsistent property listings and planning itineraries, while property hosts often lack time to write clear, compelling listing descriptions.',
    solution:
      'A centralized stay discovery and booking platform combining intuitive property search, AI-generated property descriptions, an AI Trip Planner, and reliable booking management.',
    practicalValue:
      'Simplifies the customer discovery-to-booking journey, presents listings more persuasively, helps travelers plan around budget and interests, and prevents scheduling conflicts with date-overlap validation.',
    features: [
      'Property discovery, filtering, and stay booking workflow',
      'AI-generated property descriptions for clearer listing presentation',
      'AI Trip Planner personalized by destination, budget, duration, and interests',
      'User and booking management with double-booking prevention',
    ],
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Groq LLM API', 'JWT'],
    deployment: 'Netlify',
    highlight: 'Flagship Platform',
  },
  {
    id: 'ai-resume-analyzer',
    title: 'AI Resume Analyzer',
    category: 'Resume & Job Description Analysis',
    customerProblem:
      'Candidates and evaluators often struggle to quickly judge how closely a resume aligns with specific Job Description (JD) requirements.',
    solution:
      'An automated comparison tool that extracts resume content and evaluates it directly against a target Job Description.',
    practicalValue:
      'Saves manual review time, highlights role suitability clearly, and helps users communicate relevant qualifications more effectively.',
    features: [
      'Resume upload and structured text extraction',
      'Direct comparison between resume content and Job Description (JD)',
      'Clear job suitability assessment for target roles',
    ],
    technologies: ['Python', 'Generative AI'],
    highlight: 'Role Alignment Tool',
  },
  {
    id: 'student-performance-analysis',
    title: 'Student Performance Analysis System',
    category: 'Academic Data Analysis & Visualization',
    customerProblem:
      'Raw academic marks and spreadsheets make it difficult to spot learning trends early or summarize progress clearly for students and mentors.',
    solution:
      'A structured analysis and visualization workflow that converts academic performance records into clear graphs and charts.',
    practicalValue:
      'Transforms raw numbers into visual, decision-ready insights that support timely guidance and measurable progress tracking.',
    features: [
      'Structured academic data processing and trend analysis',
      'Visual graphs and charts for clear performance communication',
      'Actionable insights into strengths and improvement areas',
    ],
    technologies: ['Python', 'Data Visualization', 'Machine Learning Libraries'],
    highlight: 'Data Storytelling',
  },
];
