import smartStudy from "@/assets/project-smartstudy.webp";
import medical from "@/assets/project-medical.webp";
import commerce from "@/assets/project-commerce.webp";
import agent from "@/assets/project-agent.webp";
import portrait from "@/assets/ghada-portrait.webp";
import banner from "@/assets/ghada-banner.webp";

/**
 * Single source of truth for the portfolio.
 * The UI and the AI assistant both read from this file, so the assistant never
 * "hallucinates" details that are not published on the site.
 */
export const profile = {
  name: "Ghada Bannouri",
  firstName: "Ghada",
  initials: "GB",
  role: "Software Engineering Student",
  headline: "Building intelligent, scalable & modern web applications.",
  summary:
    "Fourth-year Software Engineering student interning at Excellia Solutions on Cloud & Fintech. I turn ambitious ideas into useful products with Spring Boot, NestJS, React, Django, Laravel and AI.",
  status: "4th year · Software Engineering",
  current: "Intern · Cloud & Fintech at Excellia Solutions",
  email: "ghadabannouri.221@gmail.com",
  outlook: "ghada.bannouri@esprit.tn",
  phone: "92000071",
  github: "https://github.com/ghadabannourii",
  linkedin: "https://www.linkedin.com/in/ghada-bannouri-9082392b4/",
  cv: "/ghada-bannouri-cv.pdf",
  portrait,
  banner,
  focus: ["Web Development", "AI & Machine Learning", "LLM & RAG", "Tool Calling"] as const,
  traits: ["Problem Solver", "Fast Learner", "Team Player", "Dream Big"] as const,
  caseNumber: "GB-2026",
} as const;

export type Project = {
  id: string;
  title: string;
  category: "AI/ML" | "Full Stack" | "Web Apps";
  year: string;
  description: string;
  detail: string;
  tags: string[];
  image: string;
  highlights: string[];
  demo?: string;
  github?: string;
};

export const projects: Project[] = [
  {
    id: "smartstudy",
    title: "SmartStudy AI",
    category: "AI/ML",
    year: "2026",
    description: "AI-powered learning platform with personalized study plans and RAG document Q&A.",
    detail:
      "A study companion that builds personalized plans and answers questions grounded in the student's own documents using a RAG pipeline (retrieval-augmented generation). Built with Next.js, Spring Boot and PostgreSQL.",
    tags: ["Next.js", "Spring Boot", "PostgreSQL", "RAG"],
    image: smartStudy,
    highlights: ["Personalized study plans", "Document Q&A with RAG", "Full-stack architecture"],
  },
  {
    id: "medical",
    title: "Medical Image Classifier",
    category: "AI/ML",
    year: "2025",
    description: "Deep-learning CNN that identifies patterns of disease in medical imagery.",
    detail:
      "A convolutional neural network trained to detect disease patterns in medical images, wrapped in a small Flask web application so a result can actually be viewed and discussed.",
    tags: ["Python", "TensorFlow", "Flask", "CNN"],
    image: medical,
    highlights: ["CNN model", "Medical imaging", "Flask inference app"],
  },
  {
    id: "commerce",
    title: "E-commerce Platform",
    category: "Full Stack",
    year: "2025",
    description: "Modern storefront with integrated payments and real-time inventory management.",
    detail:
      "A complete storefront: catalog, cart, integrated payments and inventory that updates in real time. The backend is Spring Boot with MySQL, the frontend is React.",
    tags: ["Spring Boot", "React", "MySQL"],
    image: commerce,
    highlights: ["Payments", "Real-time inventory", "React storefront"],
  },
  {
    id: "agent",
    title: "AI Agent Assistant",
    category: "AI/ML",
    year: "2026",
    description: "Multi-agent LLM system using RAG and tool calling for intelligent automation.",
    detail:
      "An experimental multi-agent system where LLM agents collaborate, retrieve information with RAG and call tools to complete automation tasks. Built with LangChain, OpenAI and NestJS.",
    tags: ["LangChain", "OpenAI", "NestJS", "Tool Calling"],
    image: agent,
    highlights: ["Multi-agent orchestration", "Tool calling", "RAG grounding"],
  },
];

export const skillGroups: { title: string; items: string[] }[] = [
  {
    title: "Languages & Frameworks",
    items: ["Spring Boot", "NestJS", "React JS", "Django", "Laravel", ".NET", "FastAPI"],
  },
  { title: "Data & Cloud", items: ["PostgreSQL", "MySQL", "MongoDB", "Python"] },
  { title: "AI & LLM", items: ["LLM", "RAG", "Tool Calling", "OpenAI"] },
];

export const experience = [
  {
    role: "Cloud & Fintech Intern",
    company: "Excellia Solutions",
    period: "Present",
    detail: "Working at the intersection of cloud infrastructure and financial technology.",
    highlights: ["Cloud infrastructure", "Financial technology", "Reliable services"],
    tag: "Current",
  },
  {
    role: "Software Engineering Projects",
    company: "Independent & academic",
    period: "2024 — 2026",
    detail: "Shipped web and AI products, from RAG study assistants to computer vision.",
    highlights: ["RAG assistants", "Computer vision", "Full-stack products"],
    tag: "Projects",
  },
] as const;

export const education = {
  degree: "Computer Science Engineering",
  school: "Software Engineering track",
  period: "2023 — Present",
  detail: "Fourth-year student specializing in software engineering, web systems and applied AI.",
} as const;

export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  year: string;
  mark: string;
  link?: string;
};

export const certificates: Certificate[] = [
  { id: "ai", title: "AI & Machine Learning", issuer: "Coursera", year: "2026", mark: "AI" },
  {
    id: "azure",
    title: "Microsoft Azure Fundamentals",
    issuer: "Microsoft",
    year: "2025",
    mark: "AZ",
  },
  {
    id: "aws",
    title: "Cloud Practitioner",
    issuer: "Amazon Web Services",
    year: "2025",
    mark: "AWS",
  },
  { id: "web", title: "Full-Stack Web Development", issuer: "Udemy", year: "2024", mark: "WEB" },
];

/** True only when a real URL has been provided (placeholders are ignored). */
export const hasRealLink = (link?: string) => Boolean(link && !link.startsWith("{{"));

export const signals: { id: string; section: string; fact: string }[] = [
  {
    id: "about",
    section: "About",
    fact: "Signal 1/5 · Ghada is currently interning in Cloud & Fintech at Excellia Solutions.",
  },
  {
    id: "skills",
    section: "Skills",
    fact: "Signal 2/5 · LLM, RAG and Tool Calling are part of her everyday build kit, not just buzzwords.",
  },
  {
    id: "projects",
    section: "Projects",
    fact: "Signal 3/5 · SmartStudy AI combines personalized study plans with RAG-based document Q&A.",
  },
  {
    id: "certificates",
    section: "Certificates",
    fact: "Signal 4/5 · From Azure to AWS and AI/ML — she keeps collecting certifications.",
  },
  {
    id: "contact",
    section: "Contact",
    fact: "Signal 5/5 · All signals found! Ask Nova about Ghada to unlock the full briefing.",
  },
];
