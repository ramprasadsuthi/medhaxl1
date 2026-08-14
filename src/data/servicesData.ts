import { ServiceItem, InternshipDetail } from '../types';

export const servicesData: ServiceItem[] = [
  {
    id: 'internship-programs',
    serviceType: 'internship',
    title: 'Real-Time Industry Internship Programs',
    tagline: 'Bridging the gap between academic theory and real-world software engineering with live project execution.',
    shortDesc: 'Work on live industry codebases under the direct mentorship of Principal Architects. Gain genuine work experience, GitHub portfolios, and verified internship credentials.',
    fullDesc: 'Medha XL Internship Programs are structured to mirror high-velocity IT engineering teams. Interns participate in daily agile standups, feature sprint planning, code review pull requests, and production cloud deployments across Java Full Stack, Python AI, Test Automation, and Data Analytics.',
    audience: 'B.Tech / B.E / MCA / BCA / B.Sc final-year students, fresh graduates, and career transitioners seeking real-time project experience.',
    duration: '2 Months / 3 Months / 6 Months (Flexible Part-Time or Full-Time Tracks)',
    deliverables: [
      'Live Production Project Experience hosted on GitHub & Cloud (AWS/Render)',
      'Verified Internship Completion Certificate with Unique Verification ID',
      'Letter of Recommendation (LOR) from Senior Engineering Mentors',
      'Daily 1-on-1 Code Review & Architecture Guidance sessions',
      'Resume Project Framing & Mock Technical Interview preparation'
    ],
    keyHighlights: [
      'Agile Sprint Methodology with JIRA & GitHub PR workflows',
      'Hands-on with industry-standard CI/CD pipelines & Docker containers',
      'Collaborative team development mimicking corporate environments',
      'Direct interaction with hiring partner tech panels for PPO opportunities'
    ],
    processSteps: [
      {
        step: 1,
        title: 'Domain Selection & Technical Onboarding',
        desc: 'Select your track (Java Full Stack, Python AI, Playwright Automation, or Power BI) and set up enterprise dev environments.'
      },
      {
        step: 2,
        title: 'Live Architecture & Sprint Slicing',
        desc: 'Receive real product requirement documents (PRD) and architecture diagrams. Break down user stories in JIRA.'
      },
      {
        step: 3,
        title: 'Coding, Code Reviews & CI/CD Builds',
        desc: 'Write production-grade code, push Git branches, undergo rigorous pull request code reviews, and fix bugs.'
      },
      {
        step: 4,
        title: 'Cloud Deployment & Internship Certification',
        desc: 'Deploy live projects to the cloud, demonstrate features to the engineering panel, and receive your verified credentials.'
      }
    ],
    benefits: [
      'Stand out from thousands of generic applicants with real GitHub repositories',
      'Demonstrate deep familiarity with enterprise workflows (JIRA, Git, Postman, Docker)',
      'High conversion rate to full-time Pre-Placement Offers (PPO)',
      'Flexible remote or offline classroom internship options'
    ],
    stats: [
      { label: 'Interns Mentored', value: '4,200+' },
      { label: 'Live Projects Shipped', value: '850+' },
      { label: 'Placement Conversion', value: '88%' },
      { label: 'Avg Salary Package', value: '5.8 LPA' }
    ]
  },
  {
    id: 'college-trainings',
    serviceType: 'college',
    title: 'Technical Trainings for College Students',
    tagline: 'Campus-to-Corporate readiness programs empowering engineering & degree colleges with industry-grade IT skills.',
    shortDesc: 'Comprehensive institutional training programs, semester-break bootcamps, and faculty development partnerships designed to dramatically boost college campus placement statistics.',
    fullDesc: 'Medha XL partners with universities, engineering colleges, and polytechnics to bridge academic curricula with current IT industry expectations. We deliver intensive hands-on bootcamps in Full Stack Development, AI/ML, Software Testing, and Data Analytics, coupled with aptitude, coding interview drills, and hackathons.',
    audience: 'Engineering Colleges, Degree Institutions, Universities, Training & Placement Officers (TPO), and Student Department Clubs.',
    duration: 'Short Workshops (3-5 Days), Semester Bootcamps (30-60 Hours), or Full Academic Year Training Partnerships',
    deliverables: [
      'Customized Syllabus tailored to university curriculum gaps and hiring company tech stacks',
      'Hands-on Lab Exercises with 100% practical coding and real-time LMS portal access for all students',
      'Comprehensive Pre-Assessment & Post-Assessment analytical reporting for College Management & TPOs',
      'Co-branded Institutional Course Completion Certificates and Hackathon awards',
      'Campus Recruitment Drives through Medha XL 500+ Hiring Partner Network'
    ],
    keyHighlights: [
      'Delivered by seasoned corporate trainers and former MNC tech leads',
      'Dedicated HackerRank / LeetCode style coding assessment platform for students',
      'Soft skills, resume engineering, and Group Discussion (GD) workshops included',
      'Hybrid delivery: Expert On-Campus Trainers + 24/7 LMS Video Lecture Access'
    ],
    processSteps: [
      {
        step: 1,
        title: 'Institutional Need Assessment',
        desc: 'Consultation with College Leadership & TPO to analyze student skill baselines and target hiring company profiles.'
      },
      {
        step: 2,
        title: 'Customized Curriculum & Schedule',
        desc: 'Design semester-aligned modular syllabus spanning programming, full stack frameworks, data structures, and aptitude.'
      },
      {
        step: 3,
        title: 'Intensive Hands-on Delivery & Hackathons',
        desc: 'Daily practical lab coding sessions, project builds, and collegiate hackathons with real-time leaderboard tracking.'
      },
      {
        step: 4,
        title: 'Mock Placement Drives & Hiring Connect',
        desc: 'Simulated company recruitment tests, technical HR mock interviews, and connecting students with hiring companies.'
      }
    ],
    benefits: [
      'Dramatically elevates college placement percentage and average salary packages',
      'Equips students with modern skills like Spring Boot, Python AI, React, and Playwright',
      'Comprehensive LMS dashboard for faculty and TPOs to track student learning analytics',
      'NAAC / NBA accreditation documentation support for industry-academia linkage'
    ],
    stats: [
      { label: 'Partner Colleges', value: '45+' },
      { label: 'Students Trained', value: '18,500+' },
      { label: 'Campus Drives Conducted', value: '120+' },
      { label: 'College Placement Surge', value: '+65%' }
    ]
  },
  {
    id: 'corporate-trainings',
    serviceType: 'corporate',
    title: 'Corporate IT Training & Workforce Upskilling',
    tagline: 'Tailored enterprise learning solutions to upskill engineering teams in cutting-edge IT and AI technologies.',
    shortDesc: 'Custom-designed enterprise training programs in Java Microservices, Cloud DevOps, Python AI/GenAI, Test Automation, and Data Analytics to accelerate your company’s digital transformation.',
    fullDesc: 'Medha XL delivers outcome-driven corporate training solutions for IT enterprises, MNCs, and high-growth product companies. Whether onboarding fresh engineering cohorts, upskilling legacy teams to modern cloud microservices, or transitioning QA teams from manual to Playwright automation, our SME-led curriculums maximize productivity.',
    audience: 'CTOs, Engineering Managers, L&D Heads, HR Directors, and Corporate Tech Teams.',
    duration: 'Modular 2-Day Executive Masterclasses to Intensive 4-12 Week Enterprise Upskilling Programs',
    deliverables: [
      'Tailored Enterprise Curriculum mapped to your company tech stack and project architecture',
      'Hands-on Sandbox Environments with company-specific project simulations and case studies',
      'Role-based competency mapping, baseline evaluations, and post-training proficiency benchmarks',
      'Dedicated LMS Enterprise Portal with employee progress tracking and recorded lectures for reference',
      'Post-training support clinics and architectural consultation for team project delivery'
    ],
    keyHighlights: [
      'Trainers are active industry practitioners and Principal Architects with 12+ years experience',
      'Flexible Delivery Modes: Onsite Corporate Classrooms, Virtual Instructor-Led (VILT), or Hybrid',
      'Customized enterprise SLAs with flexible weekend and weekday executive batch timings',
      'Measurable ROI on workforce capability development and reduced project onboarding time'
    ],
    processSteps: [
      {
        step: 1,
        title: 'Skill Gap & Tech Stack Scoping',
        desc: 'Deep-dive session with your Engineering Leads & L&D managers to understand specific project goals and skill requirements.'
      },
      {
        step: 2,
        title: 'Bespoke Program Architecture',
        desc: 'Crafting tailored modules, practical code labs, security guidelines, and capstone project specifications.'
      },
      {
        step: 3,
        title: 'Interactive SME-Led Training Delivery',
        desc: 'Live interactive coding, architectural deep-dives, live debugging clinics, and best-practice workshops.'
      },
      {
        step: 4,
        title: 'Outcome Assessment & Analytics Report',
        desc: 'Comprehensive reporting on employee engagement, code test scores, capstone deliverables, and readiness metrics.'
      }
    ],
    benefits: [
      'Drastically reduce time-to-productivity for new hires and internal project re-allocations',
      'Eliminate technical debt by teaching enterprise clean code and modern security standards',
      'High retention and employee satisfaction through meaningful career upskilling',
      'Transparent enterprise pricing with scalable cohort-based licensing'
    ],
    stats: [
      { label: 'Corporate Clients', value: '80+' },
      { label: 'Professionals Upskilled', value: '12,000+' },
      { label: 'Client Satisfaction CSAT', value: '98.4%' },
      { label: 'Avg Onboarding Time Saved', value: '60%' }
    ]
  }
];

