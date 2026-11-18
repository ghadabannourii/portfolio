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
  challenge?: string;
  solution?: string;
  contribution?: string;
  workflow?: { title: string; detail: string }[];
  outcome?: string;
  status?: string;
  learnings?: string[];
  architecture?: {
    frontend?: string;
    backend?: string;
    database?: string;
    infrastructure?: string;
  };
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
    challenge:
      "Students struggle to organize their study materials and get quick, accurate answers from their own documents. Traditional study tools don't understand context or adapt to individual learning patterns.",
    solution:
      "Built a RAG pipeline that indexes student documents using vector embeddings, enabling semantic search and contextual Q&A. The system generates personalized study plans based on document analysis, learning goals, and progress tracking. Integrated LLM for natural language interactions.",
    contribution:
      "Designed the document ingestion and retrieval flow, connected the Next.js interface to the Spring Boot API, and shaped the study-plan generator around document analysis, learning goals and progress signals.",
    workflow: [
      {
        title: "Ingest & chunk documents",
        detail:
          "PDF, DOCX and image inputs are cleaned, split into meaningful chunks and stored as embeddings in pgvector.",
      },
      {
        title: "Retrieve grounded context",
        detail:
          "A question is embedded and matched against the student's own material before being sent to the LLM.",
      },
      {
        title: "Generate the study plan",
        detail:
          "Goals, document topics and progress are combined into a plan the student can actually follow.",
      },
      {
        title: "Serve the experience",
        detail:
          "Next.js handles the interface while Spring Boot exposes the RAG and planning endpoints with real-time updates.",
      },
    ],
    outcome:
      "A full-stack study companion where answers stay tied to the student's documents instead of drifting into generic LLM responses.",
    status: "Functional prototype · accuracy not benchmarked",
    learnings: [
      "Implementing production-ready RAG systems with chunking strategies and retrieval optimization",
      "Balancing LLM response quality with latency and cost constraints",
      "Designing intuitive AI interfaces that feel natural rather than robotic",
      "Handling diverse document formats (PDF, DOCX, images) with consistent processing",
    ],
    architecture: {
      frontend: "Next.js 14 with App Router, TypeScript, Tailwind CSS",
      backend: "Spring Boot 3 REST API with WebSocket for real-time updates",
      database: "PostgreSQL for structured data, pgvector for embeddings",
      infrastructure: "Vector database for semantic search, OpenAI API for LLM inference",
    },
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
    challenge:
      "Medical image analysis requires high accuracy and explainability. The model needed to handle class imbalance in medical datasets and provide confidence scores that doctors can trust.",
    solution:
      "Trained a custom CNN architecture with transfer learning from pre-trained medical imaging models. Implemented data augmentation to handle class imbalance, and added Grad-CAM visualization to show which regions influenced the prediction. Built a Flask API with confidence thresholding.",
    contribution:
      "Prepared and augmented the dataset, fine-tuned the CNN, implemented the Grad-CAM explanation layer and wrapped everything in a small Flask app so predictions could be inspected end to end.",
    workflow: [
      {
        title: "Prepare the data",
        detail:
          "Images are normalized and augmented, with class weighting to keep minority cases from disappearing.",
      },
      {
        title: "Fine-tune the CNN",
        detail:
          "Transfer learning adapts a pre-trained vision backbone to the specific medical imaging task.",
      },
      {
        title: "Explain the prediction",
        detail:
          "Grad-CAM highlights the regions that drove the result, next to a confidence score.",
      },
      {
        title: "Serve & log",
        detail: "A Flask API returns the prediction and stores it locally for later review.",
      },
    ],
    outcome:
      "An explainable inference demo that shows both the predicted class and the visual evidence behind it — useful for discussion, not diagnosis.",
    status: "Academic prototype · no clinical validation",
    learnings: [
      "Working with imbalanced medical datasets and applying SMOTE/class weighting",
      "Transfer learning techniques for domain-specific computer vision",
      "Model explainability with Grad-CAM for clinical trust",
      "Ethical considerations in medical AI: false positives vs false negatives trade-offs",
    ],
    architecture: {
      frontend: "Flask templates with Bootstrap for quick prototyping",
      backend: "Flask REST API with TensorFlow Serving",
      database: "SQLite for predictions logging and user sessions",
      infrastructure: "TensorFlow 2.x, Keras, NumPy for preprocessing",
    },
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
    challenge:
      "Building a production-grade e-commerce platform with real-time inventory synchronization across multiple users, secure payment processing, and smooth UX even during high traffic. Race conditions in inventory management could lead to overselling.",
    solution:
      "Implemented optimistic locking in MySQL to prevent overselling during concurrent purchases. Used Redis for cart sessions and real-time inventory caching. Integrated Stripe for secure payment processing with webhook handlers for order confirmation. Built responsive React frontend with context API for global state.",
    contribution:
      "Built the catalog, cart and checkout flows, implemented stock reservation with optimistic locking, wired Stripe webhooks and handled the failure paths that usually break a demo.",
    workflow: [
      {
        title: "Browse & add to cart",
        detail:
          "React renders the catalog while Redis keeps the cart and cached stock levels fast.",
      },
      {
        title: "Reserve stock",
        detail:
          "Checkout uses optimistic locking in MySQL so two buyers cannot claim the last item.",
      },
      {
        title: "Confirm payment",
        detail: "Stripe webhooks finalize the order only after the payment state is verified.",
      },
      {
        title: "Reconcile inventory",
        detail:
          "Stock updates in real time, with handling for abandoned carts, failures and refunds.",
      },
    ],
    outcome:
      "A complete storefront where concurrent buyers cannot oversell the same product and payment state stays consistent with the order.",
    status: "Working demo · production hardening remaining",
    learnings: [
      "Database transaction isolation levels and optimistic locking strategies",
      "Real-time synchronization with WebSocket and Server-Sent Events",
      "Payment gateway integration and PCI compliance basics",
      "State management patterns in React for complex e-commerce flows",
      "Handling edge cases: abandoned carts, payment failures, refunds",
    ],
    architecture: {
      frontend: "React 18 with React Router, Context API, Axios",
      backend: "Spring Boot 3, Spring Security, Spring Data JPA",
      database: "MySQL 8 with InnoDB engine, Redis for caching and sessions",
      infrastructure: "Stripe API, Docker containers, Nginx reverse proxy",
    },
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
    challenge:
      "Coordinating multiple AI agents to work together on complex tasks, each with specialized roles. Agents needed to share context, call external tools reliably, and handle failures gracefully without infinite loops or hallucinations.",
    solution:
      "Built an agent orchestration layer using LangChain with ReAct pattern. Each agent has a specific role (researcher, planner, executor) and can call tools (web search, database queries, API calls). Implemented a message bus for inter-agent communication and RAG for grounding responses in factual data. Added circuit breakers to prevent runaway loops.",
    contribution:
      "Designed the role-based agents, their tool schemas and the message bus, then added the RAG grounding layer, circuit breakers and logging needed to keep the system observable.",
    workflow: [
      {
        title: "Plan the request",
        detail:
          "A planner agent breaks a goal into explicit subtasks instead of improvising one giant answer.",
      },
      {
        title: "Retrieve & research",
        detail:
          "A researcher agent pulls facts from RAG and approved tools before any action is taken.",
      },
      {
        title: "Execute with guardrails",
        detail:
          "An executor calls validated tools; circuit breakers stop repeated failures or runaway loops.",
      },
      {
        title: "Synthesize & trace",
        detail:
          "Results are assembled into one answer while every step stays in the logs for debugging.",
      },
    ],
    outcome:
      "A controllable multi-agent prototype that completes tool-backed tasks while leaving a readable trace of what each agent decided.",
    status: "Experimental · reliability and cost tuning in progress",
    learnings: [
      "LLM agent design patterns: ReAct, Chain-of-Thought, function calling",
      "Managing agent state and context across multi-turn conversations",
      "Tool/function calling with schema validation and error handling",
      "Cost optimization: caching, prompt compression, model selection",
      "Debugging non-deterministic AI systems with comprehensive logging",
    ],
    architecture: {
      frontend: "NestJS server-side rendering for admin dashboard",
      backend: "NestJS with TypeScript, LangChain, OpenAI SDK",
      database: "PostgreSQL for conversation history, ChromaDB for vector storage",
      infrastructure: "OpenAI GPT-4, LangChain agents, Redis for job queues",
    },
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
