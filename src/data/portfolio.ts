// Single source of truth. Everything here is taken from Surya's resume.
// Fill every "" placeholder with the real URL and the buttons become live.

export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  title: "Surya R | Full Stack Developer",
  description:
    "Full Stack Developer building responsive React and Next.js interfaces, FastAPI and Node.js REST APIs, and AI-powered document workflows. B.Tech ECE, SASTRA Deemed University.",
};

export const profile = {
  name: "Surya R",
  initials: "SR",
  title: "Full Stack Developer | AI Engineer | Generative AI Developer",
  heroTitle: "Full Stack Developer | AI Engineer | Generative AI Developer",
  footerTagline: "Building intelligent applications, scalable software solutions, and AI-powered experiences.",
  footerSummary:
    "Passionate about engineering end-to-end digital products, developing intelligent AI agents, implementing RAG-powered applications, and automating real-world business workflows through modern software engineering.",
  location: "Chennai, Tamil Nadu, India",
  email: "surya2432004@gmail.com",
  phone: "8015802742",
  phoneHref: "+918015802742",
  resumePath: "/resume/Surya_R_Resume.pdf",
  intro:
    "I build responsive web applications with React.js and Next.js, and design REST APIs with FastAPI and Node.js. At Interasoul I shipped production features, from JWT-based role access control to an AI-powered document approval workflow, and I am now focused on scalable, well-tested full-stack products.",
  heroIntro:
    "I'm a Full Stack Developer and AI Engineer passionate about building intelligent, scalable, and user-centric applications. I specialize in developing modern web applications using React.js, Next.js, Python, FastAPI, and PostgreSQL, while leveraging Generative AI, Large Language Models (LLMs), Retrieval-Augmented Generation (RAG), and AI Agents to build intelligent solutions. With hands-on industry experience, I have engineered AI-powered document automation workflows, developed tool-calling AI agents, and integrated scalable REST APIs. I enjoy combining full-stack engineering with AI innovation to transform complex problems into practical, production-ready solutions.",
  aboutHeading: "Engineering Intelligent Solutions Through Code & AI",
  aboutSubtitle: "Where Full Stack Engineering Meets Artificial Intelligence.",
  about: [
    "I'm a Full Stack Developer and AI Engineer passionate about engineering intelligent digital experiences and scalable software solutions. My expertise spans modern frontend development, backend engineering, database architecture, and Generative AI, enabling me to build applications that combine seamless user experiences with intelligent automation.",
    "With hands-on industry experience at Interasoul, I have contributed to production-oriented applications using Next.js, React.js, FastAPI, and PostgreSQL. I improved application workflow efficiency by 30%, engineered 15+ RESTful API endpoints, and implemented secure JWT-based authentication with role-based access control. I also developed an AI-powered document processing workflow that reduced manual handling efforts by 40%.",
    "Beyond conventional full-stack development, I work with Generative AI technologies, including Large Language Models (LLMs), Retrieval-Augmented Generation (RAG), LangChain, LangGraph, embeddings, and vector databases. My projects include an AI-powered document assistant capable of answering questions from uploaded documents and a tool-calling AI agent that interprets queries, selects appropriate tools, and executes tasks intelligently.",
    "As an Electronics and Communication Engineering graduate, I bring a strong foundation in programming, Object-Oriented Design, Data Structures and Algorithms, and Database Management Systems. I continuously explore emerging technologies and enjoy transforming complex technical challenges into scalable, reliable, and intelligent applications.",
  ],
  highlights: [
    { label: "Efficiency gain", value: "30%" },
    { label: "Manual handling reduced", value: "40%" },
    { label: "REST endpoints built", value: "15+" },
    { label: "Authorization test coverage", value: "95%" },
  ],
  interests: [
    "Building full-stack products end to end",
    "Applied Generative AI and RAG systems",
    "Algorithms and problem solving",
    "Clean, scalable API and database design",
  ],
};
export const socials = {
  github: "https://github.com/Surya24-r",
  linkedin: "https://www.linkedin.com/in/surya-r-a96805340/",
};
export type SkillCategory = { title: string; items: string[] };

