import aiAssistant from "@/assets/ai-assistant.png";
import portrait from "@/assets/ghada-portrait.webp";
import banner from "@/assets/ghada-banner.webp";

/**
 * Single source of truth for the portfolio.
 * The UI and the AI assistant both read from this file, so the assistant never
 * "hallucinates" details that are not published on the site.
 * Content is aligned with the CV uploaded by the recruiter.
 */
export const profile = {
  name: "Ghada Bannouri",
  firstName: "Ghada",
  initials: "GB",
  role: "Software Engineering Student",
  headline: "Building intelligent, scalable & modern web applications.",
  summary:
    "Je construis des applications web intelligentes et évolutives — des microservices Spring Boot et de la sécurité Keycloak aux assistants RAG et à la vision par ordinateur. Je recherche un stage de fin d'études (PFE) pour 2027.",
  status: "Final year · PFE 2027",
  current: "Seeking a 2027 Final-Year Internship (PFE)",
  email: "ghadabannouri.221@gmail.com",
  outlook: "ghada.bannouri@esprit.tn",
  phone: "+216 92 000 071",
  phoneHref: "tel:+21692000071",
  github: "https://github.com/ghadabannourii",
  linkedin: "https://www.linkedin.com/in/ghada-bannouri-9082392b4/",
  cv: "/ghada-bannouri-cv.pdf",
  portrait,
  banner,
  focus: ["Web Development", "Microservices", "AI & Machine Learning", "LLM & RAG"] as const,
  traits: ["Problem Solver", "Fast Learner", "Team Player", "Dream Big"] as const,
  caseNumber: "GB-2026",
} as const;

export type Project = {
  id: string;
  title: string;
  category: "AI/ML" | "Full Stack" | "Web Apps";
  year: string;
  description: string;
  descriptionFr?: string;
  descriptionAr?: string;
  detail: string;
  detailFr?: string;
  detailAr?: string;
  tags: string[];
  /** Every technology used on the project — powers the clickable skill filter. */
  stack: string[];
  image: string;
  highlights: string[];
  highlightsFr?: string[];
  highlightsAr?: string[];
  challenge?: string;
  challengeFr?: string;
  challengeAr?: string;
  solution?: string;
  solutionFr?: string;
  solutionAr?: string;
  contribution?: string;
  contributionFr?: string;
  contributionAr?: string;
  workflow?: { title: string; detail: string }[];
  workflowFr?: { title: string; detail: string }[];
  workflowAr?: { title: string; detail: string }[];
  outcome?: string;
  outcomeFr?: string;
  outcomeAr?: string;
  status?: string;
  statusFr?: string;
  statusAr?: string;
  learnings?: string[];
  learningsFr?: string[];
  learningsAr?: string[];
  architecture?: {
    frontend?: string;
    backend?: string;
    database?: string;
    infrastructure?: string;
  };
  architectureFr?: {
    frontend?: string;
    backend?: string;
    database?: string;
    infrastructure?: string;
  };
  architectureAr?: {
    frontend?: string;
    backend?: string;
    database?: string;
    infrastructure?: string;
  };
  demo?: string;
  github?: string;
};

/**
 * Six projects listed in the CV. Years are indicative where the CV does not
 * specify a date — correct them here if needed, everything else updates with it.
 */
