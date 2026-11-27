export type CertificateCategory =
  | 'All'
  | 'AI & Machine Learning'
  | 'Generative AI'
  | 'Python & Programming'
  | 'Data Analytics'
  | 'Cloud & Technology'
  | 'Professional Development'
  | 'Other';

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  category: Exclude<CertificateCategory, 'All'>;
  issueDate?: string;
  credentialId?: string;
  verificationUrl?: string;
  filePath: string;
  fileType: 'pdf' | 'image';
  thumbnailImage?: string;
}

export const CERTIFICATE_CATEGORIES: CertificateCategory[] = [
  'All',
  'AI & Machine Learning',
  'Generative AI',
  'Python & Programming',
  'Data Analytics',
  'Cloud & Technology',
  'Professional Development',
  'Other',
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'oracle-oci-ai-foundations',
    title: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate',
    issuer: 'Oracle University',
    category: 'AI & Machine Learning',
    issueDate: 'August 22, 2025',
    credentialId: '321732759OCI25AICFA',
    filePath: '/certificates/oracle-oci-ai-foundations-2025.pdf',
    fileType: 'pdf',
    thumbnailImage: '/certificates/oracle-oci-ai-foundations-badge.png',
  },
  {
    id: 'google-gemini-student',
    title: 'Gemini Certified Student (University)',
    issuer: 'Google for Education',
    category: 'AI & Machine Learning',
    issueDate: 'April 11, 2026 (Valid through April 11, 2029)',
    filePath: '/certificates/google-gemini-certified-student.pdf',
    fileType: 'pdf',
  },
  {
    id: 'google-intro-to-ai',
    title: 'Introduction to AI',
    issuer: 'Google (via Coursera)',
    category: 'AI & Machine Learning',
    issueDate: 'May 16, 2026',
    credentialId: '1Z4GJGA0CX4Y',
    verificationUrl: 'https://coursera.org/verify/1Z4GJGA0CX4Y',
    filePath: '/certificates/google-coursera-intro-to-ai.pdf',
    fileType: 'pdf',
  },
  {
    id: 'microsoft-intro-ai-concepts',
    title: 'Introduction to AI concepts',
    issuer: 'Microsoft Learn',
    category: 'AI & Machine Learning',
    issueDate: 'September 24, 2025',
    verificationUrl:
      'https://learn.microsoft.com/en-gb/users/rahulprajapati-4575/achievements/print/3a3muajh',
    filePath: '/certificates/microsoft-intro-to-ai-concepts.pdf',
    fileType: 'pdf',
  },
  {
    id: 'hp-ai-for-beginners',
    title: 'AI for Beginners',
    issuer: 'HP LIFE / HP Foundation',
    category: 'AI & Machine Learning',
    issueDate: 'January 3, 2025',
    credentialId: 'a8c8b1e3-ab7a-4dac-9b9f-a963ac61aa90',
    filePath: '/certificates/hp-life-ai-for-beginners.pdf',
    fileType: 'pdf',
  },
  {
    id: 'aws-intro-genai',
    title: 'Introduction to Generative AI - Art of the Possible',
    issuer: 'AWS Training & Certification',
    category: 'Generative AI',
    issueDate: 'August 18, 2025',
    filePath: '/certificates/aws-intro-to-generative-ai.pdf',
    fileType: 'pdf',
  },
  {
    id: 'simplilearn-genai',
    title: 'Generative AI for Beginners',
    issuer: 'Simplilearn SkillUP',
    category: 'Generative AI',
    issueDate: 'June 4, 2025',
    credentialId: '8424695',
    filePath: '/certificates/simplilearn-generative-ai-for-beginners.pdf',
    fileType: 'pdf',
  },
  {
    id: 'simplilearn-deepseek',
    title: 'DeepSeek for Beginners',
    issuer: 'Simplilearn SkillUP',
    category: 'Generative AI',
    issueDate: 'June 8, 2025',
    credentialId: '8436047',
    filePath: '/certificates/simplilearn-deepseek-for-beginners.pdf',
    fileType: 'pdf',
  },
  {
    id: 'google-maximize-productivity-ai',
    title: 'Maximize Productivity With AI Tools',
    issuer: 'Google (via Coursera)',
    category: 'Generative AI',
    issueDate: 'May 16, 2026',
    credentialId: '6QR0OLPDFQ9B',
    verificationUrl: 'https://coursera.org/verify/6QR0OLPDFQ9B',
    filePath: '/certificates/google-coursera-maximize-productivity-ai.pdf',
    fileType: 'pdf',
  },
  {
    id: 'be10x-ai-tools',
    title: 'AI Tools and ChatGPT Workshop',
    issuer: 'be10X',
    category: 'Generative AI',
    issueDate: 'November 9, 2025',
    filePath: '/certificates/be10x-ai-tools-workshop.pdf',
    fileType: 'pdf',
  },
  {
    id: 'tata-forage-genai-analytics',
    title: 'GenAI Powered Data Analytics Job Simulation',
    issuer: 'Tata Group / Forage',
    category: 'Data Analytics',
    issueDate: 'December 2, 2025',
    credentialId: 'puRkCEHoNaKQhRZS2',
    filePath: '/certificates/tata-forage-genai-data-analytics.pdf',
    fileType: 'pdf',
  },
  {
    id: 'cisco-python-essentials-1',
    title: 'Python Essentials 1',
    issuer: 'Cisco Networking Academy & OpenEDG Python Institute',
    category: 'Python & Programming',
    issueDate: 'December 7, 2024',
    filePath: '/certificates/cisco-python-essentials-1.pdf',
    fileType: 'pdf',
  },
  {
    id: 'udemy-python-fundamentals',
    title: 'Python Development and Python Programming Fundamentals',
    issuer: 'Udemy (MTF Institute)',
    category: 'Python & Programming',
    issueDate: 'March 20, 2025',
    credentialId: 'UC-57d6415d-b632-4da1-a33e-f61944a07b29',
    verificationUrl: 'https://ude.my/UC-57d6415d-b632-4da1-a33e-f61944a07b29',
    filePath: '/certificates/udemy-python-fundamentals.pdf',
    fileType: 'pdf',
  },
  {
    id: 'skillected-python-snake',
    title: 'Code Your First Game: Python Snake with Turtle Graphics',
    issuer: 'SkillEcted',
    category: 'Python & Programming',
    issueDate: 'September 26, 2025',
    credentialId: 'WIVF9CXZ',
    filePath: '/certificates/skillected-python-snake-turtle.jpg',
    fileType: 'image',
    thumbnailImage: '/certificates/skillected-python-snake-turtle.jpg',
  },
  {
    id: 'skillected-nodejs-rest',
    title: 'Master RESTful APIs with Node.js & connect frontend with backend like a pro',
    issuer: 'SkillEcted',
    category: 'Cloud & Technology',
    issueDate: 'August 25, 2025',
    credentialId: 'HUBGDWXO',
    filePath: '/certificates/skillected-nodejs-restful-apis.png',
    fileType: 'image',
    thumbnailImage: '/certificates/skillected-nodejs-restful-apis.png',
  },
  {
    id: 'tech-mahindra-cybersecurity',
    title: 'Cybersecurity (Online Skilling Course)',
    issuer: 'Tech Mahindra Foundation (Skill India Digital Hub)',
    category: 'Cloud & Technology',
    issueDate: 'October 29, 2025',
    filePath: '/certificates/tech-mahindra-skill-india-cybersecurity.pdf',
    fileType: 'pdf',
  },
  {
    id: 'skillected-cybersecurity',
    title: 'Cybersecurity Basics to Phishing Defense',
    issuer: 'SkillEcted',
    category: 'Cloud & Technology',
    issueDate: 'September 19, 2025',
    credentialId: 'FRQTG6NL',
    filePath: '/certificates/skillected-cybersecurity-basics.jpg',
    fileType: 'image',
    thumbnailImage: '/certificates/skillected-cybersecurity-basics.jpg',
  },
  {
    id: 'deloitte-forage-cyber',
    title: 'Cyber Job Simulation',
    issuer: 'Deloitte / Forage',
    category: 'Cloud & Technology',
    issueDate: 'June 11, 2025',
    credentialId: 'zjSo8GDWh7aNKHXp9',
    filePath: '/certificates/deloitte-forage-cyber-simulation.pdf',
    fileType: 'pdf',
  },
  {
    id: 'emertxe-mern-internship',
    title: 'Certificate of Internship – MERN Stack (HomelyHub)',
    issuer: 'Emertxe Information Technologies',
    category: 'Professional Development',
    issueDate: 'September 16, 2026',
    credentialId: 'WMSI26_008',
    filePath: '/certificates/emertxe-mern-internship-homelyhub.pdf',
    fileType: 'pdf',
  },
  {
    id: 'kitech-workshop',
    title: 'Certificate of Workshop Participation',
    issuer: 'KiTech',
    category: 'Professional Development',
    filePath: '/certificates/kitech-workshop-participation.pdf',
    fileType: 'pdf',
  },
  {
    id: 'world-food-india-quiz',
    title: 'World Food India 2025 Quiz',
    issuer: 'Ministry of Food Processing Industries & MyGov',
    category: 'Other',
    issueDate: '2025',
    filePath: '/certificates/world-food-india-2025-quiz.jpg',
    fileType: 'image',
    thumbnailImage: '/certificates/world-food-india-2025-quiz.jpg',
  },
];