export const skills: SkillCategory[] = [
  { title: "Languages", items: ["Java", "Python", "JavaScript", "SQL"] },
  {
    title: "Frontend",
    items: ["HTML5", "CSS3", "React.js", "Next.js", "Tailwind CSS", "React Hooks", "Responsive Web Design"],
  },
  {
    title: "Backend & APIs",
    items: ["Node.js", "FastAPI", "RESTful APIs", "CRUD Operations", "API Integration", "Swagger/OpenAPI"],
  },
  {
    title: "Databases",
    items: ["PostgreSQL", "Supabase", "SQLAlchemy", "MongoDB", "Redis", "Relational DB Design"],
  },
  {
    title: "Auth & Security",
    items: ["JWT", "OAuth 2.0", "Authentication", "Authorization"],
  },
  {
    title: "Generative AI",
    items: ["LLMs", "NLP", "LangChain", "LangGraph", "RAG", "Prompt Engineering", "Embeddings", "Vector Databases"],
  },
  {
    title: "Core CS",
    items: ["OOP", "Data Structures & Algorithms", "DBMS", "Operating Systems", "Problem Solving"],
  },
  {
    title: "Tools & Practices",
    items: ["Git", "GitHub", "Docker", "Postman", "VS Code", "Agile", "Scrum", "SDLC", "Software Testing", "Debugging"],
  },
  { title: "Deployment & Cloud", items: ["Vercel", "Render", "Firebase", "AWS"] },
];

export type ExperienceGroup = { title: string; items: string[] };

export type Experience = {
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  groups: ExperienceGroup[];
  achievements: string[];
};

export const experience: Experience[] = [
  {
    role: "Full Stack Developer Intern",
    company: "Interasoul Private Limited",
    period: "June 2026 – November 2026",
    location: "India",
    summary:
      "Contributed to the end-to-end engineering of full-stack applications, combining modern frontend and backend technologies with AI-powered development workflows. Worked across product planning, UI implementation, API architecture, database integration, intelligent automation, testing, and application delivery.",
    groups: [
      {
        title: "End-to-End Full Stack Development",
        items: [
          "Developed full-stack applications from initial requirements and technical planning through frontend implementation, backend development, database integration, testing, and deployment.",
          "Built responsive and interactive interfaces using Next.js and React.js, with scalable backend services using Python, FastAPI, and PostgreSQL.",
          "Translated application requirements and design prototypes into functional, production-oriented software features.",
        ],
      },
      {
        title: "UI/UX, Prototyping & Product Planning",
        items: [
          "Worked across requirement analysis, feature breakdown, implementation planning, UI prototyping, and frontend development.",
          "Converted design concepts and prototypes into responsive, accessible, and reusable user interfaces.",
          "Focused on maintainable architecture, component reusability, and consistent user experiences.",
        ],
      },
      {
        title: "Backend Engineering & Automation",
        items: [
          "Designed and integrated 15+ RESTful API endpoints supporting CRUD operations, request validation, and frontend-backend communication.",
          "Implemented JWT-based authentication and role-based access control.",
          "Engineered an AI-powered document processing and approval workflow, reducing manual document handling time by 40%.",
        ],
      },
      {
        title: "Generative AI & Intelligent Workflows",
        items: [
          "Explored and implemented LLM-powered application workflows using Generative AI techniques.",
          "Applied prompt engineering, structured outputs, and AI-assisted automation to improve document processing and application workflows.",
          "Developed practical solutions involving RAG pipelines, semantic search, and tool-calling AI agents through independent AI projects.",
        ],
      },
      {
        title: "AI-Augmented Development with Claude Code",
        items: [
          "Leveraged Claude Code within VS Code to accelerate software engineering workflows, code generation, debugging, and implementation.",
          "Explored AI-assisted development using custom subagents, reusable skills, and structured project instructions.",
          "Applied spec-driven development principles to translate requirements into clear specifications, implementation plans, and verifiable development tasks.",
          "Used AI-assisted workflows to improve development consistency, code organization, and engineering productivity.",
        ],
      },
      {
        title: "Testing & Production Readiness",
        items: [
          "Performed API testing and debugging using Postman and Swagger/OpenAPI.",
          "Improved application reliability through structured validation and debugging workflows.",
          "Focused on scalable architecture, secure authentication, maintainable code, and production readiness.",
        ],
      },
    ],
    achievements: [
      "Improved application workflow efficiency by 30%.",
      "Reduced manual document handling through AI-powered automation by 40%.",
      "Designed and integrated 15+ RESTful API endpoints.",
      "Achieved 95% successful authorization test coverage.",
      "Improved application reliability by 25% through API testing and debugging.",
    ],
  },
];