export const projects: Project[] = [
  {
    id: "skinbeauty",
    title: "SkinBeauty",
    category: "Full Stack",
    year: "2026",
    description: "AI-powered skincare platform with a RAG chatbot and personalized routines.",
    descriptionFr: "Plateforme de soins de la peau alimentée par l'IA avec un chatbot RAG et des routines personnalisées.",
    descriptionAr: "منصة عناية بالبشرة مدعومة بالذكاء الاصطناعي مع مساعد RAG وروتينات مخصصة.",
    detail:
      "A microservices skincare platform built with Spring Boot and NestJS services, a React frontend and a FastAPI AI layer. It combines OAuth 2.0 authentication with Keycloak, Stripe payments, an Ollama-backed RAG chatbot and personalized routine recommendations.",
    detailFr:
      "Une plateforme de soins de la peau en microservices construite avec des services Spring Boot et NestJS, un frontend React et une couche IA FastAPI. Elle combine l'authentification OAuth 2.0 avec Keycloak, les paiements Stripe, un chatbot RAG alimenté par Ollama et des recommandations de routines personnalisées.",
    detailAr:
      "منصة عناية بالبشرة قائمة على الخدمات المصغرة مبنية باستخدام Spring Boot وNestJS وواجهة React وطبقة ذكاء اصطناعي FastAPI. تجمع بين مصادقة OAuth 2.0 مع Keycloak ومدفوعات Stripe ومساعد RAG مدعوم بـOllama وتوصيات روتين مخصصة.",
    tags: ["Spring Boot", "NestJS", "React", "FastAPI", "Keycloak", "Stripe", "Ollama"],
    stack: [
      "Spring Boot",
      "NestJS",
      "React",
      "FastAPI",
      "Python",
      "MySQL",
      "MongoDB",
      "RabbitMQ",
      "Keycloak",
      "OAuth 2.0 / OIDC",
      "JWT",
      "Stripe",
      "Ollama",
      "RAG",
      "Docker",
    ],
    image: "/assets/projects/skinbeauty.svg",
    highlights: [
      "OAuth 2.0 / OIDC with Keycloak",
      "Stripe checkout and webhooks",
      "RAG chatbot with Ollama",
      "Personalized skincare routines",
    ],
    highlightsFr: [
      "OAuth 2.0 / OIDC avec Keycloak",
      "Paiement Stripe et webhooks",
      "Chatbot RAG avec Ollama",
      "Routines de soins personnalisées",
    ],
    highlightsAr: [
      "OAuth 2.0 / OIDC مع Keycloak",
      "Stripe للدفع و webhooks",
      "مساعد RAG مع Ollama",
      "روتينات عناية مخصصة",
    ],
    challenge:
      "Skincare advice is highly personal, and a generic catalogue cannot answer questions about ingredients or routines. The platform also had to keep payments, user data and AI-generated advice separated across independently deployable services.",
    challengeFr:
      "Les conseils en soins de la peau sont très personnels, et un catalogue générique ne peut pas répondre aux questions sur les ingrédients ou les routines. La plateforme devait également séparer les paiements, les données utilisateur et les conseils générés par l'IA entre des services déployables indépendamment.",
    challengeAr:
      "نصائح العناية بالبشرة شخصية للغاية، وكتالوج عام لا يمكنه الإجابة على أسئلة حول المكونات أو الروتينات. كان يجب على المنصة أيضاً فصل المدفوعات وبيانات المستخدم والنصائح المولدة بالذكاء الاصطناعي عبر خدمات قابلة للنشر بشكل مستقل.",
    solution:
      "Split the domain into Spring Boot and NestJS microservices with a FastAPI AI service. Keycloak handles OAuth 2.0/OIDC and role-based access, RabbitMQ carries asynchronous events between services, Stripe handles payments, and an Ollama RAG chatbot answers grounded skincare questions before suggesting a routine.",
    contribution:
      "Built the service boundaries, wired Keycloak authentication and RBAC, connected MySQL and MongoDB persistence, implemented the RabbitMQ event flow and integrated Stripe plus the Ollama RAG assistant.",
    contributionFr:
      "Construit les frontières entre services, configuré l'authentification Keycloak et le RBAC, connecté la persistance MySQL et MongoDB, implémenté le flux d'événements RabbitMQ et intégré Stripe plus l'assistant RAG Ollama.",
    contributionAr:
      "بنيت حدود الخدمات وربطت مصادقة Keycloak وRBAC وربطت MySQL وMongoDB ونفذت تدفق أحداث RabbitMQ ودمجت Stripe ومساعد RAG Ollama.",
    workflow: [
      {
        title: "Authenticate with Keycloak",
        detail:
          "OAuth 2.0/OIDC tokens are validated at the API gateway and propagated to services.",
      },
      {
        title: "Serve the product experience",
        detail:
          "React renders the catalogue, routine builder and checkout while Spring Boot and NestJS expose domain APIs.",
      },
      {
        title: "Ask the RAG assistant",
        detail:
          "FastAPI retrieves relevant skincare content, then Ollama generates a grounded answer.",
      },
      {
        title: "Pay and notify",
        detail: "Stripe confirms the order and RabbitMQ events keep the other services in sync.",
      },
    ],
    workflowFr: [
      {
        title: "Authentifier avec Keycloak",
        detail:
          "Les jetons OAuth 2.0/OIDC sont validés à la passerelle API et propagés aux services.",
      },
      {
        title: "Servir l'expérience produit",
        detail:
          "React affiche le catalogue, le créateur de routine et le paiement tandis que Spring Boot et NestJS exposent les API métier.",
      },
      {
        title: "Interroger l'assistant RAG",
        detail:
          "FastAPI récupère le contenu pertinent sur les soins de la peau, puis Ollama génère une réponse fondée.",
      },
      {
        title: "Payer et notifier",
        detail: "Stripe confirme la commande et les événements RabbitMQ maintiennent les autres services synchronisés.",
      },
    ],
    workflowAr: [
      {
        title: "المصادقة مع Keycloak",
        detail:
          "يتم التحقق من رموز OAuth 2.0/OIDC عند بوابة API ونشرها إلى الخدمات.",
      },
      {
        title: "تقديم تجربة المنتج",
        detail:
          "React يعرض الكتالوج ومنشئ الروتين والدفع بينما Spring Boot وNestJS يعرضان API المجال.",
      },
      {
        title: "استشارة مساعد RAG",
        detail:
          "FastAPI يسترجع محتوى العناية بالبشرة ذي الصلة ثم Ollama يولد إجابة مؤسسة.",
      },
      {
        title: "الدفع والإشعار",
        detail: "Stripe يؤكد الطلب وأحداث RabbitMQ تحافظ على تزامن الخدمات الأخرى.",
      },
    ],
    outcome:
      "One coherent platform where authentication, payments, recommendations and AI advice live in separate services but feel like a single product to the user.",
    outcomeFr:
      "Une plateforme cohérente où l'authentification, les paiements, les recommandations et les conseils IA vivent dans des services séparés mais ressemblent à un produit unique pour l'utilisateur.",
    outcomeAr:
      "منصة متماسكة حيث تعيش المصادقة والمدفوعات والتوصيات والنصائح الذكية في خدمات منفصلة لكنها تبدو كمنتج واحد للمستخدم.",
    status: "Academic project · screenshots on request",
    statusFr: "Projet académique · captures d'écran sur demande",
    statusAr: "مشروع أكاديمي · لقطات شاشة عند الطلب",
    learnings: [
      "Decomposing a product into Spring Boot, NestJS and FastAPI microservices",
      "Securing APIs with Keycloak, OAuth 2.0/OIDC and RBAC",
      "Using RabbitMQ to decouple services with asynchronous events",
      "Combining Stripe payments with a local Ollama RAG assistant",
    ],
    architecture: {
      frontend: "React with a component-driven storefront and routine builder",
      backend: "Spring Boot and NestJS microservices + Python/FastAPI AI service",
      database: "MySQL for transactional data, MongoDB for flexible product and content data",
      infrastructure: "Docker Compose, Keycloak, RabbitMQ, Stripe, Ollama",
    },
  },
  {
    id: "smartsite",
    title: "SmartSite AI",
    category: "Full Stack",
    year: "2025",
    description: "Smart construction management with 25 modules, 7 roles and 54 permissions.",
    descriptionFr: "Gestion intelligente de chantiers avec 25 modules, 7 rôles et 54 permissions.",
    descriptionAr: "إدارة ذكية للمشاريع الإنشائية مع 25 وحدة و7 أدوار و54 صلاحية.",
    detail:
      "An AI-ready full-stack platform for construction projects, procurement, inventory and QHSE incidents. It includes multi-role dashboards, secure authentication with JWT, 2FA OTP, reCAPTCHA and brute-force protection, plus fine-grained RBAC across 25 NestJS modules.",
    tags: ["React", "TypeScript", "NestJS", "MongoDB", "JWT", "RBAC", "CI/CD"],
    stack: [
      "React",
      "TypeScript",
      "NestJS",
      "MongoDB",
      "JWT",
      "Argon2id",
      "RBAC",
      "Docker",
      "GitHub Actions",
      "CI/CD",
    ],
    image: "/assets/projects/smartsite.svg",
    highlights: [
      "25 NestJS modules",
      "7 roles · 54 permissions",
      "JWT, 2FA OTP and reCAPTCHA",
      "GitHub Actions CI/CD",
    ],
    challenge:
      "A construction platform serves very different profiles — site managers, procurement, QHSE, finance — who must see only what concerns them. The security model had to cover password hashing, one-time codes, bot protection and repeated-login attempts without making the daily workflow painful.",
    solution:
      "Modelled the domain into 25 NestJS modules with a centralized RBAC matrix of 7 roles and 54 permissions. Authentication combines JWT access tokens, Argon2id password hashing, 2FA OTP, reCAPTCHA and brute-force rate limiting. A typed React 18/TypeScript frontend consumes the APIs and exposes role-aware dashboards.",
    contribution:
      "Designed the permission matrix and module decomposition, implemented the authentication and 2FA flows on the NestJS side, built the multi-role React dashboards and added Docker + GitHub Actions pipelines.",
    workflow: [
      {
        title: "Model the domain",
        detail:
          "Projects, procurement, inventory and QHSE incidents become isolated NestJS modules.",
      },
      {
        title: "Lock the doors",
        detail:
          "Argon2id, JWT, 2FA OTP, reCAPTCHA and brute-force protection guard every entry point.",
      },
      {
        title: "Apply the RBAC matrix",
        detail: "7 roles and 54 permissions decide what each dashboard and endpoint can do.",
      },
      {
        title: "Ship continuously",
        detail:
          "Docker images and GitHub Actions keep builds reproducible from commit to deployment.",
      },
    ],
    outcome:
      "A single platform where each construction stakeholder gets a tailored workspace and every sensitive action is gated by an explicit permission.",
    status: "Academic project",
    learnings: [
      "Designing large NestJS module architectures without leaking domain boundaries",
      "Implementing RBAC with a real permission matrix instead of hardcoded roles",
      "Hardening authentication with Argon2id, 2FA OTP, reCAPTCHA and rate limits",
      "Automating tests and builds with GitHub Actions and Docker",
    ],
    architecture: {
      frontend: "React 18, TypeScript, role-aware dashboards",
      backend: "25 NestJS modules, REST APIs, JWT + Argon2id security",
      database: "MongoDB with role and permission collections",
      infrastructure: "Docker, GitHub Actions, CI/CD pipelines",
    },
  },
  {
    id: "techhub",
    title: "TechHub",
    category: "AI/ML",
    year: "2026",
    description: "E-learning platform with courses, quizzes, certificates and a RAG assistant.",
    descriptionFr: "Plateforme d'apprentissage en ligne avec cours, quiz, certificats et un assistant RAG.",
    descriptionAr: "منصة تعلم إلكتروني مع دورات واختبارات وشهادات ومساعد RAG.",
    detail:
      "An e-learning management platform built with Angular, NestJS and MongoDB Atlas. Beyond course management, quizzes and certificates, it ships an AI assistant that combines RAG over ChromaDB with Ollama and platform analytics to answer learner questions.",
    tags: ["Angular", "NestJS", "MongoDB Atlas", "FastAPI", "ChromaDB", "RAG"],
    stack: [
      "Angular",
      "NestJS",
      "MongoDB Atlas",
      "Python",
      "FastAPI",
      "ChromaDB",
      "Ollama",
      "RAG",
      "Docker",
    ],
    image: aiAssistant,
    highlights: [
      "Course, quiz and certificate workflows",
      "RAG assistant over ChromaDB",
      "Ollama generation with local models",
      "Analytics-aware answers",
    ],
    challenge:
      "Learners ask the same questions about courses and deadlines, but answers live across lessons, quizzes and progress records. A generic chatbot would invent policies, so the assistant had to stay grounded in the platform's own content and data.",
    solution:
      "Indexed course material in ChromaDB and connected a Python/FastAPI service that retrieves the relevant chunks before sending them with the question to Ollama. The NestJS API adds course, quiz and analytics context, while Angular exposes the assistant inside the learning flow.",
    contribution:
      "Built the RAG ingestion and retrieval service, connected ChromaDB and Ollama, linked the assistant to course analytics through NestJS, and integrated the chat experience into the Angular frontend.",
    workflow: [
      {
        title: "Index the catalogue",
        detail: "Lessons and resources are chunked and embedded into ChromaDB.",
      },
      {
        title: "Retrieve grounded context",
        detail: "A learner question pulls the matching course material before generation.",
      },
      {
        title: "Add platform signals",
        detail:
          "NestJS supplies quizzes, progress and analytics so the answer fits the learner's situation.",
      },
      {
        title: "Answer with Ollama",
        detail: "FastAPI streams a grounded response back into the Angular interface.",
      },
    ],
    outcome:
      "A learning platform where the assistant answers from real course material and learner progress instead of generic internet knowledge.",
    status: "Academic project · assistant preview shown",
    learnings: [
      "Building RAG pipelines with ChromaDB embeddings and grounded retrieval",
      "Serving local models with Ollama without an external API key",
      "Combining structured analytics with unstructured document retrieval",
      "Integrating an AI service into an Angular + NestJS product",
    ],
    architecture: {
      frontend: "Angular course platform with an embedded assistant UI",
      backend:
        "NestJS APIs for courses, quizzes, certificates and analytics + Python/FastAPI AI service",
      database: "MongoDB Atlas for platform data, ChromaDB for embeddings",
      infrastructure: "Docker, Ollama local inference",
    },
  },
  {
    id: "aquasecure",
    title: "AquaSecure",
    category: "Web Apps",
    year: "2026",
    description: "National water network monitoring with project financing and an AI assistant.",
    descriptionFr: "Surveillance du réseau national de l'eau avec financement de projets et un assistant IA.",
    descriptionAr: "مراقبة شبكة المياه الوطنية مع تمويل المشاريع ومساعد ذكي.",
    detail:
      "A Laravel 12 and MySQL platform for monitoring the national water network. I developed the project and financing management module and an AI assistant using RAG, tool calling and RBAC, with a Groq API model behind a Tailwind CSS interface.",
    tags: ["Laravel", "MySQL", "Tailwind CSS", "Groq API", "RAG", "RBAC"],
    stack: ["Laravel", "MySQL", "Tailwind CSS", "Groq API", "RAG", "RBAC", "Docker"],
    image: "/assets/projects/aquasecure.svg",
    highlights: [
      "Project and financing management",
      "RAG + tool calling assistant",
      "Role-based access control",
      "Groq API inference",
    ],
    challenge:
      "Water-network projects mix technical reports, budgets and financing plans. Stakeholders need fast answers, but a public-facing assistant must never expose data outside their role or invent figures.",
    solution:
      "Built the financing module in Laravel 12 with MySQL and strict RBAC, then added an assistant that retrieves authorized documents with RAG and calls validated tools for structured data. Groq supplies fast inference behind the Tailwind CSS dashboard.",
    contribution:
      "Designed and implemented the project/financing module, defined the RBAC rules for assistant answers, wired the RAG + tool calling flow and integrated the Groq API.",
    workflow: [
      {
        title: "Track projects and budgets",
        detail: "Laravel 12 models projects, financing plans and their lifecycle in MySQL.",
      },
      {
        title: "Check permissions",
        detail: "RBAC decides which records a user — and therefore the assistant — may read.",
      },
      {
        title: "Retrieve and call tools",
        detail:
          "The assistant retrieves documents and calls read-only tools for structured figures.",
      },
      {
        title: "Respond with Groq",
        detail: "Fast inference turns the grounded context into a clear answer in the dashboard.",
      },
    ],
    outcome:
      "A monitoring platform where financing data stays governed by roles while an AI assistant makes complex project information easy to query.",
    status: "Academic project",
    learnings: [
      "Modelling financing workflows in Laravel 12 and MySQL",
      "Enforcing RBAC inside an AI assistant, not only in the UI",
      "Designing safe tool calling with read-only, validated tools",
      "Using Groq for low-latency inference",
    ],
    architecture: {
      frontend: "Blade/Tailwind CSS dashboards",
      backend: "Laravel 12 with RBAC and REST APIs",
      database: "MySQL for projects and financing records",
      infrastructure: "Docker, Groq API, RAG document index",
    },
  },
  {
    id: "solarx",
    title: "SolarX",
    category: "AI/ML",
    year: "2025",
    description: "Semantic smart grid platform with an OWL 2 ontology and NLP-to-SPARQL queries.",
    descriptionFr: "Plateforme énergétique sémantique avec une ontologie OWL 2 et des requêtes de langage naturel vers SPARQL.",
    descriptionAr: "منصة شبكة طاقة ذكية دلالية مع أنطولوجيا OWL 2 واستعلامات من اللغة الطبيعية إلى SPARQL.",
    detail:
      "A semantic energy platform built with Python, FastAPI and React 19. It models the smart grid with an OWL 2 ontology edited in Protégé, stores knowledge in Apache Jena Fuseki and translates natural-language questions into SPARQL with spaCy.",
    tags: ["Python", "FastAPI", "React", "OWL 2", "SPARQL", "spaCy"],
    stack: [
      "Python",
      "FastAPI",
      "React",
      "Protégé",
      "OWL 2",
      "Apache Jena Fuseki",
      "SPARQL",
      "spaCy",
    ],
    image: "/assets/projects/solarx.svg",
    highlights: [
      "OWL 2 ontology in Protégé",
      "Apache Jena Fuseki triple store",
      "NLP-to-SPARQL query pipeline",
      "React 19 energy dashboard",
    ],
    challenge:
      "Smart-grid data is heterogeneous and highly connected; relational tables lose the meaning of assets, sensors and energy flows. Asking questions in natural language also requires translating vague intent into precise graph queries.",
    solution:
      "Designed an OWL 2 ontology for the grid, loaded it into Apache Jena Fuseki and built a FastAPI pipeline where spaCy extracts entities and intent before a SPARQL query is generated and executed. React 19 visualizes both the graph results and the generated query.",
    contribution:
      "Modelled the ontology in Protégé, set up the Fuseki endpoint, implemented the NLP-to-SPARQL translation in Python and built the React dashboard that inspects the results.",
    workflow: [
      {
        title: "Model the grid",
        detail: "Protégé defines classes, relations and constraints in OWL 2.",
      },
      {
        title: "Store the knowledge graph",
        detail: "Apache Jena Fuseki exposes the ontology and instances over SPARQL.",
      },
      {
        title: "Translate the question",
        detail: "spaCy extracts entities and intent, then FastAPI builds a SPARQL query.",
      },
      {
        title: "Show the answer",
        detail: "React 19 renders the results alongside the generated query for transparency.",
      },
    ],
    outcome:
      "An energy dashboard where users ask plain-language questions and see exactly which SPARQL query was generated to answer them.",
    status: "Academic project",
    learnings: [
      "Ontology design with OWL 2 and Protégé",
      "Querying knowledge graphs with SPARQL and Apache Jena Fuseki",
      "Mapping natural language to structured queries with spaCy",
      "Exposing semantic services through FastAPI to a React frontend",
    ],
    architecture: {
      frontend: "React 19 dashboard with query inspection",
      backend: "Python and FastAPI NLP-to-SPARQL service",
      database: "Apache Jena Fuseki triple store with OWL 2 ontology",
      infrastructure: "Protégé for ontology authoring, SPARQL endpoint",
    },
  },
  {
    id: "hackflow",
    title: "HackFlow",
    category: "Web Apps",
    year: "2025",
    description: "Multi-role hackathon platform with secure bookings and ML recommendations.",
    descriptionFr: "Plateforme multi-rôles de hackathons avec réservations sécurisées et recommandations ML.",
    descriptionAr: "منصة هاكاثونات متعددة الأدوار مع حجوزات آمنة وتوصيات ML.",
    detail:
      "A Django 5.2 platform for running hackathons: multi-role accounts, secure workshop bookings, REST APIs and ML-based workshop recommendations built with scikit-learn. Participants can also export their records as PDFs with fpdf2.",
    tags: ["Django", "scikit-learn", "SQLite", "Bootstrap", "REST APIs"],
    stack: [
      "Python",
      "Django",
      "scikit-learn",
      "SQLite",
      "Bootstrap",
      "JavaScript",
      "REST APIs",
      "fpdf2",
    ],
    image: "/assets/projects/hackflow.svg",
    highlights: [
      "Multi-role hackathon workflows",
      "Secure workshop bookings",
      "scikit-learn recommendations",
      "PDF export with fpdf2",
    ],
    challenge:
      "Hackathon participants, organizers and speakers need different views, and popular workshops can be overbooked. Suggesting workshops from interests alone often leads to irrelevant recommendations.",
    solution:
      "Implemented role-separated Django views and atomic booking logic, exposed REST APIs for integrations, and trained a scikit-learn model that recommends workshops from participant interests and past attendance. fpdf2 generates certificates and booking summaries.",
    contribution:
      "Built the Django models and booking flow, implemented the recommendation model, exposed the REST endpoints and created the PDF export utility.",
    workflow: [
      {
        title: "Join with a role",
        detail: "Participant, organizer and speaker accounts see tailored dashboards.",
      },
      {
        title: "Book safely",
        detail: "Atomic Django transactions prevent double bookings on popular workshops.",
      },
      {
        title: "Recommend workshops",
        detail: "scikit-learn ranks sessions from interests and previous attendance.",
      },
      {
        title: "Export the record",
        detail: "fpdf2 produces booking summaries and certificates.",
      },
    ],
    outcome:
      "A complete hackathon back office where bookings stay consistent and recommendations help participants discover relevant sessions.",
    status: "Academic project",
    learnings: [
      "Multi-role application design with Django 5.2",
      "Preventing race conditions in transactional bookings",
      "Training and serving a scikit-learn recommender",
      "Generating PDF documents server-side with fpdf2",
    ],
    architecture: {
      frontend: "Bootstrap 5 templates with JavaScript interactions",
      backend: "Django 5.2, REST APIs, scikit-learn inference",
      database: "SQLite",
      infrastructure: "Python runtime, fpdf2 for PDF generation",
    },
  },
];

