export type NavigationPage = 
  | 'home' 
  | 'courses' 
  | 'lms' 
  | 'services' 
  | 'internships' 
  | 'college' 
  | 'corporate' 
  | 'batches' 
  | 'placements' 
  | 'verify' 
  | 'contact';

export type CourseCategory = 
  | 'all'
  | 'java' 
  | 'python' 
  | 'testing' 
  | 'data' 
  | 'foundations' 
  | 'ai';

export interface CourseModule {
  id: string;
  moduleNumber: number;
  title: string;
  durationHours: number;
  topics: string[];
  hasLiveProject: boolean;
  projectTitle?: string;
}

export interface LmsRecordingLesson {
  id: string;
  moduleNumber: number;
  title: string;
  durationMinutes: number;
  videoThumb: string;
  isFreePreview: boolean;
  videoUrl?: string;
  summary: string;
  codeSnippet?: string;
  language?: string;
  notesTitle?: string;
  quiz?: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export interface CourseItem {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  category: CourseCategory;
  level: 'Beginner' | 'Intermediate' | 'Beginner to Advanced' | 'All Levels';
  durationWeeks: string;
  totalHours: string;
  mode: 'Live Online + LMS' | 'Classroom + LMS' | 'Self-Paced LMS' | 'Hybrid';
  rating: number;
  reviewsCount: number;
  studentsEnrolled: number;
  badge?: string;
  iconName: string;
  accentColor: string;
  shortDescription: string;
  fullOverview: string;
  highlights: string[];
  skillsTaught: string[];
  toolsCovered: string[];
  prerequisites: string;
  targetAudience: string[];
  projectsCount: number;
  realProjects: {
    title: string;
    description: string;
    techStack: string[];
  }[];
  batchDetails: {
    nextBatchDate: string;
    timeSlot: string;
    days: string;
    instructor: string;
    instructorExp: string;
    seatsLeft: number;
    feeOriginal: number;
    feeDiscounted: number;
  };
  modules: CourseModule[];
  lmsRecordings: LmsRecordingLesson[];
}

export interface ServiceItem {
  id: string;
  serviceType: 'internship' | 'college' | 'corporate';
  title: string;
  tagline: string;
  shortDesc: string;
  fullDesc: string;
  audience: string;
  duration: string;
  deliverables: string[];
  keyHighlights: string[];
  processSteps: {
    step: number;
    title: string;
    desc: string;
  }[];
  benefits: string[];
  stats: {
    label: string;
    value: string;
  }[];
}

export interface BatchScheduleItem {
  id: string;
  courseId: string;
  courseTitle: string;
  category: CourseCategory;
  batchType: 'Morning Live Batch' | 'Evening Live Batch' | 'Weekend Live Bootcamp' | 'Fast-Track Batch';
  startDate: string;
  timeSlot: string;
  days: string;
  trainer: string;
  trainerExp: string;
  mode: 'Live Interactive (Zoom/Meet)' | 'Classroom / Hybrid' | 'Corporate Dedicated';
  seatsTotal: number;
  seatsFilled: number;
  status: 'Filling Fast' | 'Starting This Week' | 'Admissions Open' | 'Few Seats Left';
  price: number;
  originalPrice: number;
}

export interface StudentPlacement {
  id: string;
  studentName: string;
  avatar: string;
  courseTaken: string;
  completionYear: string;
  placedCompany: string;
  companyLogo?: string;
  designation: string;
  salaryPackage: string;
  previousBackground: string;
  testimonial: string;
  linkedinUrl?: string;
  isFeatured?: boolean;
}

export interface InternshipDetail {
  id: string;
  title: string;
  domain: string;
  duration: string;
  mode: string;
  eligibility: string;
  stipendOrCertificate: string;
  liveProjects: string[];
  keyPerks: string[];
  technologies: string[];
  openings: number;
}

export interface VerifiedCertificate {
  certificateId: string;
  studentName: string;
  studentId: string;
  courseTitle: string;
  issueDate: string;
  grade: string;
  projectCompleted: string;
  mentorName: string;
  status: 'VALID & VERIFIED' | 'EXPIRED' | 'NOT_FOUND';
  skillsCertified: string[];
  verificationUrl: string;
}

export interface FaqItem {
  id: string;
  category: 'courses' | 'lms' | 'internships' | 'corporate' | 'placements' | 'general';
  question: string;
  answer: string;
}