export const workflowSteps = [
  "Requirements & Planning",
  "UI/UX Design & Prototyping",
  "Architecture & Specification",
  "Frontend & Backend Development",
  "Generative AI Integration",
  "Automation & Testing",
  "Production Deployment",
];

export const aiEcosystem = [
  "Claude Code",
  "VS Code",
  "AI Subagents",
  "Custom Skills",
  "Spec-Driven Development",
  "Prompt Engineering",
  "Workflow Automation",
];

export type Project = {
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  features: string[];
  repo: string; // GitHub repo URL, "" = placeholder
  demo: string; // live demo URL, "" = placeholder
  accent: "purple" | "blue";
};

export const projects: Project[] = [
  {
    title: "Pipedrive CRM to Zoho Books Integration Engine",
    subtitle: "Enterprise Integration | Backend Engineering | Automation",
    description:
      "An automated, fault-tolerant integration pipeline connecting Pipedrive CRM with Zoho Books, turning won sales deals into synchronized financial records, sales orders, milestone invoices, and payment updates without manual data re-entry.",
    tech: ["Python", "Pipedrive API", "Zoho Books API", "PostgreSQL", "Webhooks", "Background Workers", "REST APIs"],
    features: [
      "Webhook-driven event processing with a five-minute polling fallback to recover missed events",
      "Asynchronous background job processing so external API calls never block webhook responses",
      "Idempotent synchronization using deterministic references and duplicate-event detection",
      "Customer matching with exact-match reuse, controlled creation, and manual review for ambiguous matches",
      "Integer-based currency calculations using AED fils and basis-point milestone allocation for exact financial totals",
      "Reconciliation workflow syncing invoice status, voided invoices, and payments from Zoho Books back to Pipedrive",
    ],
    repo: "",
    demo: "",
    accent: "purple",
  },
  {
    title: "Enterprise Employee Management & Sales CRM",
    subtitle: "Full Stack Enterprise Application",
    description:
      "A full-stack workforce and sales management platform that centralizes employee operations, lead management, and sales pipeline visibility through a role-aware application architecture.",
    tech: ["Next.js", "React.js", "FastAPI", "PostgreSQL", "REST APIs", "JWT"],
    features: [
      "Role-based access control with Super Admin, Admin, and Sales CRM Team Member roles",
      "Lead management system with Hot, Warm, and Cold classification",
      "Five-stage Kanban sales pipeline: Starting, Proposal, Review, Quotation, Advance Amount Paid",
      "Stage-based approval workflows combining employee completion and administrative approval",
      "Lead ownership restrictions so employees access only their assigned leads",
      "Sales-to-delivery handoff workflow following final administrative approval",
    ],
    repo: "",
    demo: "",
    accent: "blue",
  },
  {
    title: "Venkateswara Digital Press – Billing & Order Management Platform",
    subtitle: "Full Stack Business Application",
    description:
      "A business-focused billing and order management solution that modernizes photo studio and digital printing operations through centralized order booking, customer management, financial transactions, and reporting.",
    tech: ["Next.js", "React.js", "FastAPI", "PostgreSQL", "REST APIs", "Excel Export"],
    features: [
      "Unified order booking workflow supporting studio and walk-in customers",
      "Dynamic billing calculations covering quantities, custom sizes, discounts, GST, and Cess",
      "Advance and full-payment workflows with outstanding balance tracking",
      "Invoice, receipt, payment, journal, and account management modules",
      "Role-based financial permissions for Counter Staff, Cashier, and Admin",
      "Centralized reporting with Excel-based export for work orders and financial transactions",
    ],
    repo: "",
    demo: "",
    accent: "purple",
  },
  {
    title: "AI-Powered Document Intelligence Assistant",
    subtitle: "Generative AI | RAG | Document Intelligence",
    description:
      "An intelligent document assistant that lets users interact with PDF documents through natural-language conversations, using a Retrieval-Augmented Generation architecture to retrieve relevant information and generate context-aware responses.",
    tech: ["Python", "LangChain", "OpenAI API", "RAG", "Embeddings", "Vector Database"],
    features: [
      "Four-stage RAG pipeline: PDF extraction, text chunking, embedding generation, vector storage",
      "Document preprocessing that transforms unstructured PDF content into searchable chunks",
      "Semantic embeddings representing document content in vector space",
      "Vector similarity search retrieving contextually relevant passages per query",
      "Context-grounded question answering based on retrieved document information",
    ],
    repo: "",
    demo: "",
    accent: "blue",
  },
  {
    title: "Intelligent Tool-Calling AI Agent",
    subtitle: "AI Agents & LLM Orchestration",
    description:
      "An LLM-powered AI agent that transforms natural-language instructions into executable actions through intelligent tool selection, structured function calling, and Python-based execution.",
    tech: ["Python", "LangChain", "OpenAI API", "LLMs", "Prompt Engineering", "Function Calling"],
    features: [
      "Structured three-stage workflow: query interpretation, tool selection, task execution",
      "Integrated 5+ external and custom Python tools driven by user intent",
      "LLM-powered tool selection that identifies functions and generates structured arguments",
      "Function execution and result-handling that returns tool outputs to the language model",
      "Prompt engineering and structured input/output schemas for reliable execution",
    ],
    repo: "",
    demo: "",
    accent: "purple",
  },
];