/**
 * Mirrors the CV skills section. Every technology used in a project stack must
 * appear here so the clickable filters and the assistant stay consistent.
 */
export const skillGroups: { title: string; items: string[] }[] = [
  {
    title: "Frontend",
    items: [
      "Angular",
      "React",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Bootstrap",
      "Tailwind CSS",
    ],
  },
  {
    title: "Backend",
    items: [
      "Spring Boot",
      "NestJS",
      "Express.js",
      "FastAPI",
      "Django",
      "Laravel",
      ".NET",
      "REST APIs",
      "Kafka",
      "RabbitMQ",
      "Stripe",
      "fpdf2",
    ],
  },
  {
    title: "Databases",
    items: [
      "MongoDB",
      "MongoDB Atlas",
      "MySQL",
      "PostgreSQL",
      "SQLite",
      "ChromaDB",
      "Apache Jena Fuseki",
    ],
  },
  {
    title: "AI & Data",
    items: [
      "Python",
      "Machine Learning",
      "XGBoost",
      "SHAP",
      "YOLOv8",
      "Computer Vision",
      "OCR",
      "PaddleOCR",
      "RAG",
      "Ollama",
      "Groq API",
      "scikit-learn",
      "spaCy",
      "Protégé",
      "OWL 2",
      "SPARQL",
    ],
  },
  {
    title: "DevOps & Cloud",
    items: [
      "Git",
      "GitHub",
      "Docker",
      "Docker Compose",
      "GitHub Actions",
      "CI/CD",
      "Linux",
      "Kubernetes",
      "AWS",
    ],
  },
  {
    title: "Security & Architecture",
    items: ["OAuth 2.0 / OIDC", "JWT", "Keycloak", "RBAC", "Argon2id", "Microservices"],
  },
  {
    title: "Methodologies",
    items: ["Agile", "Scrum", "Object-Oriented Programming"],
  },
  {
    title: "Languages",
    items: ["Arabic — Native", "English — Intermediate", "French — Intermediate"],
  },
];

