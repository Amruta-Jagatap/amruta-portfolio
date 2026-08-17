import { SkillCategory, Project, Experience, Achievement, Education, Testimonial } from './types';

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Backend Development",
    skills: [
      { name: "PHP", level: 92, icon: "Code2", color: "from-blue-500 to-indigo-500" },
      { name: "Java", level: 88, icon: "Coffee", color: "from-red-500 to-orange-500" },
      { name: "Python", level: 85, icon: "Terminal", color: "from-blue-500 to-emerald-500" },
      { name: "Spring Boot", level: 85, icon: "Leaf", color: "from-green-500 to-emerald-500" },
      { name: "Laravel", level: 90, icon: "Cpu", color: "from-red-600 to-pink-600" },
      { name: "REST APIs", level: 95, icon: "Network", color: "from-cyan-500 to-blue-500" },
      { name: "JSP & Servlets", level: 80, icon: "Database", color: "from-sky-500 to-indigo-500" },
      { name: "Agentic AI", level: 81, icon: "Database", color: "from-sky-500 to-indigo-500" },
    ]
  },
  {
    title: "Frontend & Mobile",
    skills: [
      { name: "React", level: 90, icon: "Atom", color: "from-blue-400 to-cyan-500" },
      { name: "Flutter", level: 92, icon: "Smartphone", color: "from-cyan-400 to-blue-500" },
      { name: "JavaScript", level: 93, icon: "Flame", color: "from-yellow-400 to-amber-500" },
      { name: "HTML & CSS", level: 95, icon: "FileCode", color: "from-orange-500 to-red-500" },
      { name: "Bootstrap", level: 88, icon: "LayoutGrid", color: "from-purple-500 to-indigo-500" }
    ]
  },
  {
    title: "Databases",
    skills: [
      { name: "MySQL", level: 94, icon: "DatabaseBackup", color: "from-blue-500 to-sky-600" },
      { name: "PostgreSQL", level: 88, icon: "Database", color: "from-indigo-500 to-purple-600" },
      { name: "SQL Server", level: 85, icon: "Server", color: "from-red-500 to-rose-600" },
      { name: "HeidiSQL", level: 85, icon: "TableProperties", color: "from-yellow-500 to-orange-600" }
    ]
  },
  {
    title: "DevOps, Tools & Methodologies",
    skills: [
      { name: "Git & GitHub", level: 92, icon: "GitBranch", color: "from-gray-700 to-gray-900" },
      { name: "Docker", level: 82, icon: "Ship", color: "from-blue-400 to-blue-600" },
      { name: "Jenkins", level: 75, icon: "Wrench", color: "from-red-400 to-orange-500" },
      { name: "AWS", level: 78, icon: "Cloud", color: "from-orange-400 to-yellow-500" },
      { name: "JIRA", level: 88, icon: "Trello", color: "from-blue-500 to-blue-700" },
      { name: "SVN", level: 80, icon: "FolderGit", color: "from-teal-500 to-emerald-600" }
    ]
  }
];