export type Education = {
  degree: string;
  institution: string;
  period: string;
  score: string;
  location?: string;
};

export const education: Education[] = [
  {
    degree: "Bachelor of Technology – Electronics and Communication Engineering",
    institution: "SASTRA Deemed University",
    location: "Kumbakonam, India",
    period: "2022 – 2026",
    score: "CGPA: 7.18",
  },
  {
    degree: "Senior Secondary (12th)",
    institution: "Christ The King Matriculation Higher Secondary School",
    period: "2021 – 2022",
    score: "81.83%",
  },
  {
    degree: "Secondary (10th)",
    institution: "Christ The King Matriculation Higher Secondary School",
    period: "2019 – 2020",
    score: "70%",
  },
];

export const achievements = [
  {
    title: "30% Workflow Efficiency Gain",
    detail: "Improved application workflow efficiency at Interasoul through full-stack delivery.",
    metric: "30%",
  },
  {
    title: "40% Less Manual Handling",
    detail: "Reduced manual document handling time with an AI-powered processing and approval workflow.",
    metric: "40%",
  },
  {
    title: "95% Authorization Test Coverage",
    detail: "Verified JWT-based role-based access control with comprehensive authorization tests.",
    metric: "95%",
  },
  {
    title: "25% Reliability Improvement",
    detail: "Improved application reliability through API testing and debugging with Postman and Swagger.",
    metric: "25%",
  },
];

export const certifications = [
  { title: "The Web Developer Bootcamp", issuer: "Udemy · Colt Steele" },
  { title: "The AI Engineer Course 2026", issuer: "Udemy · Complete AI Engineer Bootcamp" },
  { title: "Claude 101", issuer: "Anthropic Academy" },
  { title: "Claude Platform 101", issuer: "Anthropic Academy" },
  { title: "Introduction to Model Context Protocol", issuer: "Anthropic Academy" },
  { title: "Claude Code 101", issuer: "Anthropic Academy" },
  { title: "Claude Code in Action", issuer: "Anthropic Academy" },
  { title: "Introduction to Subagents", issuer: "Anthropic Academy" },
];

export const navItems = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "achievements", label: "Achievements" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
];