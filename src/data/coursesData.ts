import { CourseItem } from '../types';

export const coursesData: CourseItem[] = [
  {
    id: 'java-full-stack',
    slug: 'java-full-stack-developer',
    title: 'Java Full Stack Development with Spring Boot & React',
    tagline: 'Become an enterprise-ready Full Stack Java Engineer with Microservices, Spring Boot, React, and Cloud CI/CD.',
    category: 'java',
    level: 'Beginner to Advanced',
    durationWeeks: '16 Weeks',
    totalHours: '120+ Hours',
    mode: 'Live Online + LMS',
    rating: 4.9,
    reviewsCount: 384,
    studentsEnrolled: 2450,
    badge: 'Bestseller & Highest Placed',
    iconName: 'Layers',
    accentColor: '#3B82F6',
    shortDescription: 'End-to-end masterclass covering Core Java, OOPs, Advanced Java, Spring Boot, REST APIs, Microservices, React.js frontend, PostgreSQL, Docker, and AWS deployment.',
    fullOverview: 'The Medha XL Java Full Stack Developer Program is meticulously crafted by Principal Architects to take you from foundational programming to deploying robust enterprise microservices. You build 4 live production projects with Spring Cloud, Hibernate/JPA, JWT Security, React hooks, Redux, and Docker containers.',
    highlights: [
      'Comprehensive Core & Advanced Java with Collections & Multi-threading',
      'Production Spring Boot 3.x, Microservices Architecture & Spring Security',
      'Modern React 19 Frontend with Tailwind CSS & State Management',
      '4 Industry Capstones with Live Mentor Code Reviews',
      '100% Placement Assistance & Technical Mock Interview Drills'
    ],
    skillsTaught: [
      'Core Java & OOPs',
      'Java 8/17/21 Streams & Lambdas',
      'Spring Boot & Hibernate/JPA',
      'Microservices & Eureka',
      'React.js & TypeScript',
      'REST APIs & Swagger',
      'PostgreSQL & MySQL',
      'Docker, Git & AWS'
    ],
    toolsCovered: ['IntelliJ IDEA', 'Spring Tool Suite', 'VS Code', 'Postman', 'Docker', 'Git & GitHub', 'Maven', 'Jenkins', 'AWS EC2'],
    prerequisites: 'Basic logical thinking. No prior programming experience required; we start from absolute basics.',
    targetAudience: [
      'Fresh graduates & engineering students aspiring for software developer roles',
      'Manual testers & support engineers switching to development',
      'Working professionals seeking salary increments & full stack upgrades'
    ],
    projectsCount: 4,
    realProjects: [
      {
        title: 'Enterprise FinTech Banking & Payment Gateway',
        description: 'Microservice-based banking system with Spring Boot, JWT auth, Kafka event stream, React dashboard, and payment reconciliation.',
        techStack: ['Java 21', 'Spring Boot 3', 'Kafka', 'React.js', 'PostgreSQL', 'Docker']
      },
      {
        title: 'Cloud-Scale E-Commerce Marketplace',
        description: 'Full stack shopping engine with product catalog service, cart, inventory microservice, search indexing, and Stripe checkout.',
        techStack: ['Spring Cloud', 'Hibernate', 'React', 'Tailwind', 'Redis', 'AWS']
      },
      {
        title: 'Healthcare Patient Portal & Tele-Consultation',
        description: 'HIPAA-compliant medical record management system with doctor scheduling, appointment video rooms, and PDF report generators.',
        techStack: ['Spring Security', 'REST APIs', 'React Redux', 'MySQL']
      },
      {
        title: 'Corporate Employee Management & Payroll Suite',
        description: 'Role-based access control (RBAC) portal managing timesheets, leave workflows, salary slip calculation, and tax declarations.',
        techStack: ['Spring Boot', 'JPA', 'React', 'Docker']
      }
    ],
    batchDetails: {
      nextBatchDate: 'Next Monday (Limited Seats)',
      timeSlot: '7:00 AM - 8:30 AM IST (Morning) & 8:00 PM - 9:30 PM IST (Evening)',
      days: 'Monday to Friday (Live) + Weekend Project Clinics',
      instructor: 'S. Ramakrishna (14+ Yrs Exp, Ex-Wipro / Tech Lead)',
      instructorExp: '14+ Years in Enterprise Java & Distributed Systems',
      seatsLeft: 6,
      feeOriginal: 35000,
      feeDiscounted: 24999
    },
    modules: [
      {
        id: 'mod-jfs-1',
        moduleNumber: 1,
        title: 'Core Java Fundamentals, OOPs & Memory Architecture',
        durationHours: 25,
        topics: [
          'Java Architecture, JVM, JRE, JDK internals',
          'Data types, Operators, Control structures & Loops',
          'Object-Oriented Programming (Encapsulation, Inheritance, Polymorphism, Abstraction)',
          'Interfaces, Abstract Classes, and Packages',
          'Garbage Collection, Heap vs Stack memory dynamics',
          'String Handling, StringBuilder, and Immortality concepts'
        ],
        hasLiveProject: true,
        projectTitle: 'Bank Account & Transaction Management Console App'
      },
      {
        id: 'mod-jfs-2',
        moduleNumber: 2,
        title: 'Advanced Java: Collections Framework, Streams & Concurrency',
        durationHours: 25,
        topics: [
          'Collection Architecture: List (ArrayList, LinkedList), Set (HashSet, TreeSet), Map (HashMap, ConcurrentHashMap)',
          'Generics and Type Safety',
          'Exception Handling: Checked vs Unchecked, Custom Exceptions',
          'Multi-threading, Synchronization, Executors Framework & Virtual Threads',
          'Java 8 to 21 features: Lambda Expressions, Stream API, Optional class, Records'
        ],
        hasLiveProject: true,
        projectTitle: 'High-Throughput Concurrent Order Processing Engine'
      },
      {
        id: 'mod-jfs-3',
        moduleNumber: 3,
        title: 'Database Engineering, SQL & Hibernate / Spring Data JPA',
        durationHours: 20,
        topics: [
          'Relational Database design, Normalization, DDL & DML operations',
          'Complex Joins, Sub-queries, Grouping, and Index optimization in PostgreSQL',
          'JDBC vs ORM Frameworks',
          'Hibernate Entity Lifecycle, Mappings (1-1, 1-N, N-N), Cascading & Fetch Strategies',
          'Spring Data JPA Repositories, Custom Queries, Pagination & Sorting'
        ],
        hasLiveProject: false
      },
      {
        id: 'mod-jfs-4',
        moduleNumber: 4,
        title: 'Spring Boot 3.x & Enterprise RESTful Microservices',
        durationHours: 30,
        topics: [
          'Spring Core: Inversion of Control (IoC), Dependency Injection (DI), Annotations',
          'Building RESTful APIs with Spring MVC, Request Mapping, DTOs & Validation',
          'Spring Security 6 with JWT Token Authentication & Role-Based Auth (RBAC)',
          'Microservices architecture with Spring Cloud: Service Discovery (Eureka), API Gateway',
          'Inter-service communication with OpenFeign & Resilient Circuit Breakers (Resilience4j)',
          'Exception Handling with @ControllerAdvice and OpenApi/Swagger documentation'
        ],
        hasLiveProject: true,
        projectTitle: 'Microservice-based E-Commerce Inventory & Billing Engine'
      },
      {
        id: 'mod-jfs-5',
        moduleNumber: 5,
        title: 'Modern Frontend Development: React.js, Tailwind CSS & State Management',
        durationHours: 25,
        topics: [
          'Modern JavaScript (ES6+): Promises, Async/Await, Destructuring, Modules',
          'React Components, JSX, Props, State and Lifecycle',
          'React Hooks: useState, useEffect, useContext, useMemo, useRef, Custom Hooks',
          'Form handling, Axios API integration & Interceptors',
          'Routing with React Router v6, Protected Routes for Auth',
          'State Management with Context API / Redux Toolkit & Tailwind CSS UI styling'
        ],
        hasLiveProject: true,
        projectTitle: 'Full Responsive Admin Dashboard & Customer Web App'
      },
      {
        id: 'mod-jfs-6',
        moduleNumber: 6,
        title: 'DevOps, Docker, CI/CD Pipeline & AWS Cloud Deployment',
        durationHours: 15,
        topics: [
          'Git Branching strategies, Pull Requests, Code Review workflows',
          'Dockerizing Spring Boot and React applications with Multi-Stage builds',
          'Docker Compose for multi-container orchestration (App + DB + Redis)',
          'GitHub Actions CI/CD pipeline automation',
          'Deploying full stack applications on AWS EC2 & RDS instances'
        ],
        hasLiveProject: true,
        projectTitle: 'Live Production Cloud Deployment on AWS with Custom Domain'
      }
    ],
    lmsRecordings: [
      {
        id: 'rec-jfs-101',
        moduleNumber: 1,
        title: 'Class 01: Java Ecosystem, JVM Deep Dive & Memory Allocation',
        durationMinutes: 78,
        videoThumb: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=80',
        isFreePreview: true,
        summary: 'Detailed walkthrough of Java Virtual Machine (JVM) internals, ClassLoader subsystem, Bytecode execution, Stack vs Heap memory areas, and setting up JDK 21 in IntelliJ IDEA.',
        codeSnippet: `public class MemoryDemo {\n    public static void main(String[] args) {\n        int primitiveVal = 42; // Stack\n        String msg = new String("Medha XL Java"); // Heap reference\n        System.out.println("JVM loaded successfully: " + msg);\n    }\n}`,
        language: 'java',
        notesTitle: 'LMS-Notes-Mod01-Java-Internals.pdf',
        quiz: {
          question: 'Where are object instances created in Java during runtime?',
          options: ['Stack Memory', 'Heap Memory', 'Method Area / Metaspace', 'CPU Registers'],
          correctIndex: 1,
          explanation: 'In Java, all objects created via the new keyword are allocated in the Heap Memory, while local variable references reside on the Thread Stack.'
        }
      },
      {
        id: 'rec-jfs-102',
        moduleNumber: 1,
        title: 'Class 02: OOPs in Action - Interfaces, Polymorphism & Abstract Classes',
        durationMinutes: 84,
        videoThumb: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80',
        isFreePreview: true,
        summary: 'Practical implementation of Loose Coupling using Java Interfaces, Default & Static methods, Dynamic Method Dispatch, and real-time payment gateway abstraction.',
        codeSnippet: `public interface PaymentGateway {\n    boolean processPayment(double amount);\n    default void logTransaction(String txId) {\n        System.out.println("Audit Log: " + txId);\n    }\n}`,
        language: 'java',
        notesTitle: 'LMS-Notes-Mod01-OOP-Polymorphism.pdf',
        quiz: {
          question: 'Can an interface in Java 8+ have concrete methods with implementation?',
          options: ['No, interfaces can only have abstract methods', 'Yes, using the default or static keyword', 'Only if the class is marked abstract', 'Only private methods are permitted'],
          correctIndex: 1,
          explanation: 'Java 8 introduced default and static methods in interfaces, allowing backwards-compatible method implementations.'
        }
      },
      {
        id: 'rec-jfs-201',
        moduleNumber: 2,
        title: 'Class 03: Java Streams API, Parallel Streams & Lambda Expressions',
        durationMinutes: 92,
        videoThumb: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80',
        isFreePreview: false,
        summary: 'Mastering functional programming in Java: filter, map, flatMap, reduce, collectors, and high-performance parallel processing on large dataset streams.',
        codeSnippet: `List<Employee> topEarners = employees.stream()\n    .filter(e -> e.getSalary() > 100000)\n    .sorted(Comparator.comparing(Employee::getSalary).reversed())\n    .collect(Collectors.toList());`,
        language: 'java',
        notesTitle: 'LMS-Notes-Mod02-Streams-Lambdas.pdf'
      },
      {
        id: 'rec-jfs-401',
        moduleNumber: 4,
        title: 'Class 04: Building Secure REST APIs with Spring Boot 3 & JWT Auth',
        durationMinutes: 95,
        videoThumb: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80',
        isFreePreview: false,
        summary: 'Step-by-step setup of Spring Security 6, custom SecurityFilterChain, JWT generation, validation filters, and protecting sensitive REST endpoints.',
        codeSnippet: `@RestController\n@RequestMapping("/api/v1/auth")\npublic class AuthController {\n    @PostMapping("/login")\n    public ResponseEntity<AuthResponse> login(@RequestBody LoginRequest req) {\n        return ResponseEntity.ok(authService.authenticate(req));\n    }\n}`,
        language: 'java',
        notesTitle: 'LMS-Notes-Mod04-SpringSecurity-JWT.pdf'
      }
    ]
  },
  {
    id: 'core-java',
    slug: 'core-java-programming',
    title: 'Core Java Programming & Data Structures',
    tagline: 'Build an unbeatable foundation in Object-Oriented Programming, Data Structures, and Clean Code principles.',
    category: 'java',
    level: 'Beginner',
    durationWeeks: '8 Weeks',
    totalHours: '60+ Hours',
    mode: 'Live Online + LMS',
    rating: 4.8,
    reviewsCount: 290,
    studentsEnrolled: 1820,
    badge: 'Foundation Essential',
    iconName: 'Code',
    accentColor: '#0284C7',
    shortDescription: 'Ideal starting point for college students and beginners to master Java syntax, OOPs concepts, collections, file I/O, multithreading, and algorithmic problem solving.',
    fullOverview: 'Core Java is the bedrock of enterprise software engineering and technical coding interviews. This course provides line-by-line coding practice, debugging techniques, and algorithm problem-solving to help you ace product and service-based company technical rounds.',
    highlights: [
      'Zero-to-Hero curriculum tailored for Freshers and Non-IT switchers',
      '150+ Coding challenges & HackerRank / LeetCode style problems',
      'Extensive coverage of Java Collections & Custom Data Structure implementations',
      'Dedicated Doubt Clearing Sessions & Assignment Evaluation',
      'ISO Aligned Certificate with Project Portfolio'
    ],
    skillsTaught: [
      'Java Syntax & Type Systems',
      'OOPs (Inheritance, Polymorphism, Abstraction, Encapsulation)',
      'Exception Handling & Custom Exceptions',
      'Java Collections (List, Set, Map, Queue)',
      'File Handling & NIO',
      'Multithreading & Synchronization',
      'JDBC & MySQL Integration'
    ],
    toolsCovered: ['Eclipse', 'IntelliJ IDEA Community', 'MySQL Workbench', 'Git', 'Maven'],
    prerequisites: 'None. Complete beginner-friendly.',
    targetAudience: [
      'B.Tech / MCA / B.Sc / BCA students preparing for campus placements',
      'Non-IT graduates seeking a smooth transition into programming'
    ],
    projectsCount: 2,
    realProjects: [
      {
        title: 'Console-based Student Information & Grade Evaluator',
        description: 'Modular application managing student profiles, semester course enrollments, CGPA calculations, and file serialization.',
        techStack: ['Java SE', 'Collections', 'File I/O', 'JUnit']
      },
      {
        title: 'Automated ATM Simulator with Multi-threading',
        description: 'Simulates concurrent user cash withdrawals, balance inquiries, transaction ledgers, and race condition prevention using synchronization.',
        techStack: ['Java Concurrency', 'JDBC', 'MySQL']
      }
    ],
    batchDetails: {
      nextBatchDate: 'Starting this Saturday (Weekend Batch)',
      timeSlot: '9:30 AM - 12:00 PM IST (Saturday & Sunday)',
      days: 'Weekend Regular + Mid-week Doubt Clinic',
      instructor: 'P. Sudhakar (10+ Yrs Exp, Senior Java Specialist)',
      instructorExp: '10+ Years Corporate Java Trainer',
      seatsLeft: 8,
      feeOriginal: 18000,
      feeDiscounted: 11999
    },
    modules: [
      {
        id: 'mod-cj-1',
        moduleNumber: 1,
        title: 'Java Fundamentals & Control Flow',
        durationHours: 15,
        topics: ['JVM architecture', 'Variables, Primitive vs Reference Types', 'Operators & Precedence', 'Conditionals & Switch expressions', 'Loops & Loop control'],
        hasLiveProject: false
      },
      {
        id: 'mod-cj-2',
        moduleNumber: 2,
        title: 'Object-Oriented Programming (OOPs) Masterclass',
        durationHours: 20,
        topics: ['Classes, Objects, Constructors', 'this & super keywords', 'Inheritance & Method Overriding', 'Polymorphism & Dynamic Binding', 'Abstract Classes vs Interfaces'],
        hasLiveProject: true,
        projectTitle: 'Inventory Tracking OOP Framework'
      },
      {
        id: 'mod-cj-3',
        moduleNumber: 3,
        title: 'Collections, Generics & Modern Java Features',
        durationHours: 15,
        topics: ['ArrayList, LinkedList, Vector', 'HashSet, TreeSet, LinkedHashSet', 'HashMap, TreeMap internal working', 'Comparable vs Comparator', 'Lambda Expressions & Stream basics'],
        hasLiveProject: true,
        projectTitle: 'Custom Key-Value Cache Engine'
      },
      {
        id: 'mod-cj-4',
        moduleNumber: 4,
        title: 'Exception Handling, Threads & Database Connectivity',
        durationHours: 15,
        topics: ['try-catch-finally, try-with-resources', 'Custom exceptions', 'Thread life cycle, Runnable, synchronized blocks', 'JDBC Architecture & CRUD operations in MySQL'],
        hasLiveProject: true,
        projectTitle: 'Console ATM & Mini Banking System'
      }
    ],
    lmsRecordings: [
      {
        id: 'rec-cj-101',
        moduleNumber: 1,
        title: 'Class 01: Introduction to Java, Data Types & Writing First Program',
        durationMinutes: 70,
        videoThumb: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=600&q=80',
        isFreePreview: true,
        summary: 'Installing JDK, configuring PATH environment variables, writing your first Hello World class, and dissecting public static void main(String[] args).',
        codeSnippet: `public class Main {\n    public static void main(String[] args) {\n        System.out.println("Welcome to Medha XL Core Java!");\n    }\n}`,
        language: 'java',
        notesTitle: 'CoreJava-Class01-Setup.pdf',
        quiz: {
          question: 'What is the default value of an uninitialized int instance variable in Java?',
          options: ['0', 'null', 'undefined', 'Garbage value'],
          correctIndex: 0,
          explanation: 'In Java, numeric instance variables are automatically initialized to 0 by the JVM.'
        }
      }
    ]
  },
  {
    id: 'python-ai',
    slug: 'python-with-artificial-intelligence',
    title: 'Python with AI, Machine Learning & Generative AI',
    tagline: 'Master Python programming, Data Science libraries, Neural Networks, LangChain, LLMs, and Generative AI Agents.',
    category: 'python',
    level: 'Beginner to Advanced',
    durationWeeks: '14 Weeks',
    totalHours: '100+ Hours',
    mode: 'Live Online + LMS',
    rating: 4.9,
    reviewsCount: 412,
    studentsEnrolled: 2890,
    badge: 'High Demand in 2026',
    iconName: 'Cpu',
    accentColor: '#10B981',
    shortDescription: 'Cutting-edge program covering Python core, NumPy, Pandas, Scikit-Learn, Deep Learning basics, OpenAI / Gemini APIs, LangChain, RAG systems, and AI agent architectures.',
    fullOverview: 'Artificial Intelligence is revolutionizing the tech industry. In this program, you will not just learn Python syntax; you will engineer intelligent AI applications, build Retrieval Augmented Generation (RAG) pipelines, integrate Large Language Models (LLMs), and deploy automated AI workflows.',
    highlights: [
      'Comprehensive Python 3.12+ fundamentals to advanced object-oriented design',
      'Data wrangling with NumPy, Pandas, Matplotlib, and Scikit-Learn',
      'Prompt Engineering, Gemini API, OpenAI API, and LangChain Framework',
      'Build Real RAG (Retrieval-Augmented Generation) Chatbots with Vector Databases (ChromaDB / Pinecone)',
      'Deploy AI Web Apps using Streamlit and FastAPI on Cloud'
    ],
    skillsTaught: [
      'Python Programming & Scripting',
      'NumPy, Pandas, Data Cleansing',
      'Machine Learning Algorithms (Regression, Classification, Clustering)',
      'Generative AI & LLM Prompting',
      'LangChain & LlamaIndex',
      'Vector Databases & Embeddings',
      'FastAPI & Streamlit Deployment'
    ],
    toolsCovered: ['Jupyter Notebook', 'Google Colab', 'VS Code', 'Git', 'Streamlit', 'FastAPI', 'LangChain', 'ChromaDB', 'Hugging Face'],
    prerequisites: 'No prior programming required. Basic high school math is helpful.',
    targetAudience: [
      'Software developers and engineers seeking to pivot into AI/ML engineering',
      'Data enthusiasts, researchers, and freshers aiming for High-Paying AI roles',
      'Product managers and business analysts who want to build AI-driven tools'
    ],
    projectsCount: 4,
    realProjects: [
      {
        title: 'Enterprise AI Document Assistant (RAG Pipeline)',
        description: 'Upload PDF manuals, financial reports, or legal docs and query them with semantic search, citations, and Gemini LLM answers.',
        techStack: ['Python', 'LangChain', 'ChromaDB', 'Gemini Pro', 'Streamlit']
      },
      {
        title: 'Predictive Customer Churn & Lifetime Value Model',
        description: 'End-to-end Machine Learning pipeline predicting customer cancellations with feature importance and risk scoring.',
        techStack: ['Python', 'Scikit-Learn', 'Pandas', 'XGBoost', 'FastAPI']
      },
      {
        title: 'Autonomous Multi-Agent Market Research Bot',
        description: 'AI agent system that searches live web sources, aggregates financial news, extracts sentiment, and drafts executive summaries.',
        techStack: ['Python', 'LangGraph', 'OpenAI API', 'BeautifulSoup']
      },
      {
        title: 'AI Code Reviewer & Security Vulnerability Scanner',
        description: 'Web tool that parses GitHub repository code files, identifies bugs, and suggests optimized refactored pull requests.',
        techStack: ['Python', 'FastAPI', 'Streamlit', 'AST Parser']
      }
    ],
    batchDetails: {
      nextBatchDate: 'Next Tuesday (Evening Live)',
      timeSlot: '8:00 PM - 9:30 PM IST (Mon-Fri)',
      days: 'Monday to Friday Live Classes + Saturday Hands-on Hackathons',
      instructor: 'Dr. Vivek Sharma (Ex-Data Scientist @ Fortune 500, AI Researcher)',
      instructorExp: '12+ Years in AI/ML & NLP Systems',
      seatsLeft: 5,
      feeOriginal: 38000,
      feeDiscounted: 26999
    },
    modules: [
      {
        id: 'mod-py-1',
        moduleNumber: 1,
        title: 'Python Core, Advanced Data Structures & OOPs',
        durationHours: 20,
        topics: [
          'Python setup, virtual environments, Jupyter Notebooks',
          'Data types, Strings, Lists, Tuples, Dictionaries, Sets',
          'Functions, *args, **kwargs, Lambda functions, List Comprehensions',
          'File I/O, JSON processing, Modules and Package management',
          'Object-Oriented Programming (Classes, Methods, Inheritance, Magic Methods)'
        ],
        hasLiveProject: true,
        projectTitle: 'Automated Log Analyzer & CLI Utility'
      },
      {
        id: 'mod-py-2',
        moduleNumber: 2,
        title: 'Data Science Foundations: NumPy, Pandas & Data Visualization',
        durationHours: 20,
        topics: [
          'NumPy arrays, broadcasting, vectorization, mathematical operations',
          'Pandas DataFrames, series, reading CSV/Excel/SQL sources',
          'Data cleaning: Handling missing values, duplicates, outliers, transformations',
          'Exploratory Data Analysis (EDA) with Matplotlib and Seaborn'
        ],
        hasLiveProject: true,
        projectTitle: 'Exploratory Data Analysis on Global Tech Salary Trends'
      },
      {
        id: 'mod-py-3',
        moduleNumber: 3,
        title: 'Applied Machine Learning with Scikit-Learn',
        durationHours: 25,
        topics: [
          'Supervised Learning: Linear Regression, Logistic Regression, Decision Trees, Random Forests',
          'Unsupervised Learning: K-Means Clustering, PCA Dimensionality Reduction',
          'Model Evaluation: Cross-Validation, Precision, Recall, F1-Score, ROC-AUC',
          'Hyperparameter Tuning with GridSearchCV and Pipeline creation'
        ],
        hasLiveProject: true,
        projectTitle: 'E-Commerce Churn Prediction & Model Deployment'
      },
      {
        id: 'mod-py-4',
        moduleNumber: 4,
        title: 'Generative AI, LLMs, Prompt Engineering & LangChain',
        durationHours: 25,
        topics: [
          'Foundations of Generative AI, Transformer Architecture & Tokenization',
          'Prompt Engineering: Few-shot, Chain-of-Thought, System Instructions',
          'Working with Google Gemini API & OpenAI API in Python',
          'LangChain Framework: Chains, Memory, PromptTemplates, Output Parsers',
          'Embeddings, Vector Databases (ChromaDB), Semantic Search & RAG Architecture'
        ],
        hasLiveProject: true,
        projectTitle: 'Enterprise PDF Knowledgebase RAG Chatbot'
      },
      {
        id: 'mod-py-5',
        moduleNumber: 5,
        title: 'Building AI Microservices with FastAPI & Streamlit',
        durationHours: 15,
        topics: [
          'FastAPI endpoints for AI models, Pydantic schemas, Async request handling',
          'Streamlit interactive dashboard UI for AI models',
          'Deploying AI apps to Cloud (Hugging Face Spaces / Render / AWS EC2)'
        ],
        hasLiveProject: true,
        projectTitle: 'Live Production AI Assistant Web App'
      }
    ],
    lmsRecordings: [
      {
        id: 'rec-py-101',
        moduleNumber: 1,
        title: 'Class 01: Python Ecosystem, Data Types & List Comprehensions',
        durationMinutes: 75,
        videoThumb: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80',
        isFreePreview: true,
        summary: 'Deep dive into Python memory management, mutable vs immutable types, list/dict comprehensions, and setting up clean virtual environments.',
        codeSnippet: `# Python List & Dict Comprehension Demo\nnumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]\neven_squares = {n: n**2 for n in numbers if n % 2 == 0}\nprint("Processed Dictionary:", even_squares)`,
        language: 'python',
        notesTitle: 'Python-Class01-Comprehensions.pdf',
        quiz: {
          question: 'Which of the following data structures in Python is immutable?',
          options: ['List', 'Dictionary', 'Tuple', 'Set'],
          correctIndex: 2,
          explanation: 'Tuples are immutable in Python; once created, their elements cannot be modified, added, or removed.'
        }
      },
      {
        id: 'rec-py-401',
        moduleNumber: 4,
        title: 'Class 02: Building a RAG Pipeline with LangChain & Vector Stores',
        durationMinutes: 88,
        videoThumb: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80',
        isFreePreview: true,
        summary: 'Live coding a Retrieval Augmented Generation (RAG) system: chunking documents, generating vector embeddings, and doing semantic retrieval with Gemini.',
        codeSnippet: `from langchain_community.vectorstores import Chroma\nfrom langchain_google_genai import GoogleGenerativeAIEmbeddings\n\n# Create embeddings and vector store\nembeddings = GoogleGenerativeAIEmbeddings(model="models/embedding-001")\nvector_db = Chroma.from_documents(chunks, embeddings)\nresults = vector_db.similarity_search("How does Medha XL LMS work?", k=3)`,
        language: 'python',
        notesTitle: 'LangChain-RAG-Architecture.pdf'
      }
    ]
  },
  {
    id: 'python-data-analyst',
    slug: 'python-data-analyst',
    title: 'Python for Data Analytics & Business Intelligence',
    tagline: 'Transform raw business data into actionable visual insights with Python, SQL, Advanced Pandas, and Tableau/Power BI.',
    category: 'data',
    level: 'Beginner to Advanced',
    durationWeeks: '12 Weeks',
    totalHours: '80+ Hours',
    mode: 'Live Online + LMS',
    rating: 4.8,
    reviewsCount: 310,
    studentsEnrolled: 1950,
    badge: 'High Career Growth',
    iconName: 'BarChart2',
    accentColor: '#8B5CF6',
    shortDescription: 'Master data extraction, advanced SQL queries, exploratory data analysis with Python Pandas, statistical modeling, and interactive Power BI executive dashboards.',
    fullOverview: 'Data Analysts are the backbone of modern business decisions. This course bridges the gap between raw data manipulation in Python/SQL and strategic business intelligence dashboards in Power BI. You will work with real retail, healthcare, and financial datasets.',
    highlights: [
      'Comprehensive Python for Data Wrangling (Pandas, NumPy, Seaborn)',
      'Advanced SQL for Analysts: Window Functions, CTEs, Joins & Query Optimization',
      'Applied Business Statistics, Hypothesis Testing, and A/B Testing',
      'Power BI Masterclass: DAX formulas, Data Modeling, and KPI Storytelling',
      'Resume reviews & mock business case study presentations'
    ],
    skillsTaught: [
      'Python Data Analytics (Pandas, NumPy)',
      'Advanced SQL & Relational Databases',
      'Exploratory Data Analysis (EDA)',
      'Statistical Analysis & A/B Testing',
      'Data Visualization (Seaborn, Plotly)',
      'Power BI & DAX Formulas',
      'Business Storytelling & Reporting'
    ],
    toolsCovered: ['Jupyter Notebook', 'MySQL', 'PostgreSQL', 'Power BI Desktop', 'Excel', 'GitHub', 'Tableau'],
    prerequisites: 'Basic numerical skills. Suitable for both IT and non-IT backgrounds.',
    targetAudience: [
      'Commerce, Finance, Science, and Engineering graduates seeking Data Analyst roles',
      'Business Analysts and Excel users wanting to upgrade to Python and Power BI',
      'Marketers, Operations managers, and Product teams wanting data-driven decision skills'
    ],
    projectsCount: 3,
    realProjects: [
      {
        title: 'Global Retail Sales & Customer Cohort Analytics',
        description: 'Comprehensive analysis of 500k+ transactions calculating Customer Acquisition Cost (CAC), Retention Rates, and Monthly Recurring Revenue (MRR).',
        techStack: ['Python Pandas', 'SQL Window Functions', 'Power BI']
      },
      {
        title: 'FinTech Loan Default Risk & Credit Scoring Dashboard',
        description: 'Data cleansing, demographic segmentation, and risk tiering dashboard identifying high-risk borrowers for bank managers.',
        techStack: ['Python', 'Seaborn', 'PostgreSQL', 'Power BI DAX']
      },
      {
        title: 'Healthcare Operations & Emergency Room Wait Time Optimization',
        description: 'Analyzing patient influx, department bottlenecks, doctor utilization, and visual storytelling dashboard.',
        techStack: ['Python', 'SQL', 'Plotly', 'Power BI']
      }
    ],
    batchDetails: {
      nextBatchDate: 'Next Wednesday (Morning Live)',
      timeSlot: '7:30 AM - 9:00 AM IST (Mon-Fri)',
      days: 'Monday to Friday + Weekend Case Studies',
      instructor: 'Anjali Deshmukh (Lead Data Analyst, 9+ Yrs Exp)',
      instructorExp: '9+ Years in Retail & FinTech Analytics',
      seatsLeft: 7,
      feeOriginal: 30000,
      feeDiscounted: 19999
    },
    modules: [
      {
        id: 'mod-pda-1',
        moduleNumber: 1,
        title: 'Python Foundations for Data Wrangling',
        durationHours: 20,
        topics: ['Python Data structures', 'NumPy vector arrays & broadcasting', 'Pandas Series and DataFrame manipulations', 'Data filtering, aggregation, merging, and reshaping', 'Handling messy dates, text, and missing data'],
        hasLiveProject: true,
        projectTitle: 'Raw Telecom Data Cleaning & Metric Extraction'
      },
      {
        id: 'mod-pda-2',
        moduleNumber: 2,
        title: 'Advanced SQL for Analytics & Data Warehousing',
        durationHours: 20,
        topics: ['Complex Multi-table Joins & Subqueries', 'Window Functions: ROW_NUMBER, RANK, DENSE_RANK, NTILE, LAG/LEAD', 'Common Table Expressions (CTEs) & Recursive queries', 'Pivot tables and Group By aggregations in PostgreSQL/MySQL'],
        hasLiveProject: true,
        projectTitle: 'E-Commerce Database Metric Extraction with SQL'
      },
      {
        id: 'mod-pda-3',
        moduleNumber: 3,
        title: 'Statistical Thinking, Hypothesis Testing & Visualization',
        durationHours: 20,
        topics: ['Descriptive vs Inferential Statistics', 'Normal distributions, Central Limit Theorem, Z-Scores', 'Hypothesis testing, T-tests, ANOVA, Chi-Square, P-Values', 'Data Visualization with Matplotlib, Seaborn, and Plotly interactive charts'],
        hasLiveProject: true,
        projectTitle: 'A/B Testing Conversion Rate Statistical Analysis'
      },
      {
        id: 'mod-pda-4',
        moduleNumber: 4,
        title: 'Power BI Business Intelligence & Executive Dashboarding',
        durationHours: 20,
        topics: ['Power Query ETL: Transforming data', 'Star Schema & Snowflake Data Modeling', 'DAX Measures: CALCULATE, FILTER, ALL, Time Intelligence functions', 'Interactive Visuals, Drill-Downs, Bookmarks, and Executive KPI Dashboards'],
        hasLiveProject: true,
        projectTitle: 'Executive C-Suite KPI Power BI Dashboard'
      }
    ],
    lmsRecordings: [
      {
        id: 'rec-pda-101',
        moduleNumber: 1,
        title: 'Class 01: Pandas DataFrame Mastery - Filtering, GroupBy & Aggregations',
        durationMinutes: 80,
        videoThumb: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80',
        isFreePreview: true,
        summary: 'Hands-on practice loading large CSV datasets, handling null values, computing summary stats, and mastering .groupby() with custom lambda aggregations.',
        codeSnippet: `import pandas as pd\n\ndf = pd.read_csv('sales_data.csv')\nsummary = df.groupby(['Region', 'Category']).agg({\n    'Revenue': ['sum', 'mean'],\n    'UnitsSold': 'sum'\n}).reset_index()\nprint(summary.head())`,
        language: 'python',
        notesTitle: 'Pandas-Data-Wrangling-Cheatsheet.pdf'
      }
    ]
  },
  {
    id: 'manual-testing',
    slug: 'manual-software-testing',
    title: 'Manual Software Testing, QA Methodologies & JIRA',
    tagline: 'Master Software Quality Assurance, Test Case Design, Agile/Scrum, JIRA Defect Lifecycle, and API Testing with Postman.',
    category: 'testing',
    level: 'Beginner',
    durationWeeks: '6 Weeks',
    totalHours: '45+ Hours',
    mode: 'Live Online + LMS',
    rating: 4.8,
    reviewsCount: 260,
    studentsEnrolled: 1650,
    badge: 'Fastest Career Entry',
    iconName: 'CheckCircle2',
    accentColor: '#EC4899',
    shortDescription: 'The perfect gateway into the IT industry. Learn SDLC/STLC phases, Black Box test design techniques, writing detailed test scenarios, bug reporting in JIRA, and REST API testing.',
    fullOverview: 'Quality Assurance is the guardian of software reliability. In this hands-on course, you will test real-world banking and e-commerce web/mobile applications, author enterprise test plans, execute functional and regression tests, and log verified bugs in Atlassian JIRA.',
    highlights: [
      'Comprehensive SDLC, STLC, and Agile Scrum framework immersion',
      'Test case design techniques: Boundary Value Analysis (BVA), Equivalence Partitioning (EP), State Transition',
      'Hands-on JIRA defect logging, sprint planning, and test management (Zephyr/Xray)',
      'API Testing fundamentals using Postman & JSON validation',
      'Interview preparation with 200+ real MNC QA interview questions'
    ],
    skillsTaught: [
      'SDLC & STLC Models (Waterfall, Agile, V-Model)',
      'Test Scenario & Test Case Authoring',
      'Black Box Testing Techniques (BVA, ECP, Decision Table)',
      'Defect Lifecycle & JIRA Bug Tracking',
      'API Testing with Postman',
      'Database Testing with SQL',
      'Non-Functional Testing Basics (Usability, Security, Performance)'
    ],
    toolsCovered: ['Atlassian JIRA', 'Postman', 'Zephyr', 'MySQL', 'Confluence', 'Bugzilla', 'Chrome DevTools'],
    prerequisites: 'No coding knowledge required. Basic computer literacy is sufficient.',
    targetAudience: [
      'Fresh graduates from any stream (B.A, B.Com, B.Sc, B.Tech) entering IT',
      'Non-IT working professionals looking for a tech role without complex coding',
      'Career gap professionals looking for a reliable relaunch'
    ],
    projectsCount: 2,
    realProjects: [
      {
        title: 'Banking & Net Banking Portal Comprehensive QA Audit',
        description: 'End-to-end testing of fund transfers, loan applications, KYC document upload, boundary validations, and security test scenarios.',
        techStack: ['JIRA', 'Postman', 'Test Plan Template', 'SQL']
      },
      {
        title: 'E-Commerce Marketplace Web & Mobile App QA Suite',
        description: 'Testing product search filters, cart concurrency, discount coupons, payment gateway edge cases, and logging 40+ real defects in JIRA.',
        techStack: ['JIRA Zephyr', 'Chrome DevTools', 'Postman API']
      }
    ],
    batchDetails: {
      nextBatchDate: 'Starting Next Monday (Morning Batch)',
      timeSlot: '8:00 AM - 9:30 AM IST (Mon-Fri)',
      days: 'Monday to Friday Live Classes',
      instructor: 'M. Sandeep Kumar (11+ Yrs Exp, QA Manager @ Top MNC)',
      instructorExp: '11+ Years in Enterprise Software QA',
      seatsLeft: 9,
      feeOriginal: 16000,
      feeDiscounted: 9999
    },
    modules: [
      {
        id: 'mod-mt-1',
        moduleNumber: 1,
        title: 'Software Testing Fundamentals & SDLC/STLC',
        durationHours: 12,
        topics: ['What is Software Testing & QA vs QC', 'Software Development Life Cycle (SDLC) models', 'Software Testing Life Cycle (STLC) phases', 'Verification vs Validation, Quality Audit standards'],
        hasLiveProject: false
      },
      {
        id: 'mod-mt-2',
        moduleNumber: 2,
        title: 'Test Design Techniques & Test Case Authoring',
        durationHours: 15,
        topics: ['Requirement Traceability Matrix (RTM)', 'Boundary Value Analysis (BVA) & Equivalence Class Partitioning (ECP)', 'Decision Table & State Transition testing', 'Writing effective Test Scenarios, Test Cases, and Test Data preparation'],
        hasLiveProject: true,
        projectTitle: 'Test Case Authoring for FinTech Application'
      },
      {
        id: 'mod-mt-3',
        moduleNumber: 3,
        title: 'Defect Lifecycle & Atlassian JIRA Management',
        durationHours: 10,
        topics: ['Defect Life Cycle states and severity vs priority matrix', 'Hands-on JIRA: Creating Epics, User Stories, Tasks, and Bugs', 'Sprint ceremonies (Sprint Planning, Daily Standup, Retrospective)', 'Test management plugins (Zephyr Scale / Xray)'],
        hasLiveProject: true,
        projectTitle: 'Live Defect Tracking & Sprint Execution in JIRA'
      },
      {
        id: 'mod-mt-4',
        moduleNumber: 4,
        title: 'API Testing with Postman & Database SQL Verification',
        durationHours: 8,
        topics: ['HTTP Methods: GET, POST, PUT, DELETE, PATCH', 'Status codes (200, 201, 400, 401, 403, 404, 500)', 'Postman collections, environment variables, test scripts', 'SQL queries for backend data verification'],
        hasLiveProject: true,
        projectTitle: 'REST API Test Suite for Payment Microservices'
      }
    ],
    lmsRecordings: [
      {
        id: 'rec-mt-101',
        moduleNumber: 1,
        title: 'Class 01: QA Fundamentals, STLC Phases & Black Box Techniques',
        durationMinutes: 65,
        videoThumb: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80',
        isFreePreview: true,
        summary: 'Understanding STLC stages, difference between functional and non-functional testing, and applying Boundary Value Analysis on input forms.',
        codeSnippet: `// Sample Test Case Structure:\n// TC_ID: TC_LOGIN_001\n// Precondition: User is on Medha XL Login Page\n// Steps: Enter invalid email, Enter valid password, Click Login\n// Expected: Error message "Invalid email format" displayed in red`,
        language: 'markdown',
        notesTitle: 'ManualTesting-STLC-MasterGuide.pdf'
      }
    ]
  },
  {
    id: 'selenium-automation',
    slug: 'automation-testing-with-selenium',
    title: 'Automation Testing with Selenium WebDriver & Java',
    tagline: 'Master Automation Frameworks (TestNG, Cucumber BDD, Page Object Model), CI/CD Jenkins, and API Automation.',
    category: 'testing',
    level: 'Beginner to Advanced',
    durationWeeks: '12 Weeks',
    totalHours: '80+ Hours',
    mode: 'Live Online + LMS',
    rating: 4.9,
    reviewsCount: 375,
    studentsEnrolled: 2340,
    badge: 'Industry Standard QA',
    iconName: 'Terminal',
    accentColor: '#F59E0B',
    shortDescription: 'Comprehensive test automation masterclass covering Java for QA, Selenium 4, XPath/CSS locators, TestNG, Data-Driven & Hybrid Frameworks, Cucumber BDD, and Jenkins CI/CD.',
    fullOverview: 'Selenium WebDriver is the most widely adopted automation framework across global enterprises. This course teaches you how to architect robust, scalable test automation suites from scratch, integrate with Git, run parallel tests on Selenium Grid, and automate daily test runs in Jenkins CI/CD.',
    highlights: [
      'Java for Automation Testers: OOPs, Collections, Exception Handling, File I/O',
      'Selenium WebDriver 4 deep dive: Actions class, Robot, WebTables, Alerts, Frames, Dynamic Waits',
      'Page Object Model (POM) & Hybrid Framework Architecture from scratch',
      'Behavior-Driven Development (BDD) with Cucumber & Gherkin syntax',
      'Continuous Integration with Git, Maven, and Jenkins Pipeline execution'
    ],
    skillsTaught: [
      'Java for Test Automation',
      'Selenium 4 WebDriver APIs',
      'XPath & CSS Selector strategies',
      'TestNG Annotations, Assertions & XML Suites',
      'Page Object Model (POM) Design',
      'Data-Driven Testing with Apache POI (Excel)',
      'Cucumber BDD Framework',
      'Jenkins CI/CD & ExtentReports'
    ],
    toolsCovered: ['Selenium WebDriver 4', 'Eclipse/IntelliJ', 'TestNG', 'Cucumber BDD', 'Apache POI', 'Maven', 'Git & GitHub', 'Jenkins', 'ExtentReports'],
    prerequisites: 'Basic knowledge of Manual Testing concepts is recommended. Java is taught from fundamentals.',
    targetAudience: [
      'Manual Testers aiming to transition into high-paying Automation QA roles',
      'Freshers aspiring for Software Development Engineer in Test (SDET) jobs',
      'QA Engineers wanting to build enterprise test automation frameworks'
    ],
    projectsCount: 3,
    realProjects: [
      {
        title: 'Hybrid Data-Driven Automation Framework for Banking Web App',
        description: 'End-to-end framework featuring Page Object Model, Apache POI Excel test data reader, screenshot capture on failure, and Extent HTML reports.',
        techStack: ['Java', 'Selenium 4', 'TestNG', 'Apache POI', 'ExtentReports']
      },
      {
        title: 'E-Commerce BDD Automation Suite with Cucumber & Jenkins',
        description: 'Automating customer checkout, search filters, and cart operations using Gherkin feature files, step definitions, and automated nightly Jenkins execution.',
        techStack: ['Cucumber BDD', 'Selenium', 'Maven', 'Jenkins CI/CD']
      },
      {
        title: 'REST Assured API Automation Framework',
        description: 'Automated REST API testing suite validating JSON schemas, status codes, response times, and token authentication chaining.',
        techStack: ['REST Assured', 'Java', 'TestNG', 'Jackson JSON']
      }
    ],
    batchDetails: {
      nextBatchDate: 'Next Monday (Evening Live)',
      timeSlot: '7:30 PM - 9:00 PM IST (Mon-Fri)',
      days: 'Monday to Friday Live Classes',
      instructor: 'R. Koteswara Rao (13+ Yrs Exp, Lead SDET Architect)',
      instructorExp: '13+ Years in Test Automation & SDET Training',
      seatsLeft: 4,
      feeOriginal: 28000,
      feeDiscounted: 18999
    },
    modules: [
      {
        id: 'mod-sel-1',
        moduleNumber: 1,
        title: 'Core Java Foundations for Automation Engineers',
        durationHours: 20,
        topics: ['Java Syntax, OOPs (Inheritance, Polymorphism, Abstraction, Encapsulation)', 'String handling, Arrays, and Collections (ArrayList, HashSet, HashMap)', 'File Handling, Exception Handling with try-catch', 'Maven build tool configuration & pom.xml dependencies'],
        hasLiveProject: false
      },
      {
        id: 'mod-sel-2',
        moduleNumber: 2,
        title: 'Selenium WebDriver 4 Core & Locator Strategies',
        durationHours: 20,
        topics: ['Browser drivers & WebDriver architecture', 'Finding elements using ID, Name, LinkText, CSS Selectors, and Advanced Dynamic XPath', 'Handling Dropdowns (Select class), Checkboxes, Radio buttons', 'Alerts, Windows, Frames, and WebTables handling', 'Synchronization: Implicit Wait, Explicit Wait, and Fluent Wait'],
        hasLiveProject: true,
        projectTitle: 'Automated Flight & Hotel Booking Engine'
      },
      {
        id: 'mod-sel-3',
        moduleNumber: 3,
        title: 'TestNG Testing Framework & Reporting',
        durationHours: 15,
        topics: ['TestNG Annotations (@Test, @BeforeMethod, @AfterMethod, @BeforeClass, etc.)', 'TestNG XML suite configuration, parallel execution, grouping, parameterization', 'DataProviders for data-driven test runs', 'Soft Assertions vs Hard Assertions & ExtentReports generation'],
        hasLiveProject: true,
        projectTitle: 'TestNG Suite with Custom HTML Reports'
      },
      {
        id: 'mod-sel-4',
        moduleNumber: 4,
        title: 'Enterprise Frameworks: Page Object Model (POM) & Cucumber BDD',
        durationHours: 25,
        topics: ['Designing Page Classes and PageFactory with @FindBy', 'Data-driven testing using Apache POI Excel integration', 'Behavior Driven Development (BDD) with Cucumber: Feature files, Step Definitions, Test Runner', 'Git version control and automated Jenkins CI/CD pipeline triggering'],
        hasLiveProject: true,
        projectTitle: 'Enterprise POM & Cucumber BDD Hybrid Automation Framework'
      }
    ],
    lmsRecordings: [
      {
        id: 'rec-sel-101',
        moduleNumber: 2,
        title: 'Class 01: Selenium 4 WebDriver Setup, XPath Mastery & Dynamic Waits',
        durationMinutes: 85,
        videoThumb: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80',
        isFreePreview: true,
        summary: 'Step-by-step setup of Selenium 4, writing robust dynamic XPath expressions using contains(), starts-with(), following-sibling, and mastering WebDriverWait ExpectedConditions.',
        codeSnippet: `WebDriver driver = new ChromeDriver();\ndriver.get("https://medhaxl.com/login");\n\nWebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));\nWebElement submitBtn = wait.until(ExpectedConditions.elementToBeClickable(By.xpath("//button[contains(text(),'Sign In')]")));\nsubmitBtn.click();`,
        language: 'java',
        notesTitle: 'Selenium4-XPath-CheatSheet.pdf'
      }
    ]
  },
  {
    id: 'playwright-automation',
    slug: 'automation-with-playwright',
    title: 'Modern Automation Testing with Playwright & TypeScript',
    tagline: 'Master the fastest-growing modern automation tool: Auto-Waiting, Network Interception, Visual Regression, Multi-Browser, and CI/CD.',
    category: 'testing',
    level: 'Beginner to Advanced',
    durationWeeks: '8 Weeks',
    totalHours: '50+ Hours',
    mode: 'Live Online + LMS',
    rating: 4.9,
    reviewsCount: 220,
    studentsEnrolled: 1420,
    badge: 'Next-Gen Test Automation',
    iconName: 'Zap',
    accentColor: '#06B6D4',
    shortDescription: 'Learn Microsoft Playwright from scratch with TypeScript/JavaScript. Master auto-waiting, parallel test execution, API testing, mobile emulation, mock networks, and GitHub Actions.',
    fullOverview: 'Microsoft Playwright is rapidly overtaking legacy automation tools due to its incredible speed, reliability, built-in auto-waiting, multi-tab handling, and native network mocking. This course trains you on modern SDET best practices with Playwright Test Runner.',
    highlights: [
      'Modern TypeScript / JavaScript essentials for QA automation',
      'Playwright Test Runner: Fixtures, Page Object Model, Locators, and Trace Viewer',
      'Native API Testing & Mocking network responses',
      'Visual Regression testing, Emulating Mobile devices & Geolocation',
      'Ultra-fast Parallel execution and GitHub Actions CI/CD integration'
    ],
    skillsTaught: [
      'TypeScript / JavaScript for QA',
      'Playwright Architecture & Locators',
      'Auto-waiting & Resilient assertions',
      'Network Mocking & API Testing',
      'Page Object Model (POM) in Playwright',
      'Playwright Trace Viewer & Video Recording',
      'GitHub Actions CI/CD workflows'
    ],
    toolsCovered: ['Playwright Test', 'VS Code', 'TypeScript', 'Node.js', 'GitHub Actions', 'Allure Reports', 'Docker'],
    prerequisites: 'Basic understanding of testing concepts. TypeScript is taught from scratch.',
    targetAudience: [
      'Automation testers wanting to switch from Selenium/Cypress to Playwright',
      'Developers and QA engineers building modern end-to-end (E2E) test pipelines'
    ],
    projectsCount: 2,
    realProjects: [
      {
        title: 'Full E2E Playwright Automation Suite for SaaS Platform',
        description: 'Comprehensive test suite testing authentication, complex dashboard tables, file uploads, and downloading PDF invoices with Trace Viewer debugging.',
        techStack: ['Playwright', 'TypeScript', 'GitHub Actions', 'Allure']
      },
      {
        title: 'Hybrid API + UI Microservices Test Suite with Network Mocking',
        description: 'Fast automated suite that mocks third-party payment APIs, tests edge-case error banners, and executes in parallel across Chromium, Firefox, and WebKit.',
        techStack: ['Playwright API', 'TypeScript', 'Docker']
      }
    ],
    batchDetails: {
      nextBatchDate: 'Next Saturday (Weekend Live Bootcamp)',
      timeSlot: '10:00 AM - 1:00 PM IST (Sat & Sun)',
      days: 'Weekend Regular + Mid-week Project Review',
      instructor: 'K. Siddhartha (Senior SDET Lead @ Global Product Unicorn)',
      instructorExp: '8+ Years in Modern Web Automation & Playwright',
      seatsLeft: 6,
      feeOriginal: 24000,
      feeDiscounted: 16999
    },
    modules: [
      {
        id: 'mod-pw-1',
        moduleNumber: 1,
        title: 'TypeScript Foundations & Playwright Architecture',
        durationHours: 12,
        topics: ['Node.js setup, npm, package.json', 'TypeScript types, interfaces, async/await, arrow functions', 'Playwright architecture vs Selenium/Cypress', 'Setting up Playwright in VS Code with playwright.config.ts'],
        hasLiveProject: false
      },
      {
        id: 'mod-pw-2',
        moduleNumber: 2,
        title: 'Playwright Locators, Auto-Waiting & Assertions',
        durationHours: 15,
        topics: ['Modern Locators: getByRole, getByText, getByLabel, getByPlaceholder, getByTestId', 'Auto-waiting mechanics & web-first assertions (expect(locator).toBeVisible())', 'Handling multiple tabs, popups, iframes, and file uploads', 'Playwright CodeGen (Record and Playback) and UI Mode'],
        hasLiveProject: true,
        projectTitle: 'Automated CRM Portal Regression Suite'
      },
      {
        id: 'mod-pw-3',
        moduleNumber: 3,
        title: 'Page Object Model (POM) & Custom Fixtures',
        durationHours: 12,
        topics: ['Structuring POM with TypeScript classes', 'Playwright Fixtures for test setup, teardown, and auth state reuse', 'Parameterization and Data-Driven tests using JSON/CSV'],
        hasLiveProject: true,
        projectTitle: 'Modular POM Framework with Storage State'
      },
      {
        id: 'mod-pw-4',
        moduleNumber: 4,
        title: 'API Testing, Network Interception & CI/CD Pipelines',
        durationHours: 11,
        topics: ['Direct API testing using request context', 'Intercepting and mocking network routes (page.route())', 'Playwright Trace Viewer, Video & Screenshot diagnostics', 'Running tests in parallel in GitHub Actions CI/CD matrix'],
        hasLiveProject: true,
        projectTitle: 'Full CI/CD Pipeline on GitHub Actions with HTML Reports'
      }
    ],
    lmsRecordings: [
      {
        id: 'rec-pw-101',
        moduleNumber: 2,
        title: 'Class 01: Playwright Locators, Web-First Assertions & Trace Viewer',
        durationMinutes: 72,
        videoThumb: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80',
        isFreePreview: true,
        summary: 'Mastering modern user-facing locators (getByRole, getByLabel), auto-waiting mechanics, and debugging failed runs with the revolutionary Playwright Trace Viewer.',
        codeSnippet: `import { test, expect } from '@playwright/test';\n\ntest('Medha XL course search', async ({ page }) => {\n  await page.goto('https://medhaxl.com');\n  await page.getByRole('button', { name: 'Explore Courses' }).click();\n  await expect(page.getByText('Java Full Stack Development')).toBeVisible();\n});`,
        language: 'typescript',
        notesTitle: 'Playwright-Locators-Guide.pdf'
      }
    ]
  },
  {
    id: 'power-bi-excel',
    slug: 'advanced-excel-and-power-bi',
    title: 'Advanced Excel & Power BI for Business Analytics',
    tagline: 'Master Advanced Formulas, Power Query ETL, DAX Data Modeling, and Executive C-Suite Dashboards.',
    category: 'data',
    level: 'Beginner to Advanced',
    durationWeeks: '8 Weeks',
    totalHours: '50+ Hours',
    mode: 'Live Online + LMS',
    rating: 4.8,
    reviewsCount: 340,
    studentsEnrolled: 2100,
    badge: 'Job Ready in 60 Days',
    iconName: 'PieChart',
    accentColor: '#10B981',
    shortDescription: 'Master modern Microsoft Excel (XLOOKUP, Dynamic Arrays, Power Query, Pivot Tables, Macros) and Power BI Desktop (DAX, Star Schema Data Modeling, Interactive KPI Dashboards).',
    fullOverview: 'Excel and Power BI are the most ubiquitous business intelligence tools in the corporate world. This practical, zero-fluff program takes you from standard spreadsheet tasks to building automated data ingestion pipelines and stunning visual analytics dashboards.',
    highlights: [
      'Advanced Excel: XLOOKUP, INDEX-MATCH, SUMIFS, Dynamic Array Formulas (FILTER, UNIQUE, SORT)',
      'Power Query in Excel & Power BI: Automated data cleaning, unpivoting, merging, and transformations',
      'Power BI Data Modeling: Star Schema, Active vs Inactive Relationships, Cardinality',
      'DAX Mastery: CALCULATE, Time Intelligence (YTD, QTD, MoM Growth), FILTER, VALUES',
      'Publishing to Power BI Service, Scheduled Refreshes, and Mobile Dashboard layouts'
    ],
    skillsTaught: [
      'Advanced Excel Formulas & Logic',
      'Pivot Tables, Slicers & Timelines',
      'Power Query ETL Automation',
      'Power BI Desktop & Service',
      'DAX Calculations & Measures',
      'Data Modeling & Star Schema',
      'Executive KPI Visuals & Storytelling'
    ],
    toolsCovered: ['Microsoft Excel 365', 'Power BI Desktop', 'Power BI Service', 'Power Query', 'DAX Studio'],
    prerequisites: 'Basic knowledge of working with computers and spreadsheets.',
    targetAudience: [
      'Finance, Operations, Sales, and HR professionals wanting to automate manual reporting',
      'Graduates aiming for Business Analyst and MIS Executive roles'
    ],
    projectsCount: 3,
    realProjects: [
      {
        title: 'Corporate Financial Performance & P&L Executive Dashboard',
        description: 'Comprehensive financial dashboard tracking Revenue, Operating Expenses, Net Margin, and Budget Variance with dynamic drill-through.',
        techStack: ['Advanced Excel', 'Power BI', 'DAX Time Intelligence']
      },
      {
        title: 'Global Supply Chain & Logistics Operations Dashboard',
        description: 'Real-time tracking of shipment lead times, warehouse utilization, supplier on-time delivery rates, and stock-out alerts.',
        techStack: ['Power Query', 'Power BI Data Modeling', 'KPI Cards']
      },
      {
        title: 'HR Workforce Analytics & Employee Attrition Tracker',
        description: 'Visualizing employee headcount, diversity metrics, department turnover rates, and performance appraisal distributions.',
        techStack: ['Excel Macros', 'Power BI Service']
      }
    ],
    batchDetails: {
      nextBatchDate: 'Next Thursday (Morning Batch)',
      timeSlot: '8:00 AM - 9:30 AM IST (Mon-Fri)',
      days: 'Monday to Friday Live Sessions',
      instructor: 'N. Rajesh (Senior Business Intelligence Consultant, 10+ Yrs Exp)',
      instructorExp: '10+ Years in BI Consulting & Corporate Training',
      seatsLeft: 8,
      feeOriginal: 22000,
      feeDiscounted: 14999
    },
    modules: [
      {
        id: 'mod-pbi-1',
        moduleNumber: 1,
        title: 'Modern Advanced Excel Masterclass',
        durationHours: 15,
        topics: ['Essential shortcuts & Data formatting', 'Advanced lookup functions: XLOOKUP, INDEX, MATCH, CHOOSE', 'Dynamic Array Formulas: FILTER, SORT, UNIQUE, SEQUENCE, XMATCH', 'Logical & Statistical formulas: IFS, SUMIFS, COUNTIFS, AVERAGEIFS', 'Pivot Tables, Pivot Charts, Slicers, and Conditional Formatting heatmaps'],
        hasLiveProject: true,
        projectTitle: 'Automated Sales Commission & Performance Calculator in Excel'
      },
      {
        id: 'mod-pda-2',
        moduleNumber: 2,
        title: 'Power Query ETL in Excel & Power BI',
        durationHours: 10,
        topics: ['Connecting to multiple data sources (Excel, CSV, Folders, Web, SQL)', 'Data cleaning: Splitting columns, Unpivoting, Removing duplicates, Replace values', 'Merging queries (Inner, Left, Anti Joins) and Appending datasets', 'Automating daily data transformation workflows'],
        hasLiveProject: true,
        projectTitle: 'Multi-Branch Sales Data Ingestion & Auto-Clean Pipeline'
      },
      {
        id: 'mod-pbi-3',
        moduleNumber: 3,
        title: 'Power BI Data Modeling & Relationship Engineering',
        durationHours: 12,
        topics: ['Star Schema vs Snowflake Schema principles', 'Fact tables vs Dimension tables', 'Managing 1-to-Many and Many-to-Many relationships', 'Creating a robust custom Date/Calendar Table'],
        hasLiveProject: false
      },
      {
        id: 'mod-pbi-4',
        moduleNumber: 4,
        title: 'DAX (Data Analysis Expressions) & Executive Dashboards',
        durationHours: 13,
        topics: ['Calculated Columns vs DAX Measures', 'CALCULATE() deep dive, FILTER(), ALL(), ALLEXCEPT()', 'Time Intelligence: TOTALYTD, SAMEPERIODLASTYEAR, DATEADD, Growth % calculations', 'Visualizing with Matrix, Decomposition Trees, Smart Narratives, Bookmarks, and Tooltips', 'Publishing to Power BI Service and sharing reports'],
        hasLiveProject: true,
        projectTitle: 'Executive C-Suite Commercial Dashboard in Power BI'
      }
    ],
    lmsRecordings: [
      {
        id: 'rec-pbi-101',
        moduleNumber: 1,
        title: 'Class 01: Modern Excel Formulas - XLOOKUP, Dynamic Arrays & Advanced Filters',
        durationMinutes: 70,
        videoThumb: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80',
        isFreePreview: true,
        summary: 'Step-by-step masterclass on replacing VLOOKUP with XLOOKUP, multi-criteria lookups, and leveraging dynamic array functions like FILTER and UNIQUE.',
        codeSnippet: `=FILTER(SalesData, (SalesData[Region]="North") * (SalesData[Amount]>5000), "No Records")\n=XLOOKUP(E2, EmployeeDB[ID], EmployeeDB[Salary], "Not Found", 0)`,
        language: 'markdown',
        notesTitle: 'Excel-Advanced-Formulas-Guide.pdf'
      }
    ]
  },
  {
    id: 'it-foundation',
    slug: 'it-foundation-bridge-course',
    title: 'IT Foundation & Software Career Transition Bridge',
    tagline: 'The ultimate zero-to-one bridge course designed for Non-IT graduates, Career Switchers, and Freshers.',
    category: 'foundations',
    level: 'Beginner',
    durationWeeks: '6 Weeks',
    totalHours: '40+ Hours',
    mode: 'Live Online + LMS',
    rating: 4.8,
    reviewsCount: 195,
    studentsEnrolled: 1250,
    badge: 'Non-IT to IT Special',
    iconName: 'BookOpen',
    accentColor: '#6366F1',
    shortDescription: 'Specially designed bridge course covering Computer Systems, Operating Systems (Windows & Linux), Networking, Algorithms & Logic building, Web fundamentals (HTML/CSS/JS), Git, and SQL.',
    fullOverview: 'Transitioning from a Non-IT background (Mechanical, Civil, B.Com, B.Sc, B.A) into the IT industry can feel daunting. Medha XL created the IT Foundation Program to demystify tech terminology, build strong logical problem-solving instincts, and prepare you to confidently excel in advanced coding or testing bootcamps.',
    highlights: [
      'Demystifying IT: How software, servers, internet, APIs, and databases work together',
      'Hands-on Linux command line fundamentals and bash navigation',
      'Algorithmic thinking, flowcharts, pseudo-code, and core logic building',
      'Web fundamentals: HTML5, CSS3, basic JavaScript interactive forms',
      'Relational databases, SQL queries, and Git version control basics',
      '1-on-1 Career Mentorship to identify your best IT track (Development, Testing, Data, or AI)'
    ],
    skillsTaught: [
      'Computer Architecture & Networking Basics',
      'Linux Command Line & File Permissions',
      'Logic Building & Pseudo-code',
      'HTML5, CSS3 & JavaScript Basics',
      'Relational Database & SQL queries',
      'Git Version Control & GitHub',
      'IT Industry Roles & Career Pathways'
    ],
    toolsCovered: ['Ubuntu Linux Terminal', 'VS Code', 'Git', 'GitHub', 'MySQL', 'Chrome DevTools', 'Draw.io'],
    prerequisites: 'Zero technical background required. All that is needed is curiosity and commitment.',
    targetAudience: [
      'Non-IT graduates (Civil, Mech, Electrical, B.Com, B.Sc, Arts) wanting to enter the IT sector',
      'Freshers who feel underconfident with core computer science concepts',
      'Professionals planning a smooth career restart in tech'
    ],
    projectsCount: 2,
    realProjects: [
      {
        title: 'Interactive Personal Portfolio & Resume Web Page',
        description: 'Building and hosting a responsive web portfolio on GitHub Pages with HTML5 semantic tags, CSS styling, and JavaScript contact form validation.',
        techStack: ['HTML5', 'CSS3', 'JavaScript', 'GitHub Pages']
      },
      {
        title: 'Linux Server Automation Script & SQL Database Setup',
        description: 'Setting up a local MySQL database, creating user schemas, executing CRUD queries, and automating database backups using a Linux bash script.',
        techStack: ['Linux Bash', 'MySQL', 'Git']
      }
    ],
    batchDetails: {
      nextBatchDate: 'Next Saturday (Weekend Special Batch)',
      timeSlot: '11:00 AM - 1:00 PM IST (Saturday & Sunday)',
      days: 'Weekend Classes + Weekday Practice Exercises',
      instructor: 'S. K. Verma (Senior Academic Mentor & Tech Evangelist)',
      instructorExp: '15+ Years in IT Education & Corporate Onboarding',
      seatsLeft: 10,
      feeOriginal: 14000,
      feeDiscounted: 7999
    },
    modules: [
      {
        id: 'mod-itf-1',
        moduleNumber: 1,
        title: 'How Computers & The Internet Work',
        durationHours: 8,
        topics: ['Hardware components: CPU, RAM, SSD, Bus architecture', 'How the Internet works: IP Addresses, DNS, TCP/IP, HTTP/HTTPS, Client-Server model', 'Cloud computing vs On-premise servers: What is AWS, Azure, GCP?'],
        hasLiveProject: false
      },
      {
        id: 'mod-itf-2',
        moduleNumber: 2,
        title: 'Linux OS & Command Line Essentials',
        durationHours: 10,
        topics: ['Why the IT industry runs on Linux', 'File system hierarchy (root, home, etc, var, bin)', 'Essential commands: ls, cd, mkdir, rm, cp, mv, grep, find, chmod, chown', 'Editing files with Nano / Vim and writing simple bash scripts'],
        hasLiveProject: true,
        projectTitle: 'Linux Server Navigation & Automated Scripting'
      },
      {
        id: 'mod-itf-3',
        moduleNumber: 3,
        title: 'Programming Logic, Algorithms & Flowcharts',
        durationHours: 12,
        topics: ['Computational thinking: Inputs, Processing, Outputs', 'Flowchart design using Draw.io and Pseudo-code authoring', 'Variables, Conditionals, Loops, and Functions demystified with real-life analogies', 'Solving 30+ beginner logic puzzles'],
        hasLiveProject: false
      },
      {
        id: 'mod-itf-4',
        moduleNumber: 4,
        title: 'Web Basics, Databases & Git Version Control',
        durationHours: 10,
        topics: ['HTML5 structure, semantic tags, forms and tables', 'CSS3 styling, colors, layout, and responsive flexbox', 'Introduction to SQL: Tables, SELECT, INSERT, UPDATE, DELETE', 'Git basics: init, add, commit, push to GitHub'],
        hasLiveProject: true,
        projectTitle: 'Personal Portfolio Web Page on GitHub Pages'
      }
    ],
    lmsRecordings: [
      {
        id: 'rec-itf-101',
        moduleNumber: 1,
        title: 'Class 01: Demystifying IT - How Software, Servers & Web Work Together',
        durationMinutes: 60,
        videoThumb: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=600&q=80',
        isFreePreview: true,
        summary: 'A friendly, visual guide breaking down client-server architecture, how requests travel through DNS, what frontend vs backend vs database means, and mapping out IT career tracks.',
        codeSnippet: `// The Web Request Flow:\n// User Browser -> DNS Lookup -> Web Server (Frontend) -> Application Server (Backend) -> Database (Storage)`,
        language: 'markdown',
        notesTitle: 'IT-Foundations-Demystified-Guide.pdf'
      }
    ]
  },
  {
    id: 'ai-tools-mastery',
    slug: 'ai-tools-and-generative-ai-for-professionals',
    title: 'AI Tools & Generative AI for Developers & Professionals',
    tagline: '10x your productivity by mastering ChatGPT, Claude, GitHub Copilot, Cursor IDE, Midjourney, and AI Automation Agents.',
    category: 'ai',
    level: 'All Levels',
    durationWeeks: '4 Weeks',
    totalHours: '30+ Hours',
    mode: 'Live Online + LMS',
    rating: 4.9,
    reviewsCount: 280,
    studentsEnrolled: 1780,
    badge: 'Supercharge Productivity',
    iconName: 'Sparkles',
    accentColor: '#EC4899',
    shortDescription: 'Master modern AI tools to accelerate coding, debugging, documentation, data analysis, content generation, and workflow automation in everyday IT work.',
    fullOverview: 'AI is not replacing professionals; professionals who know AI tools are replacing those who do not. This intensive 4-week workshop equips you with state-of-the-art Generative AI tools to write code 3x faster with Cursor & GitHub Copilot, automate email workflows, analyze complex CSV files in seconds, and construct custom GPT assistants.',
    highlights: [
      'Advanced Prompt Engineering: Zero-shot, Few-shot, Chain-of-Thought, System Personas',
      'AI-Assisted Coding: GitHub Copilot, Cursor AI IDE, Claude 3.5 Sonnet for full-stack code gen',
      'AI for Data Analysis & Visualization with ChatGPT Advanced Data Analysis',
      'Automating business workflows with Make.com, Zapier, and AI Webhook integrations',
      'Creating Custom GPTs, AI Agents, and Knowledge Base assistants'
    ],
    skillsTaught: [
      'Advanced Prompt Engineering',
      'AI-Powered Code Generation & Debugging',
      'Cursor IDE & GitHub Copilot',
      'ChatGPT, Claude & Gemini Workflows',
      'AI-Driven Data Analytics & Summaries',
      'Building Custom GPTs & Chatbots',
      'No-Code AI Automation'
    ],
    toolsCovered: ['ChatGPT Plus', 'Claude 3.5', 'Cursor AI', 'GitHub Copilot', 'Midjourney', 'Make.com', 'Notion AI', 'Perplexity'],
    prerequisites: 'Open to everyone: developers, testers, analysts, managers, and students.',
    targetAudience: [
      'Software developers wanting to write and debug code 3x faster',
      'Testers wanting AI to generate test cases and automation scripts',
      'Business analysts and executives wanting automated reporting and slides'
    ],
    projectsCount: 2,
    realProjects: [
      {
        title: 'Building a Full Stack App in 1 Hour with Cursor AI & Claude',
        description: 'Prompting Cursor IDE and Claude to scaffold an end-to-end React + Node.js application, generate database schemas, and fix bugs in real-time.',
        techStack: ['Cursor AI', 'Claude 3.5 Sonnet', 'React', 'Node.js']
      },
      {
        title: 'Autonomous No-Code AI Customer Support & Lead Generation Bot',
        description: 'Building an automated agent that ingests company FAQs, answers customer queries via WhatsApp/Web, and saves leads to Google Sheets.',
        techStack: ['Make.com', 'OpenAI API', 'Custom GPT', 'Airtable']
      }
    ],
    batchDetails: {
      nextBatchDate: 'Starting this Weekend (Live Workshop)',
      timeSlot: '6:00 PM - 8:30 PM IST (Saturday & Sunday)',
      days: 'Weekend Live Workshop + Community Slack Access',
      instructor: 'Arjun Mehta (AI Innovation Lead & Tech Speaker)',
      instructorExp: '10+ Years in Tech, Generative AI Specialist',
      seatsLeft: 5,
      feeOriginal: 15000,
      feeDiscounted: 8999
    },
    modules: [
      {
        id: 'mod-ait-1',
        moduleNumber: 1,
        title: 'The AI Revolution & Advanced Prompt Engineering',
        durationHours: 6,
        topics: ['LLM fundamentals, Hallucinations, Context windows, Temperature settings', 'Prompt frameworks: CRISPE, RTF, Chain-of-Thought prompting', 'System prompts and building domain-specific AI personas in ChatGPT and Claude'],
        hasLiveProject: false
      },
      {
        id: 'mod-ait-2',
        moduleNumber: 2,
        title: 'AI for Developers: GitHub Copilot & Cursor AI IDE',
        durationHours: 10,
        topics: ['Setting up GitHub Copilot in VS Code / IntelliJ', 'Mastering Cursor AI: Composer, inline edits, codebase indexing, and terminal debugging', 'Refactoring legacy code, generating unit tests (JUnit, Jest, PyTest), and creating API documentation with AI'],
        hasLiveProject: true,
        projectTitle: 'AI-Scaffolded Full Stack Web Application'
      },
      {
        id: 'mod-ait-3',
        moduleNumber: 3,
        title: 'AI for Data Analysis, Research & Visual Media',
        durationHours: 8,
        topics: ['Using ChatGPT Advanced Data Analysis to clean messy CSVs and generate instant charts', 'Research with Perplexity AI for technical documentation and market intelligence', 'Image generation for UI design with Midjourney & DALL-E 3'],
        hasLiveProject: true,
        projectTitle: 'Automated Market Research & Data Analytics Report'
      },
      {
        id: 'mod-ait-4',
        moduleNumber: 4,
        title: 'Building Custom GPTs & No-Code AI Automations',
        durationHours: 6,
        topics: ['Creating and publishing Custom GPTs with uploaded knowledge files', 'Connecting Custom GPTs to external APIs using Actions', 'Building multi-step AI workflows with Make.com and Zapier'],
        hasLiveProject: true,
        projectTitle: 'Custom GPT Support Assistant with API Integration'
      }
    ],
    lmsRecordings: [
      {
        id: 'rec-ait-101',
        moduleNumber: 2,
        title: 'Class 01: Supercharge Coding with Cursor AI & GitHub Copilot',
        durationMinutes: 68,
        videoThumb: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80',
        isFreePreview: true,
        summary: 'Learn how to leverage Cursor AI Composer, index your entire project repository, generate production-ready boilerplate, and prompt AI to write comprehensive test cases.',
        codeSnippet: `// Prompting Cursor Composer:\n// "@Codebase Create a new Spring Boot REST controller for User registration with email verification, input validation, and JUnit 5 mock tests."`,
        language: 'markdown',
        notesTitle: 'AITools-Prompt-Engineering-Handbook.pdf'
      }
    ]
  }
];