export const EXPERIENCES: Experience[] = [
  {
    id: "exp1",
    role: "Software Engineer",
    company: "Real Time Application Center",
    period: "July 2025 – Present",
    location: "Kolhapur, India",
    highlights: [
      "Developed a comprehensive Core Banking System (CBS) to streamline and automate banking operations across multiple departments including Customer Management, Membership, Accounts, Loans, Deposits, Field Operations, and Administration.",
      "Managed end-to-end banking workflows such as customer onboarding, membership processing, account management, transaction handling, loan application and approval workflows, document verification, payment processing, and reporting.",
      "Developed and maintained full-stack modules using PHP on the backend and Flutter/JavaScript on the frontend.",
      "Built RESTful APIs to enable communication between microservices and integrated them into the web interface.",
      "Designed and implemented the Controller, Service, and DAO layers following MVC architecture with Laravel.",
      "Managed complex database interactions with Heidi SQL, including schema design and query optimization."
    ],
    techStack: [
      "PHP", "Laravel", "Flutter", "MySQL", "PostgreSQL", "SQL Server", "Heidi SQL",
      "React.js", "HTML5", "CSS3", "Bootstrap", "JavaScript", "JSP", "Servlets",
      "Git", "GitHub", "Tortoise SVN", "JUnit", "Cucumber", "Jenkins", "Docker",
      "Kubernetes", "AWS", "Tomcat", "Design Patterns", "Agile", "JIRA",
      "Domain Management", "Razorpay"
    ]
  },
  {
    id: "exp2",
    role: "Software Developer",
    company: "Pcube Technologies",
    period: "April 2022 – April 2023 (1 Year)",
    location: "Kolhapur, India",
    highlights: [
      "Worked on the development & maintenance of web-based enterprise applications including Agriculture Management System & Truck Transport System.",
      "Designed applications to streamline operational workflows, manage records efficiently, generate reports, & improve overall business process management.",
      "Contributed to backend development, database management, UI enhancements, & API integration to ensure smooth application performance & scalability."
    ],
    techStack: ["PHP", "MySQL", "JavaScript", "React", "HTML5", "CSS3", "Bootstrap", "REST APIs"]
  },
  {
    id: "exp3",
    role: "PHP Developer Intern",
    company: "Qweez Technologies",
    period: "2023 – 2024",
    location: "Kolhapur, India",
    highlights: [
      "Designed and developed the online & offline classes website for Qweez Technologies, including successful hosting and cloud deployment on Hostinger.",
      "Built custom enterprise web portals including an integrated ERP System and high-efficiency Hotel Billing Software using PHP and AJAX.",
      "Developed 'Mermaid Cosmetics Website'—a robust, user-friendly cosmetic catalog platform designed using Java.",
      "Configured and managed the corporate domain qweeztechnology.com, ensuring maximum server uptime and streamlined DNS settings.",
      "Integrated Razorpay payment gateway for online class fee payments, implementing secure token validation, transaction logging, and real-time payment verification."
    ],
    techStack: ["PHP", "Java", "Laravel", "MySQL", "AJAX", "Razorpay SDK", "Hostinger", "Git", "HTML5", "CSS3"]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "proj_cbs",
    title: "🏦 Core Banking System",
    subtitle: "Enterprise-grade Financial Operations & Ledger Management",
    description: "An enterprise financial ecosystem supporting customer membership lifecycle, real-time transaction processing, automated interest audits, loan amortization schedules, field operator synchronization, and comprehensive regulatory reports.",
    fullDescription: "Designed for co-operatives and microfinance centers, this system streamlines the complete lifecycle of secure operations. Features a clean, heavy-duty dashboard for administrators, real-time audit trails, automated ledger balancing, and seamless field agent operations via a companion mobile client.",
    category: "Enterprise",
    icon: "Landmark",
    isHero: true,
    techStack: ["PHP", "Laravel", "Flutter", "MySQL", "PostgreSQL", "SQL Server", "Heidi SQL", "REST APIs"],
    features: [
      "Double-entry ledger with automated balance sheets",
      "Flexible dynamic loan scheduler with customized interest rates",
      "Flutter mobile companion syncing offline queue collection logs",
      "ACID ledger audit compliance engine"
    ]
  },
  {
    id: "proj1",
    title: "📊 Shiksha-Sankalan Portal",
    subtitle: "CSV Aggregator & Encrypted Reporting Engine",
    description: "An administrative web portal combining manual inputs and CSV files into a central database, generating encrypted downloadable annual reports with OTP-secured controls.",
    fullDescription: "Shiksha-Sankalan serves as an educational data aggregator. It allows administrators to import batch CSV metrics and combine them with manual records. Implements robust cryptography for downloadable reports (DOCX, HTML, CSV, PDF), features clear analytical graphical dashboards, and is safeguarded with secure OTP-based session logins.",
    category: "Enterprise",
    icon: "FolderGit",
    techStack: ["PHP", "MySQL", "AJAX", "HTML5", "CSS3", "JavaScript", "OTP Security", "CSV Parser"],
    features: [
      "Graphical dashboard with real-time visual statistics",
      "Dynamic CSV File parser and central database loader",
      "Encrypted report generator supporting DOCX, HTML, CSV, and PDF formats",
      "Secure OTP-based user authentication and access controls",
      "Full audit trail logs for data modification operations"
    ],
    metrics: [
      "Zero Data Loss on Bulk Uploads",
      "Multi-Format report exporting",
      "OTP verification under 5 seconds"
    ]
  },
  {
    id: "proj2",
    title: "🛡️ Nyayaprabha: Women Empowerment",
    subtitle: "Injustice & Harassment Reporting Hub",
    description: "A secure, anonymous, and highly accessible reporting portal for women to log complaint tracks, receive real-time updates, and resolve injustices.",
    fullDescription: "Nyayaprabha is a digital shield designed to protect and empower women against injustice. It features high-security complaint registration, status tracking, anonymous credentials for privacy, and an interactive admin resolution system powered by an efficient PHP backend and robust MySQL schemas.",
    category: "Backend",
    icon: "ShieldCheck",
    techStack: ["PHP", "MySQL", "Bootstrap", "JavaScript", "HTML5", "CSS3"],
    features: [
      "Anonymous secure complaint logging protocols",
      "Real-time update stream for complaint resolution track",
      "Highly accessible user interface matching web standards",
      "Robust administrator role dashboard to allocate and manage reports",
      "Encrypted messaging between users and support advocates"
    ]
  },
  {
    id: "proj3",
    title: "🔮 Smart Mirror IoT System",
    subtitle: "Raspberry Pi Intelligent Home Assistant",
    description: "An elegant interactive physical mirror displaying real-time weather forecasts, current calendar meetings, news feeds, and environmental logs.",
    fullDescription: "Developed as a flagship physical IoT integration. The system runs on a Raspberry Pi using Python backend scripts to poll web API feeds. Displays a futuristic modular UI behind a semi-reflective mirror, tracking local events, motion sensors, and home logs.",
    category: "IoT",
    icon: "Tv",
    techStack: ["Python", "Raspberry Pi", "REST APIs", "LCD Screen", "Sensors", "Git"],
    features: [
      "Modular responsive display layout built with modern CSS templates",
      "Real-time dynamic feeds: Time, local Weather API, and Calendars",
      "Motion detection sensor integration to toggle screen energy modes",
      "Custom widgets for live RSS News aggregators"
    ]
  },
  {
    id: "proj4",
    title: "🃏 Card Magic Android App",
    subtitle: "Interactive Native playing cards engine",
    description: "A highly responsive mobile game built using Java for Android, reproducing the classic interactive 21-card magic trick.",
    fullDescription: "This Android app brings the mystery of the classic 21-card trick to mobile. Focuses on smooth rendering math, shuffling logic, beautiful user interactions, visual feedback indicators, and intelligent card-identification algorithms.",
    category: "Mobile",
    icon: "Smartphone",
    techStack: ["Java", "Android SDK", "XML", "Android Studio", "Git"],
    features: [
      "Native Android animations for card shuffling and selections",
      "Responsive layout optimized for high-density smartphone screens",
      "Highly efficient logic-based automatic card prediction algorithm",
      "Local state caching preventing data loss on app pause"
    ]
  },
  {
    id: "proj5",
    title: "🧸 Online Kids Learning System",
    subtitle: "Comprehensive Interactive Education Platform",
    description: "An educational hub featuring responsive learning materials, quizzes, digital assessments, secure logins, and gamified content.",
    fullDescription: "A multi-module web platform crafted to make early education engaging. Integrates secure parental/child registration workflows, dynamic assessment engines, visual learning cards, entertainment videos, and interactive educational browser games.",
    category: "Frontend",
    icon: "BookOpen",
    techStack: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "PHP", "MySQL"],
    features: [
      "Parent/Child separate profiles and login workflows",
      "Gamified quiz modules with immediate feedback scoreboards",
      "Interactive assessment cards and lesson tracks",
      "Optimized video hosting interfaces for smooth play sessions"
    ]
  },
  {
    id: "proj6",
    title: "🌐 Qweez Online Classes Website",
    subtitle: "Student Course Registry & Payment Dashboard",
    description: "A comprehensive digital online class portal designed and hosted for Qweez Technologies with integrated live class schedules and payment processors.",
    fullDescription: "A dedicated educational platform featuring course registries, class enrollment workflows, and dynamic user interfaces connected to Hostinger servers and Razorpay SDKs for fee verification.",
    category: "Frontend",
    icon: "Globe",
    techStack: ["PHP", "Laravel", "MySQL", "Razorpay SDK", "Hostinger", "HTML5", "CSS3", "JavaScript"],
    features: [
      "Seamless Razorpay API callback verification hooks",
      "Fast course enrollment catalog directories",
      "Responsive classes dashboards for both live sessions & recorded content",
      "Cloud server hosting configuration and DNS routing"
    ]
  },
  {
    id: "proj7",
    title: "🏨 Hotel Billing Software",
    subtitle: "Asynchronous Billing & Catalog Invoicing Sheets",
    description: "An operational web application designed to compute billing records, active rooms checklists, and tax invoicing asynchronously.",
    fullDescription: "Built for rapid hospitality checkout workflows using PHP and AJAX queries, letting cashiers compute tax rates, update inventories, and compile neat invoices instantly without page reloads.",
    category: "Enterprise",
    icon: "Receipt",
    techStack: ["PHP", "AJAX", "MySQL", "Bootstrap", "HTML5", "CSS3", "JavaScript"],
    features: [
      "Real-time asynchronous billing and items list updates",
      "Dynamic room and table checkout invoice calculator",
      "Print-ready invoice generation with tax calculations",
      "Database logs tracking daily sales metrics"
    ]
  },
  {
    id: "proj8",
    title: "🧜‍♀️ Mermaid Cosmetics Website",
    subtitle: "Premium Products Catalog & Java Backend",
    description: "An elegant cosmetics e-commerce platform designed using a robust Java backend database to serve products dynamically.",
    fullDescription: "Features beautiful customer catalog layouts paired with an optimized Java servlet and JSP database connector, maintaining session cart integrity and lightning-fast list searches.",
    category: "Backend",
    icon: "ShoppingBag",
    techStack: ["Java", "Servlets", "JSP", "MySQL", "Bootstrap", "HTML5", "CSS3", "JavaScript"],
    features: [
      "Aesthetic catalog grids with multi-attribute tags",
      "Robust Java backend session state memory",
      "Custom client-side responsive layouts",
      "Admin panel to stock-check new items list"
    ]
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "ach1",
    title: "AWS Cloud Essential & Cisco Router Switch Configuration",
    description: "4-Week intensive program validating network layout designs, cloud instances orchestration, and switch management concepts.",
    icon: "Cloud",
    badge: "AWS & Cisco Certified"
  },
  {
    id: "ach2",
    title: "Data Structures and Algorithms Using Java",
    description: "12-Week Course certified by NPTEL, verifying deep comprehension of complex algorithms, time complexity, and data structures.",
    icon: "Code2",
    badge: "NPTEL Certified"
  },
  {
    id: "ach3",
    title: "Deep Learning Specialization",
    description: "12-Week advanced certification program from NPTEL validating knowledge of deep neural network architectures, optimization, and weights tuning.",
    icon: "Cpu",
    badge: "NPTEL AI Certified"
  },
  {
    id: "ach4",
    title: "PHP Course - Great Learning",
    description: "Verified PHP programming logic certification validating backend MVC layouts, sessions management, and DB transactions. Certificate ID: QDTOBCCP.",
    icon: "BadgeCheck",
    badge: "Great Learning Certified"
  },
  {
    id: "ach5",
    title: "C++ Programming Certification",
    description: "Professional certification validating object-oriented programming paradigms, pointers management, and data structures in C++.",
    icon: "Coffee",
    badge: "Language Certified"
  },
  {
    id: "ach6",
    title: "Razorpay Fintech API Integration",
    description: "Verified implementation of Razorpay API inside production class fee collection engines, handling secure callbacks and verification keys.",
    icon: "CreditCard",
    badge: "Fintech Specialization"
  }
];

