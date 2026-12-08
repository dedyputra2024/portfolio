export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  image?: string;
  technologies: string[];
  demoUrl?: string;
  githubUrl?: string;
  featured?: boolean;
}

export interface Experience {
  period: string;
  role: string;
  company: string;
  description: string;
  skills: string[];
}

export interface TechItem {
  name: string;
  category: "Frontend" | "Backend & AI" | "Tools & Data";
}

export const PERSONAL_INFO = {
  name: "Dedy Saputra",
  role: "AI & Full-Stack Developer",
  location: "Indonesia",
  tagline: "I build web applications, RAG pipelines, and multi-agent systems.",
  bio: "I'm a software engineer focused on full-stack web development and applied AI systems. Lately I've been working with Next.js, TypeScript, Python, and Graph-RAG architectures to turn research ideas into reliable, maintainable software.",
  email: "dedy92041@gmail.com",
  github: "https://github.com/dedyputra2024",
  linkedin: "https://www.linkedin.com/in/dedy-saputra-07564635b",
};

export const TECH_STACK: TechItem[] = [
  { name: "Python", category: "Backend & AI" },
  { name: "FastAPI", category: "Backend & AI" },
  { name: "LangGraph", category: "Backend & AI" },
  { name: "Node.js", category: "Backend & AI" },
  { name: "PHP", category: "Backend & AI" },
  { name: "PostgreSQL / pgvector", category: "Backend & AI" },
  { name: "MySQL", category: "Backend & AI" },
  { name: "TypeScript", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "React", category: "Frontend" },
  { name: "Tailwind CSS", category: "Frontend" },
  { name: "JavaScript", category: "Frontend" },
  { name: "Git & GitHub", category: "Tools & Data" },
  { name: "Vercel", category: "Tools & Data" },
  { name: "Supabase", category: "Tools & Data" },
  { name: "Sanity CMS", category: "Tools & Data" },
  { name: "Docker", category: "Tools & Data" },
  { name: "DuckDB / Parquet", category: "Tools & Data" },
];

export const EXPERIENCES: Experience[] = [
  {
    period: "Sep 2026 — Present",
    role: "Digital Content & Web Administrator",
    company: "Balai Pelatihan Hukum Batam",
    description:
      "Manage the agency's official Joomla website architecture and UI updates, verify digital publications against public communication standards, produce quarterly e-bulletins, and oversee IT backups and operational support.",
    skills: ["Joomla", "Web Administration", "Content Verification", "IT Operations"],
  },
  {
    period: "Jun 2026 — Present",
    role: "Freelance Web Developer",
    company: "Self-Employed",
    description:
      "Build full-stack web applications and AI-assisted systems using Next.js, TypeScript, Python, PHP, and MySQL for clients and independent releases.",
    skills: ["Next.js", "TypeScript", "PHP", "MySQL", "JavaScript"],
  },
  {
    period: "Oct 2025 — Jan 2026",
    role: "Web Development Intern",
    company: "Immigration Office Class I Special TPI Batam",
    description:
      "Designed and built a web-based Correspondence Monitoring Dashboard for the IT & Communication Division using PHP, MySQL, JavaScript, and RAD methodology with role-based access control (admin, staff, leadership).",
    skills: ["PHP", "MySQL", "JavaScript", "RBAC", "RAD"],
  },
  {
    period: "Oct 2020 — Mar 2021",
    role: "Computer Technician (Hardware & Software)",
    company: "CV Bagus Yahoo Computer Tiban",
    description:
      "Handled computer hardware repairs, routine maintenance, software installation, and direct technical troubleshooting.",
    skills: ["Hardware Support", "Software Troubleshooting", "IT Support"],
  },
];

export const EDUCATION: Experience[] = [
  {
    period: "2026 — Present",
    role: "Master of Information Technology (M.IT.)",
    company: "Universitas Teknologi Digital Indonesia",
    description:
      "Graduate studies in Information Technology focusing on systems governance, data architectures, and applied AI.",
    skills: ["IT Governance", "Data Architecture", "Applied AI"],
  },
  {
    period: "Sep 2022 — Jun 2026",
    role: "B.Sc. in Informatics Engineering",
    company: "Universitas Ibnu Sina",
    description:
      "Undergraduate degree in Informatics Engineering covering software engineering, algorithms, relational databases, and web systems.",
    skills: ["Software Engineering", "Databases", "Algorithms"],
  },
];

export const PROJECTS: Project[] = [
  {
    id: "scholargraph-ai",
    title: "ScholarGraph AI",
    category: "AI Systems",
    description:
      "Multi-agent and Graph-RAG platform for academic literature synthesis with interactive knowledge graph exploration and FastAPI/LangGraph orchestration.",
    image: "/images/projects/scholargraph-ai.png",
    technologies: ["React", "TypeScript", "FastAPI", "LangGraph"],
    demoUrl: "https://scholargraph-ai.vercel.app",
    githubUrl: "https://github.com/dedyputra2024/scholargraph-ai",
    featured: true,
  },
  {
    id: "ai-knowledge-base",
    title: "ApexDocs AI",
    category: "AI Systems",
    description:
      "Enterprise documentation and RAG support portal built with Next.js 15, Sanity v4, Supabase pgvector, and Vercel AI SDK, tested with Vitest and Playwright.",
    image: "/images/projects/apexdocs-ai.png",
    technologies: ["Next.js 15", "TypeScript", "pgvector", "Vercel AI SDK"],
    githubUrl: "https://github.com/dedyputra2024/ai-knowledge-base",
    featured: true,
  },
  {
    id: "paper-notes",
    title: "Paper Notes",
    category: "Open Source",
    description:
      "Minimalist reading log and web viewer synced with GitHub Markdown notes across AI systems, retrieval, and data engineering.",
    image: "/images/projects/paper-notes.png",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "GitHub API"],
    githubUrl: "https://github.com/dedyputra2024/paper-notes",
    featured: true,
  },
  {
    id: "lembarloka",
    title: "LembarLoka",
    category: "Web Apps",
    description:
      "Digital library and document governance platform with PDF.js + StPageFlip reading, WCAG 2.1 AA accessibility controls, and hardened PHP security.",
    technologies: ["PHP", "React", "Vite", "Tailwind CSS"],
    githubUrl: "https://github.com/dedyputra2024/lembarloka",
    featured: true,
  },
  {
    id: "technews-id",
    title: "TechNews ID",
    category: "Web Apps",
    description:
      "Automated Indonesian tech news portal on Joomla 6 with a clean editorial layout, scheduled WebCron ingestion, and WCAG 2.2 AA accessibility support.",
    technologies: ["PHP", "Joomla 6", "MySQL", "WebCron"],
    githubUrl: "https://github.com/dedyputra2024/technews-id",
    featured: false,
  },
  {
    id: "data-lakehouse",
    title: "Open Data Lakehouse",
    category: "Data",
    description:
      "Hands-on open lakehouse experiments pairing DuckDB/DuckLake SQL catalogs with Apache Parquet pipelines and SeaweedFS S3 object storage.",
    technologies: ["Python", "DuckDB", "Parquet", "SeaweedFS S3"],
    githubUrl: "https://github.com/dedyputra2024/data-lakehouse-pertemuan-10",
    featured: false,
  },
];