export const experience = [
  {
    role: "Engineering Internship · Full-Stack & AI Development",
    company: "Excellia Solutions",
    period: "07/2026 — 09/2026",
    detail:
      "Developed a banking platform on a microservices architecture: 15 Spring Boot services and 3 Python/FastAPI AI services. Integrated PaddleOCR, XGBoost/SHAP credit risk scoring and an AI assistant combining RAG and tool calling. Contributed to Keycloak security (OAuth 2.0/OIDC, JWT, RBAC), Kafka messaging, a React frontend and Docker Compose.",
    highlights: ["Spring Boot", "FastAPI", "Keycloak", "Kafka", "React", "Docker Compose"],
    tag: "Recent",
  },
  {
    role: "Summer Internship · Full-Stack Development",
    company: "IRONHoster Academy",
    period: "07/2025 — 09/2025",
    detail:
      "Developed web applications using Angular and Spring Boot. Designed RESTful APIs, integrated database operations and collaborated on scalable application architecture and deployment workflows.",
    highlights: ["Angular", "Spring Boot", "REST APIs", "Databases"],
    tag: "Internship",
  },
  {
    role: "Summer Internship · Web Development",
    company: "9antra.tn — The Bridge",
    period: "07/2024 — 09/2024",
    detail:
      "Built responsive web interfaces with React.js and developed backend services with Express.js while participating in practical projects and collaborative development activities.",
    highlights: ["React.js", "Express.js", "Responsive UI"],
    tag: "Internship",
  },
  {
    role: "Summer Internship · Networks & Telecommunications",
    company: "Network infrastructure",
    period: "07/2022 — 08/2022",
    detail:
      "Introduction to network infrastructure and telecommunications systems. Configured networking equipment and practiced troubleshooting basics.",
    highlights: ["Networking", "Telecom", "Troubleshooting"],
    tag: "Internship",
  },
] as const;