export const EDUCATION: Education[] = [
  {
    id: "edu1",
    degree: "B.Tech in Computer Science & Engg.",
    institution: "D.Y. Patil Technical Campus, Talasande (Shivaji University, Kolhapur)",
   // period: "Passing Year: 2025",
    grade: "7.0 CGPA (Shivaji University, Kolhapur)",
    icon: "GraduationCap"
  },
  {
    id: "edu2",
    degree: "Diploma in Computer Engineering",
    institution: "Y.D. Mane Institute of Technology, Kagal (MSBTE)",
    //period: "Passing Year: 2021",
    grade: "Percentage: 84.17% (MSBTE)",
    icon: "Award"
  },
  // {
  //   id: "edu3",
  //   degree: "HSC (Higher Secondary Certificate)",
  //   institution: "D.R. Mane College, Kagal (Maharashtra Board)",
  //   period: "Passing Year: 2019",
  //   grade: "Percentage: 56.62% (Maharashtra Board)",
  //   icon: "Award"
  // },
  {
    id: "edu4",
    degree: "SSLC (Secondary School Leaving Certificate)",
    institution: "Kognoli High School, Kognoli (Karnataka Board)",
    //period: "Passing Year: 2017",
    grade: "Percentage: 74.08% (Karnataka Board)",
    icon: "BookOpen"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  // {
  //   id: "test1",
  //   name: "Rajesh Kulkarni",
  //   role: "Director of Product Engineering",
  //   company: "Real Time Application Center",
  //   avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150",
  //   feedback: "Amruta has an outstanding ability to take heavy, complex enterprise operations—such as loan amortizations and financial audits—and translate them into clean, reliable backend code and fast mobile layouts. Her focus on performance in database systems and rest APIs made her indispensable to our Core Banking development."
  // },
  // {
  //   id: "test2",
  //   name: "Priya Sharma",
  //   role: "Lead Software Architect",
  //   company: "Pcube Technologies",
  //   avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150",
  //   feedback: "Amruta's work on our Agriculture ERP platform was spectacular. She writes clean, self-documenting code, respects database design schemas, and maintains highly-disciplined Git practices. She is a natural problem solver who approaches complex features with a clear structure."
  // },
  {
    id: "test3",
    name: "Pratik Sir",
    role: "Founder & CEO",
    company: "Qweez Technologies",
    avatar: "",
    feedback: "Amruta successfully built and secured our corporate digital checkout portal. The integration with Razorpay was flawless, and her response to tight deadlines showed incredible maturity. Her technical competence and clean UI skills are exceptional."
  }
];
