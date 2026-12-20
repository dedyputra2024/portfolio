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

export const PROJECTS: Project[] = [];