export const education = {
  degree: "Software Engineering Degree",
  school: "ESPRIT — Private Higher School of Engineering and Technology",
  period: "09/2022 — 2027 (expected)",
  detail:
    "Full-stack development, software engineering and artificial intelligence, in Tunis, Tunisia.",
} as const;

export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  year: string;
  mark: string;
  link?: string;
};

/** Only CV-backed items: no invented certifications. */
export const certificates: Certificate[] = [
  {
    id: "hedera-hcda",
    title: "Hedera Certified Developer Associate",
    issuer: "Hedera",
    year: "Certified",
    mark: "HCDA",
  },
  {
    id: "hedera-hbf",
    title: "Hedera Business Foundation",
    issuer: "Hedera",
    year: "Certified",
    mark: "HBF",
  },
  {
    id: "hedera-hcf",
    title: "Hedera Certified Foundation",
    issuer: "Hedera",
    year: "Certified",
    mark: "HCF",
  },
  {
    id: "aws-cloud-foundations",
    title: "AWS Academy Cloud Foundations",
    issuer: "AWS Academy",
    year: "Certified",
    mark: "AWS",
  },
  {
    id: "cisco-networking",
    title: "Cisco Networking Academy",
    issuer: "Cisco",
    year: "Certified",
    mark: "CN",
  },
  {
    id: "english",
    title: "Professional English Training",
    issuer: "Wall Street English",
    year: "Certified",
    mark: "WSE",
  },
];

/** True only when a real URL has been provided (placeholders are ignored). */
export const hasRealLink = (link?: string) => Boolean(link && !link.startsWith("{{"));

export const signals: { id: string; section: string; fact: string }[] = [
  {
    id: "about",
    section: "About",
    fact: "Signal 1/5 · Ghada interned on a banking platform with 15 Spring Boot services and 3 AI services.",
  },
  {
    id: "skills",
    section: "Skills",
    fact: "Signal 2/5 · RAG, tool calling and computer vision are part of her everyday build kit, not just buzzwords.",
  },
  {
    id: "projects",
    section: "Projects",
    fact: "Signal 3/5 · SkinBeauty combines Keycloak, Stripe payments and an Ollama RAG chatbot in a microservices platform.",
  },
  {
    id: "certificates",
    section: "Certificates",
    fact: "Signal 4/5 · Hedera HCDA/HBF/HCF, AWS Cloud Foundations, Cisco Networking and professional English training back the CV.",
  },
  {
    id: "contact",
    section: "Contact",
    fact: "Signal 5/5 · All signals found! Ask Nova about Ghada to unlock the full briefing.",
  },
];
