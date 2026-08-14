import { StudentPlacement } from '../types';

export const placementsData: StudentPlacement[] = [
  {
    id: 'place-1',
    studentName: 'Venkata Sai Kumar',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    courseTaken: 'Java Full Stack Development with Spring Boot & React',
    completionYear: '2025',
    placedCompany: 'Cognizant Technology Solutions',
    companyLogo: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=120&q=80',
    designation: 'Associate Software Engineer',
    salaryPackage: '7.5 LPA',
    previousBackground: 'Mechanical Engineering (2 Year Career Gap)',
    testimonial: 'Transitioning from Mechanical to Java Full Stack felt impossible until I joined Medha XL. The live microservices projects, daily code reviews, and mock technical rounds transformed my confidence. Cracking Cognizant on my first attempt was a dream come true!',
    isFeatured: true
  },
  {
    id: 'place-2',
    studentName: 'Pooja Reddy',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80',
    courseTaken: 'Python with AI, ML & Generative AI',
    completionYear: '2025',
    placedCompany: 'Accenture AI Labs',
    companyLogo: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=120&q=80',
    designation: 'AI / Prompt Engineer',
    salaryPackage: '9.2 LPA',
    previousBackground: 'B.Sc Statistics Fresher',
    testimonial: 'Medha XL’s Python with AI course is far ahead of conventional syllabus. Building real RAG systems, integrating Gemini APIs, and deploying on cloud gave me talking points that amazed interviewers. The LMS recordings helped me revise anytime!',
    isFeatured: true
  },
  {
    id: 'place-3',
    studentName: 'K. Rajeshwar Rao',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    courseTaken: 'Modern Automation Testing with Playwright & TypeScript',
    completionYear: '2025',
    placedCompany: 'Capgemini Financial Services',
    companyLogo: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=120&q=80',
    designation: 'Senior SDET Automation Engineer',
    salaryPackage: '12.0 LPA',
    previousBackground: 'Manual QA (110% Salary Hike)',
    testimonial: 'I was stuck in manual testing for 4 years. Learning Playwright and TypeScript with Medha XL was the turning point. The focus on network mocking, CI/CD, and Page Object Model helped me secure a 110% salary hike in my new role!',
    isFeatured: true
  },
  {
    id: 'place-4',
    studentName: 'Deepika S.',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
    courseTaken: 'Advanced Excel & Power BI for Business Analytics',
    completionYear: '2025',
    placedCompany: 'Deloitte USI',
    companyLogo: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=120&q=80',
    designation: 'Business & BI Analyst',
    salaryPackage: '8.4 LPA',
    previousBackground: 'B.Com (Commerce Graduate)',
    testimonial: 'Coming from a commerce background, I wanted to enter high-paying tech analytics. The DAX modeling and interactive dashboard projects in Power BI gave me practical skills that I use every day at Deloitte.',
    isFeatured: true
  },
  {
    id: 'place-5',
    studentName: 'Mohd. Imran Khan',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    courseTaken: 'Automation Testing with Selenium WebDriver & Java',
    completionYear: '2025',
    placedCompany: 'Wipro Digital',
    companyLogo: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=120&q=80',
    designation: 'QA Automation Engineer',
    salaryPackage: '6.8 LPA',
    previousBackground: 'B.Tech Fresher (ECE Branch)',
    testimonial: 'The trainer’s depth in Selenium 4 and TestNG framework creation is phenomenal. Every doubt was cleared patiently. The placement team arranged 5 interviews within 3 weeks of course completion.',
    isFeatured: false
  },
  {
    id: 'place-6',
    studentName: 'Swathi Narayanan',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80',
    courseTaken: 'Core Java Programming & Data Structures',
    completionYear: '2025',
    placedCompany: 'TCS Digital',
    companyLogo: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=120&q=80',
    designation: 'Systems Engineer',
    salaryPackage: '7.2 LPA',
    previousBackground: 'B.Sc Computer Science',
    testimonial: 'Medha XL’s Core Java course helped me crack the tough TCS Digital coding assessment. The focus on Java Collections and time-complexity optimization was crucial.',
    isFeatured: false
  }
];

export const studentPlacementsData = placementsData.map(p => ({
  id: p.id,
  name: p.studentName,
  photo: p.avatar,
  courseCompleted: p.courseTaken,
  placedRole: p.designation,
  placedCompany: p.placedCompany,
  packageLpa: p.salaryPackage,
  salaryHike: p.previousBackground.includes('110%') ? '110%' : '140%',
  previousBackground: p.previousBackground,
  quote: p.testimonial,
  year: p.completionYear
}));

export const hiringPartners = [
  'TCS', 'Infosys', 'Wipro', 'Accenture', 'Cognizant', 'Capgemini',
  'Tech Mahindra', 'HCLTech', 'Deloitte', 'LTI Mindtree', 'Oracle',
  'Amazon Web Services', 'Qualcomm', 'Virtusa', 'Persistent Systems', 'CGI'
];

export const hiringPartnersData = hiringPartners.map(name => ({ name }));

export const placementMetrics = {
  placementRate: '95.4%',
  totalPlaced: '14,200+',
  avgPackage: '7.8 LPA',
  highestPackage: '28.5 LPA',
  hiringPartners: '500+'
};