export const internshipProgramsData: InternshipDetail[] = [
  {
    id: 'intern-java',
    title: 'Java Full Stack & Cloud Microservices Internship',
    domain: 'Enterprise Software Development',
    duration: '3 Months / 6 Months',
    mode: 'Hybrid (Virtual + Lab Access)',
    eligibility: 'B.Tech / B.E / MCA / BCA / B.Sc students or freshers with basic Java/programming concepts',
    stipendOrCertificate: 'Project Certificate + LOR + Performance Stipend Opportunity',
    liveProjects: [
      'Multi-tenant SaaS Invoicing & Billing Microservice',
      'Enterprise Real-time Notification & Event Streaming Engine',
      'Healthcare Appointment & EHR Management System'
    ],
    keyPerks: [
      'Live code reviews on GitHub with Senior Tech Leads',
      'Agile Sprint participation with JIRA boards',
      '100% placement interview referrals on successful completion',
      'Lifetime LMS recorded access to all architectural masterclasses'
    ],
    technologies: ['Java 21', 'Spring Boot 3', 'Microservices', 'React.js', 'PostgreSQL', 'Docker', 'AWS'],
    openings: 15
  },
  {
    id: 'intern-ai',
    title: 'Python, Machine Learning & Generative AI Internship',
    domain: 'Artificial Intelligence & Data Science',
    duration: '3 Months / 6 Months',
    mode: 'Virtual Live Mentorship',
    eligibility: 'Students & graduates with Python fundamentals and interest in AI/ML algorithms',
    stipendOrCertificate: 'Verified AI Intern Certificate + Capstone Showcase + LOR',
    liveProjects: [
      'Enterprise RAG Knowledge Assistant with Vector DB',
      'Autonomous Multi-Agent Market Research Scraper',
      'Predictive Customer Analytics & Churn Forecast Engine'
    ],
    keyPerks: [
      'Work with commercial LLM APIs (Gemini, OpenAI) and open-source models',
      'Build end-to-end AI applications using Streamlit & FastAPI',
      'Publish technical project case studies on LinkedIn & Medium',
      'Direct mentorship from Data Scientists @ Top Tech firms'
    ],
    technologies: ['Python', 'Pandas', 'Scikit-Learn', 'LangChain', 'ChromaDB', 'Gemini Pro', 'FastAPI'],
    openings: 12
  },
  {
    id: 'intern-qa',
    title: 'Modern QA Automation (Selenium & Playwright) Internship',
    domain: 'Software Quality Engineering & SDET',
    duration: '2 Months / 3 Months',
    mode: 'Hybrid / Virtual',
    eligibility: 'Freshers and career switchers wanting to build automated testing portfolios',
    stipendOrCertificate: 'SDET Intern Certificate + Verified Test Repositories + LOR',
    liveProjects: [
      'Full-Scale E-Commerce Playwright TypeScript Regression Suite',
      'Banking Portal Hybrid Data-Driven Selenium Framework',
      'Microservice REST API Test Suite with Postman & REST Assured'
    ],
    keyPerks: [
      'Write 100+ automated test scripts covering complex web tables, iframes, and APIs',
      'Integrate automated tests into GitHub Actions CI/CD pipelines',
      'Mock interview preparation with senior SDET managers',
      'Direct referrals to hiring partner testing openings'
    ],
    technologies: ['Playwright', 'Selenium WebDriver', 'Java', 'TypeScript', 'TestNG', 'Cucumber BDD', 'Jenkins'],
    openings: 18
  },
  {
    id: 'intern-data',
    title: 'Business Analytics, Advanced Excel & Power BI Internship',
    domain: 'Data Analytics & Business Intelligence',
    duration: '2 Months / 3 Months',
    mode: 'Virtual Live Sessions',
    eligibility: 'Commerce, Science, and Engineering students seeking Data/Business Analyst careers',
    stipendOrCertificate: 'BI Analyst Intern Certificate + Live Dashboard Portfolio',
    liveProjects: [
      'Executive C-Suite Commercial Performance Dashboard',
      'Supply Chain Lead Time & Inventory Analytics',
      'FinTech Credit Risk & Customer Segmentation Suite'
    ],
    keyPerks: [
      'Create 5+ production-grade Power BI dashboards for your portfolio',
      'Master DAX formulas, Power Query ETL, and SQL window functions',
      'Real-world business case studies with messy raw datasets',
      'Resume polishing and presentation skills workshops'
    ],
    technologies: ['Power BI', 'DAX', 'Advanced Excel', 'Power Query', 'SQL', 'Python Pandas'],
    openings: 10
  }
];
