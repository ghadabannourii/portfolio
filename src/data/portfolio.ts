import aiAssistant from "@/assets/ai-assistant.png";
import portrait from "@/assets/ghada-portrait.webp";
import banner from "@/assets/ghada-banner.webp";
import bankingPlatformImg from "@/assets/banking_platform.png";
import skinbeautyImg from "@/assets/skinbeauty.png";
import smartsiteImg from "@/assets/smartsite.png";
import techhubImg from "@/assets/techHub.png";
import aquasecureImg from "@/assets/aquasecure.png";
import solarxImg from "@/assets/solarx.png";
import hackflowImg from "@/assets/hackflow.png";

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
  summaryEn:
    "I build intelligent, scalable web applications — from Spring Boot microservices and Keycloak security to RAG assistants and computer vision. I'm looking for a final-year internship (PFE) in 2027.",
  summaryAr:
    "أبني تطبيقات ويب ذكية وقابلة للتوسع — من الخدمات المصغرة Spring Boot وأمان Keycloak إلى مساعدي RAG والرؤية الحاسوبية. أبحث عن تدريب نهاية الدراسة (PFE) لعام 2027.",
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
  focusFr: [
    "Développement Web",
    "Microservices",
    "IA & Apprentissage automatique",
    "LLM & RAG",
  ] as const,
  focusAr: ["تطوير الويب", "الخدمات المصغرة", "الذكاء الاصطناعي وتعلم الآلة", "LLM & RAG"] as const,
  traits: ["Problem Solver", "Fast Learner", "Team Player", "Dream Big"] as const,
  traitsFr: [
    "Résolveuse de problèmes",
    "Apprend très vite",
    "Esprit d'équipe",
    "Grande rêveuse",
  ] as const,
  traitsAr: ["حلّازة للمشكلات", "تتعلم بسرعة", "روح الفريق", "تحلم بمقصود عظيم"] as const,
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
  /**
   * Natural-language aliases used by the assistant: how a visitor would actually
   * ask about this project ("le projet bancaire", "المنصة المصرفية"). Matched
   * after the id/title, so they never hijack another project's question.
   */
  aliases?: string[];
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
 * Seven projects: the six listed in the CV plus the Excellia Solutions banking
 * platform built during the 2026 summer internship. Years are indicative where
 * the CV does not specify a date — correct them here if needed, everything else
 * updates with it.
 */
export const projects: Project[] = [
  {
    id: "banking-platform",
    title: "Digital Banking Platform",
    category: "Full Stack",
    year: "2026",
    description:
      "Microservices banking platform with 15 Spring Boot services, 3 AI services and 22 orchestrated Docker containers.",
    descriptionFr:
      "Plateforme bancaire en microservices avec 15 services Spring Boot, 3 services IA et 22 conteneurs Docker orchestrés.",
    descriptionAr:
      "منصة مصرفية تعتمد على الخدمات المصغرة مع 15 خدمة Spring Boot و3 خدمات ذكاء اصطناعي و22 حاوية Docker.",
    detail:
      "A modern digital banking platform built on a microservices architecture with integrated AI. Three distinct spaces — Client, Agent and Admin — with automatic OCR document processing, ML credit scoring and an intelligent chatbot.",
    detailFr:
      "Plateforme bancaire digitale moderne basée sur une architecture microservices avec intelligence artificielle intégrée. Trois espaces distincts (Client, Agent, Admin) avec OCR automatique, notation de crédit par apprentissage automatique et assistant conversationnel intelligent.",
    detailAr:
      "منصة مصرفية رقمية حديثة مبنية على بنية خدمات مصغرة مع ذكاء اصطناعي مدمج. ثلاثة فضاءات متميزة (عميل، وسيط، مسؤول) مع معالجة OCR تلقائية وتصنييم ائتماني ML ومحادثة ذكية.",
    tags: ["Spring Boot", "Kafka", "Keycloak", "React", "XGBoost", "RAG", "Docker"],
    stack: [
      "Java",
      "Spring Boot",
      "Kafka",
      "Keycloak",
      "React",
      "TypeScript",
      "Python",
      "FastAPI",
      "XGBoost",
      "SHAP",
      "LangChain",
      "RAG",
      "PaddleOCR",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "MinIO",
      "Docker Compose",
      "JWT",
      "OAuth 2.0 / OIDC",
      "RBAC",
      "Microservices",
    ],
    image: bankingPlatformImg,
    aliases: [
      "bancaire",
      "plateforme bancaire",
      "projet bancaire",
      "digital banking",
      "banking",
      "bank",
      "fintech",
      "kyc",
      "ocr",
      "scoring",
      "scoring crédit",
      "xgboost",
      "virement",
      "excellia",
      "المنصة المصرفية",
      "المشروع البنكي",
      "البنكي",
      "المصرفية",
    ],
    highlights: [
      "15 microservices + 3 AI services",
      "22 Docker containers orchestrated",
      "OCR, credit scoring and RAG chatbot",
      "Keycloak OAuth2/OIDC behind an API Gateway",
    ],
    highlightsFr: [
      "15 microservices + 3 services IA",
      "22 conteneurs Docker orchestrés",
      "OCR, notation de crédit et assistant RAG",
      "Keycloak OAuth2/OIDC derrière une passerelle API",
    ],
    highlightsAr: [
      "15 خدمة مصغرة + 3 خدمات ذكاء اصطناعي",
      "22 حاوية Docker منسقة",
      "OCR وتصنييم ائتماني ومحادثة RAG",
      "Keycloak OAuth2/OIDC خلف بوابة API",
    ],
    challenge:
      "Orchestrating 22 Docker containers with complex inter-service dependencies; keeping distributed transactions consistent between microservices; making AI decisions explainable for agents; and securing 15 microservices through a centralized API Gateway.",
    challengeFr:
      "Orchestrer 22 conteneurs Docker avec des dépendances complexes ; gérer les transactions distribuées entre microservices ; rendre les décisions IA explicables pour les agents ; sécuriser 15 microservices via une passerelle API centralisée.",
    challengeAr:
      "تنسيق 22 حاوية Docker مع تبعيات معقدة بين الخدمات؛ ضمان اتساق المعاملات الموزعة بين الخدمات المصغرة؛ جعل قرارات الذكاء الاصطناعي قابلة للتفسير للوكلاء؛ وتأمين 15 خدمة عبر بوابة API مركزية.",
    solution:
      "15 microservices talking over REST for synchronous calls and Kafka for asynchronous events. The AI layer adds multilingual OCR (PaddleOCR FR/EN/AR), XGBoost credit scoring explained with SHAP and a RAG chatbot (LangChain + Llama 3.1 + ChromaDB) with 46 differentiated tools. Security runs through Keycloak OAuth2/OIDC, RS256 JWT, hierarchical RBAC and a MongoDB audit trail.",
    solutionFr:
      "15 microservices communiquant via REST (synchrone) et Kafka (asynchrone). La couche IA ajoute l'OCR multilingue (PaddleOCR FR/EN/AR), la notation de crédit XGBoost avec explicabilité SHAP et un assistant RAG (LangChain + Llama 3.1 + ChromaDB) avec 46 outils différenciés. La sécurité passe par Keycloak OAuth2/OIDC, JWT RS256, un RBAC hiérarchique et un journal d'audit MongoDB.",
    solutionAr:
      "15 خدمة مصغرة تتواصل عبر REST للمزامنة وKafka للأحداث غير المتزامنة. تضيف طبقة الذكاء الاصطناعي معالجة OCR متعددة اللغات (PaddleOCR FR/EN/AR) وتصنييمائتماني XGBoost مع تفسير SHAP ومحادثة RAG (LangChain + Llama 3.1 + ChromaDB) مع 46 أداة متمايزة. وتمر الأمان عبر Keycloak OAuth2/OIDC وJWT RS256 وRBAC هرمي وسجل تدقيق في MongoDB.",
    contribution:
      "Backend: 15 Spring Boot microservices and 3 Python AI services (OCR, Scoring, Chatbot). Frontend: React 19 application with 40+ routes and optimistic state handling. DevOps: Docker orchestration of 22 containers with PostgreSQL, MongoDB, Kafka and Redis.",
    contributionFr:
      "Côté serveur : 15 microservices Spring Boot + 3 services IA Python (OCR, notation, assistant conversationnel). Interface : application React 19 avec 40+ routes et gestion d'état optimiste. DevOps : orchestration Docker de 22 conteneurs avec PostgreSQL, MongoDB, Kafka, Redis.",
    contributionAr:
      "الخلفية: 15 خدمة Spring Boot و3 خدمات ذكاء اصطناعي بـPython (OCR، التقييم، المحادثة). الواجهة: تطبيق React 19 مع أكثر من 40 مساراً ومعالجة حالة تفاؤلية. DevOps: تنسيق Docker لـ22 حاوية مع PostgreSQL وMongoDB وKafka وRedis.",
    workflow: [
      {
        title: "Authenticate",
        detail:
          "Keycloak issues the JWT, then the role decides between the Client, Agent and Admin spaces.",
      },
      {
        title: "Call a service",
        detail: "React → API Gateway → JWT validation → microservice → database.",
      },
      {
        title: "Publish Kafka events",
        detail:
          'A transfer hits the "transactions" topic and triggers notification, audit and analytics.',
      },
      {
        title: "Process documents with OCR",
        detail: "Upload → MinIO → OCR service → extraction → validation → Kafka.",
      },
      {
        title: "Score a credit request",
        detail: "Request → feature computation → XGBoost → score + SHAP → decision.",
      },
    ],
    workflowFr: [
      {
        title: "S'authentifier",
        detail: "Keycloak délivre le JWT, puis le rôle décide de l'espace Client, Agent ou Admin.",
      },
      {
        title: "Appeler un service",
        detail: "React → passerelle API → validation JWT → microservice → base de données.",
      },
      {
        title: "Publier les événements Kafka",
        detail:
          'Un virement part sur le sujet "transactions" et déclenche notification, audit et analyses.',
      },
      {
        title: "Traiter les documents en OCR",
        detail: "Envoi → MinIO → service OCR → extraction → validation → Kafka.",
      },
      {
        title: "Noter une demande de crédit",
        detail: "Demande → calcul des caractéristiques → XGBoost → note + SHAP → décision.",
      },
    ],
    workflowAr: [
      {
        title: "المصادقة",
        detail: "يصدر Keycloak رمز JWT، ثم يحدد الدور الفضاء بين العميل والوسيط والمسؤول.",
      },
      {
        title: "استدعاء خدمة",
        detail: "React → بوابة API → التحقق من JWT → خدمة مصغرة → قاعدة بيانات.",
      },
      {
        title: "نشر أحداث Kafka",
        detail: 'ينتقل التحويل إلى موضوع "transactions" ويشغل الإشعار والتدقيق والتحليلات.',
      },
      {
        title: "معالجة الوثائق بـOCR",
        detail: "رفع → MinIO → خدمة OCR → استخراج → تحقق → Kafka.",
      },
      {
        title: "تقييم طلب قرض",
        detail: "طلب → حساب الخصائص → XGBoost → نقاط + SHAP → قرار.",
      },
    ],
    outcome:
      "15 microservices and 3 AI services operational, 22 containers orchestrated, 40+ frontend routes and 293 validated tests. KYC processing time cut by 80% thanks to OCR, and credit accuracy improved by 60% with ML.",
    outcomeFr:
      "15 microservices + 3 services IA opérationnels, 22 conteneurs orchestrés, 40+ routes de l'interface et 293 tests validés. Réduction de 80% du temps de traitement KYC (OCR) et amélioration de 60% de la précision crédit grâce à l'apprentissage automatique.",
    outcomeAr:
      "15 خدمة مصغرة و3 خدمات ذكاء اصطناعي عاملة، و22 حاوية منسقة، وأكثر من 40 مساراً في الواجهة و293 اختباراً معتمداً. تقليص زمن معالجة KYC بنسبة 80% بفضل OCR وتحسين دقة الائتمان بنسبة 60% مع ML.",
    status: "Summer internship completed · Excellia Solutions · July–September 2026",
    statusFr: "Stage d'été terminé · Excellia Solutions · Juillet–Septembre 2026",
    statusAr: "اكتمل التدريب الصيفي · Excellia Solutions · يوليو–سبتمبر 2026",
    learnings: [
      "Designing scalable, event-driven microservice architectures",
      "Integrating ML models with explainability (SHAP)",
      "Multi-layer security with Keycloak and an API Gateway",
      "Complex Docker orchestration with healthchecks",
      "Running a full-stack project autonomously",
    ],
    learningsFr: [
      "Architecture microservices scalable et pilotée par les événements",
      "Intégration de modèles d'apprentissage automatique avec explicabilité (SHAP)",
      "Sécurité multi-couches avec Keycloak et passerelle API",
      "Orchestration Docker complexe avec vérifications de santé",
      "Gestion autonome d'un projet complet",
    ],
    learningsAr: [
      "تصميم بنية خدمات مصغرة قابلة للتوسع وتعتمد على الأحداث",
      "دمج نماذج التعلم الآلي مع إمكانية التفسير (SHAP)",
      "أمان متعدد الطبقات مع Keycloak وبوابة API",
      "تنسيق Docker معقد مع فحوصات الصحة",
      "إدارة مشروع متكامل من البداية إلى النهاية باستقلالية",
    ],
    architecture: {
      frontend: "React 19 + TypeScript, 40+ routes, optimistic state handling",
      backend:
        "15 Spring Boot 3.5 microservices + 3 Python/FastAPI AI services behind Spring Cloud Gateway",
      database: "PostgreSQL, MongoDB, Redis, MinIO and the Kafka event bus (20+ topics)",
      infrastructure:
        "22 Docker containers with healthchecks, Keycloak OAuth2/OIDC, MongoDB audit trail",
    },
    architectureFr: {
      frontend: "React 19 + TypeScript, 40+ routes, gestion d'état optimiste",
      backend:
        "15 microservices Spring Boot 3.5 + 3 services IA Python/FastAPI derrière Spring Cloud Gateway",
      database: "PostgreSQL, MongoDB, Redis, MinIO et le bus d'événements Kafka (20+ sujets)",
      infrastructure:
        "22 conteneurs Docker avec vérifications de santé, Keycloak OAuth2/OIDC, journal d'audit MongoDB",
    },
    architectureAr: {
      frontend: "React 19 + TypeScript، أكثر من 40 مساراً، معالجة حالة تفاؤلية",
      backend:
        "15 خدمة Spring Boot 3.5 + 3 خدمات ذكاء اصطناعي Python/FastAPI خلف Spring Cloud Gateway",
      database: "PostgreSQL وMongoDB وRedis وMinIO وناقل أحداث Kafka (أكثر من 20 موضوعاً)",
      infrastructure: "22 حاوية Docker مع فحوصات الصحة، Keycloak OAuth2/OIDC، سجل تدقيق MongoDB",
    },
  },
  {
    id: "skinbeauty",
    title: "SkinBeauty",
    category: "Full Stack",
    year: "2026",
    description: "AI-powered skincare platform with a RAG chatbot and personalized routines.",
    descriptionFr:
      "Plateforme de soins de la peau alimentée par l'IA avec un assistant RAG et des routines personnalisées.",
    descriptionAr: "منصة عناية بالبشرة مدعومة بالذكاء الاصطناعي مع مساعد RAG وروتينات مخصصة.",
    detail:
      "A microservices skincare platform built with Spring Boot and NestJS services, a React frontend and a FastAPI AI layer. It combines OAuth 2.0 authentication with Keycloak, Stripe payments, an Ollama-backed RAG chatbot and personalized routine recommendations.",
    detailFr:
      "Une plateforme de soins de la peau en microservices construite avec des services Spring Boot et NestJS, une interface React et une couche IA FastAPI. Elle combine l'authentification OAuth 2.0 avec Keycloak, les paiements Stripe, un assistant conversationnel RAG alimenté par Ollama et des recommandations de routines personnalisées.",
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
    image: skinbeautyImg,
    aliases: [
      "skin beauty",
      "skincare",
      "skin care",
      "soin de la peau",
      "soins",
      "peau",
      "beauté",
      "العناية بالبشرة",
      "البشرة",
    ],
    highlights: [
      "OAuth 2.0 / OIDC with Keycloak",
      "Stripe checkout and webhooks",
      "RAG chatbot with Ollama",
      "Personalized skincare routines",
    ],
    highlightsFr: [
      "OAuth 2.0 / OIDC avec Keycloak",
      "Paiement Stripe et webhooks",
      "Assistant RAG avec Ollama",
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
        detail:
          "Stripe confirme la commande et les événements RabbitMQ maintiennent les autres services synchronisés.",
      },
    ],
    workflowAr: [
      {
        title: "المصادقة مع Keycloak",
        detail: "يتم التحقق من رموز OAuth 2.0/OIDC عند بوابة API ونشرها إلى الخدمات.",
      },
      {
        title: "تقديم تجربة المنتج",
        detail:
          "React يعرض الكتالوج ومنشئ الروتين والدفع بينما Spring Boot وNestJS يعرضان API المجال.",
      },
      {
        title: "استشارة مساعد RAG",
        detail: "FastAPI يسترجع محتوى العناية بالبشرة ذي الصلة ثم Ollama يولد إجابة مؤسسة.",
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
    detailFr:
      "Une plateforme complète prête pour l'IA pour les projets de construction, les achats, l'inventaire et les incidents QHSE. Elle inclut des tableaux de bord multi-rôles, une authentification sécurisée avec JWT, 2FA OTP, reCAPTCHA et protection contre les attaques par force brute, plus un RBAC granulaire sur 25 modules NestJS.",
    detailAr:
      "منصة متكاملة جاهزة للذكاء الاصطناعي لمشاريع البناء والمشتريات والمخزون وحوادث QHSE. تتضمن لوحات متعددة الأدوار ومصادقة آمنة مع JWT و2FA OTP وreCAPTCHA وحماية ضد الهجمات القوية وRBAC دقيق عبر 25 وحدة NestJS.",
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
    image: smartsiteImg,
    aliases: [
      "smart site",
      "construction",
      "chantier",
      "procurement",
      "achats",
      "inventaire",
      "qhse",
      "مشاريع البناء",
      "المشتريات",
      "المخزون",
    ],
    highlights: [
      "25 NestJS modules",
      "7 roles · 54 permissions",
      "JWT, 2FA OTP and reCAPTCHA",
      "GitHub Actions CI/CD",
    ],
    highlightsFr: [
      "25 modules NestJS",
      "7 rôles · 54 permissions",
      "JWT, 2FA OTP et reCAPTCHA",
      "CI/CD avec GitHub Actions",
    ],
    highlightsAr: [
      "25 وحدة NestJS",
      "7 أدوار · 54 صلاحية",
      "JWT و2FA OTP وreCAPTCHA",
      "CI/CD مع GitHub Actions",
    ],
    challenge:
      "A construction platform serves very different profiles — site managers, procurement, QHSE, finance — who must see only what concerns them. The security model had to cover password hashing, one-time codes, bot protection and repeated-login attempts without making the daily workflow painful.",
    challengeFr:
      "Une plateforme de construction sert des profils très différents — chefs de chantier, achats, QHSE, finance — qui ne doivent voir que ce qui les concerne. Le modèle de sécurité devait couvrir le hachage des mots de passe, les codes à usage unique, la protection contre les bots et les tentatives de connexion répétées sans rendre le flux de travail quotidien pénible.",
    challengeAr:
      "منصة البناء تخدم ملفات شخصية مختلفة جداً — مديرو المواقع والمشتريات وQHSE والمالية — الذين يجب أن يروا فقط ما يخصهم. كان يجب على نموذج الأمان تغطية تجزئة كلمات المرور والرموز لمرة واحدة والحماية من البوتات ومحاولات تسجيل الدخول المتكررة دون جعل سير العمل اليومي مؤلماً.",
    solution:
      "Modelled the domain into 25 NestJS modules with a centralized RBAC matrix of 7 roles and 54 permissions. Authentication combines JWT access tokens, Argon2id password hashing, 2FA OTP, reCAPTCHA and brute-force rate limiting. A typed React 18/TypeScript frontend consumes the APIs and exposes role-aware dashboards.",
    solutionFr:
      "Modélisé le domaine en 25 modules NestJS avec une matrice RBAC centralisée de 7 rôles et 54 permissions. L'authentification combine des jetons d'accès JWT, le hachage de mots de passe Argon2id, 2FA OTP, reCAPTCHA et limitation du taux de force brute. Une interface React 18/TypeScript typée consomme les API et expose des tableaux de bord sensibles aux rôles.",
    solutionAr:
      "نمذجة المجال إلى 25 وحدة NestJS مع مصفوفة RBAC مركزية من 7 أدوار و54 صلاحية. تجمع المصادقة بين رموز وصول JWT وتجزئة كلمات المرور Argon2id و2FA OTP وreCAPTCHA وتحديد معدل الهجوم بالقوة. واجهة React 18/TypeScript مكتوبة تستهلك API وتعرض لوحات حساسة للأدوار.",
    contribution:
      "Designed the permission matrix and module decomposition, implemented the authentication and 2FA flows on the NestJS side, built the multi-role React dashboards and added Docker + GitHub Actions pipelines.",
    contributionFr:
      "Conçu la matrice de permissions et la décomposition des modules, implémenté les flux d'authentification et 2FA côté NestJS, construit les tableaux de bord React multi-rôles et ajouté les chaînes d'intégration Docker + GitHub Actions.",
    contributionAr:
      "صممت مصفوفة الصلاحيات وتفكيك الوحدات ونفذت تدفقات المصادقة و2FA على جانب NestJS وبنيت لوحات React متعددة الأدوار وأضفت خطوط Docker + GitHub Actions.",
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
    workflowFr: [
      {
        title: "Modéliser le domaine",
        detail:
          "Les projets, achats, inventaire et incidents QHSE deviennent des modules NestJS isolés.",
      },
      {
        title: "Verrouiller les portes",
        detail:
          "Argon2id, JWT, 2FA OTP, reCAPTCHA et protection contre la force brute gardent chaque point d'entrée.",
      },
      {
        title: "Appliquer la matrice RBAC",
        detail:
          "7 rôles et 54 permissions décident de ce que chaque tableau de bord et chaque point de terminaison peuvent faire.",
      },
      {
        title: "Livrer en continu",
        detail:
          "Les images Docker et GitHub Actions maintiennent les compilations reproductibles du commit au déploiement.",
      },
    ],
    workflowAr: [
      {
        title: "نمذجة المجال",
        detail: "المشاريع والمشتريات والمخزون وحوادث QHSE تصبح وحدات NestJS معزولة.",
      },
      {
        title: "إقفال الأبواب",
        detail: "Argon2id وJWT و2FA OTP وreCAPTCHA والحماية من القوة الغاشمة تحرس كل نقطة دخول.",
      },
      {
        title: "تطبيق مصفوفة RBAC",
        detail: "7 أدوار و54 صلاحية تقرر ما يمكن لكل لوحة وendpoint القيام به.",
      },
      {
        title: "الشحن المستمر",
        detail: "صور Docker وGitHub Actions تحافظ على بناءات قابلة للتكرار من الالتزام إلى النشر.",
      },
    ],
    outcome:
      "A single platform where each construction stakeholder gets a tailored workspace and every sensitive action is gated by an explicit permission.",
    outcomeFr:
      "Une plateforme unique où chaque acteur de la construction obtient un espace de travail sur mesure et chaque action sensible est contrôlée par une permission explicite.",
    outcomeAr:
      "منصة واحدة حيث يحصل كل صاحب مصلحة في البناء على مساحة عمل مخصصة وكل إجراء حساس محمي بإذن صريح.",
    status: "Academic project",
    statusFr: "Projet académique",
    statusAr: "مشروع أكاديمي",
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
    descriptionFr:
      "Plateforme d'apprentissage en ligne avec cours, quiz, certificats et un assistant RAG.",
    descriptionAr: "منصة تعلم إلكتروني مع دورات واختبارات وشهادات ومساعد RAG.",
    detail:
      "An e-learning management platform built with Angular, NestJS and MongoDB Atlas. Beyond course management, quizzes and certificates, it ships an AI assistant that combines RAG over ChromaDB with Ollama and platform analytics to answer learner questions.",
    detailFr:
      "Une plateforme de gestion d'apprentissage en ligne construite avec Angular, NestJS et MongoDB Atlas. Au-delà de la gestion des cours, des quiz et des certificats, elle inclut un assistant IA qui combine RAG sur ChromaDB avec Ollama et les analyses de la plateforme pour répondre aux questions des apprenants.",
    detailAr:
      "منصة إدارة تعلم إلكتروني مبنية على Angular وNestJS وMongoDB Atlas. بالإضافة إلى إدارة الدورات والاختبارات والشهادات، تتضمن مساعد ذكاء اصطناعي يجمع RAG على ChromaDB مع Ollama وتحليلات المنصة للإجابة على أسئلة المتعلمين.",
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
    image: techhubImg,
    aliases: [
      "tech hub",
      "e-learning",
      "elearning",
      "apprentissage",
      "cours en ligne",
      "cours",
      "quiz",
      "lms",
      "التعلم الإلكتروني",
      "الدورات",
      "دورة",
    ],
    highlights: [
      "Course, quiz and certificate workflows",
      "RAG assistant over ChromaDB",
      "Ollama generation with local models",
      "Analytics-aware answers",
    ],
    highlightsFr: [
      "Flux de cours, quiz et certificats",
      "Assistant RAG sur ChromaDB",
      "Génération Ollama avec modèles locaux",
      "Réponses basées sur les analyses",
    ],
    highlightsAr: [
      "سير عمل الدورات والاختبارات والشهادات",
      "مساعد RAG على ChromaDB",
      "توليد Ollama بنماذج محلية",
      "إجابات مدعومة بالتحليلات",
    ],
    challenge:
      "Learners ask the same questions about courses and deadlines, but answers live across lessons, quizzes and progress records. A generic chatbot would invent policies, so the assistant had to stay grounded in the platform's own content and data.",
    challengeFr:
      "Les apprenants posent les mêmes questions sur les cours et les délais, mais les réponses se trouvent dans les leçons, les quiz et les dossiers de progression. Un assistant conversationnel générique inventerait des politiques, donc l'assistant devait rester ancré dans le contenu propre de la plateforme et ses données.",
    challengeAr:
      "يطرح المتعلمون نفس الأسئلة حول الدورات والمواعيد النهائية، لكن الإجابات موجودة عبر الدروس والاختبارات وسجلات التقدم. روبوت محادثة عام سيخترع سياسات، لذا كان يجب على المساعد أن يبقى مؤسساً على محتوى المنصة وبياناتها الخاصة.",
    solution:
      "Indexed course material in ChromaDB and connected a Python/FastAPI service that retrieves the relevant chunks before sending them with the question to Ollama. The NestJS API adds course, quiz and analytics context, while Angular exposes the assistant inside the learning flow.",
    solutionFr:
      "Indexé le matériel de cours dans ChromaDB et connecté un service Python/FastAPI qui récupère les morceaux pertinents avant de les envoyer avec la question à Ollama. L'API NestJS ajoute le contexte des cours, quiz et analyses, tandis qu'Angular expose l'assistant dans le flux d'apprentissage.",
    solutionAr:
      "فهرست مواد الدورة في ChromaDB وربطت خدمة Python/FastAPI التي تسترجع القطع ذات الصلة قبل إرسالها مع السؤال إلى Ollama. تضيف API NestJS سياق الدورات والاختبارات والتحليلات، بينما Angular يعرض المساعد داخل تدفق التعلم.",
    contribution:
      "Built the RAG ingestion and retrieval service, connected ChromaDB and Ollama, linked the assistant to course analytics through NestJS, and integrated the chat experience into the Angular frontend.",
    contributionFr:
      "Construit le service d'ingestion et de récupération RAG, connecté ChromaDB et Ollama, lié l'assistant aux analyses de cours via NestJS, et intégré la conversation dans l'interface Angular.",
    contributionAr:
      "بنيت خدمة الاستيعاب والاسترجاع RAG وربطت ChromaDB وOllama وربطت المساعد بتحليلات الدورة عبر NestJS ودمجت تجربة الدردشة في واجهة Angular.",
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
    workflowFr: [
      {
        title: "Indexer le catalogue",
        detail: "Les leçons et ressources sont découpées et intégrées dans ChromaDB.",
      },
      {
        title: "Récupérer le contexte fondé",
        detail:
          "Une question d'apprenant extrait le matériel de cours correspondant avant la génération.",
      },
      {
        title: "Ajouter les signaux de la plateforme",
        detail:
          "NestJS fournit les quiz, la progression et les analyses afin que la réponse corresponde à la situation de l'apprenant.",
      },
      {
        title: "Répondre avec Ollama",
        detail: "FastAPI diffuse une réponse fondée dans l'interface Angular.",
      },
    ],
    workflowAr: [
      {
        title: "فهرسة الكتالوج",
        detail: "يتم تقسيم الدروس والموارد ودمجها في ChromaDB.",
      },
      {
        title: "استرجاع السياق المؤسس",
        detail: "سؤال المتعلم يسحب مادة الدورة المطابقة قبل التوليد.",
      },
      {
        title: "إضافة إشارات المنصة",
        detail: "NestJS يوفر الاختبارات والتقدم والتحليلات حتى تناسب الإجابة وضع المتعلم.",
      },
      {
        title: "الإجابة مع Ollama",
        detail: "FastAPI يبث إجابة مؤسسة مرة أخرى إلى واجهة Angular.",
      },
    ],
    outcome:
      "A learning platform where the assistant answers from real course material and learner progress instead of generic internet knowledge.",
    outcomeFr:
      "Une plateforme d'apprentissage où l'assistant répond à partir du matériel de cours réel et de la progression de l'apprenant au lieu de connaissances Internet génériques.",
    outcomeAr:
      "منصة تعلم حيث يجيب المساعد من مواد الدورة الحقيقية وتقدم المتعلم بدلاً من المعرفة العامة على الإنترنت.",
    status: "Academic project · assistant preview shown",
    statusFr: "Projet académique · aperçu de l'assistant disponible",
    statusAr: "مشروع أكاديمي · معاينة المساعد متاحة",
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
    descriptionFr:
      "Surveillance du réseau national de l'eau avec financement de projets et un assistant IA.",
    descriptionAr: "مراقبة شبكة المياه الوطنية مع تمويل المشاريع ومساعد ذكي.",
    detail:
      "A Laravel 12 and MySQL platform for monitoring the national water network. I developed the project and financing management module and an AI assistant using RAG, tool calling and RBAC, with a Groq API model behind a Tailwind CSS interface.",
    detailFr:
      "Une plateforme Laravel 12 et MySQL pour surveiller le réseau national de l'eau. J'ai développé le module de gestion de projet et de financement et un assistant IA utilisant RAG, appel d'outils et RBAC, avec un modèle Groq API derrière une interface Tailwind CSS.",
    detailAr:
      "منصة Laravel 12 وMySQL لمراقبة شبكة المياه الوطنية. طورت وحدة إدارة المشاريع والتمويل ومساعد ذكاء اصطناعي باستخدام RAG واستدعاء الأدوات وRBAC، مع نموذج Groq API خلف واجهة Tailwind CSS.",
    tags: ["Laravel", "MySQL", "Tailwind CSS", "Groq API", "RAG", "RBAC"],
    stack: ["Laravel", "MySQL", "Tailwind CSS", "Groq API", "RAG", "RBAC", "Docker"],
    image: aquasecureImg,
    aliases: [
      "aqua secure",
      "réseau de l'eau",
      "reseau de l eau",
      "eau",
      "water",
      "financement",
      "surveillance de l'eau",
      "شبكة المياه",
      "المياه",
      "التمويل",
    ],
    highlights: [
      "Project and financing management",
      "RAG + tool calling assistant",
      "Role-based access control",
      "Groq API inference",
    ],
    highlightsFr: [
      "Gestion de projet et financement",
      "Assistant RAG + appel d'outils",
      "Contrôle d'accès basé sur les rôles",
      "Inférence avec Groq API",
    ],
    highlightsAr: [
      "إدارة المشاريع والتمويل",
      "مساعد RAG + استدعاء الأدوات",
      "التحكم في الوصول على أساس الأدوار",
      "الاستدلال مع Groq API",
    ],
    challenge:
      "Water-network projects mix technical reports, budgets and financing plans. Stakeholders need fast answers, but a public-facing assistant must never expose data outside their role or invent figures.",
    challengeFr:
      "Les projets de réseau d'eau mélangent rapports techniques, budgets et plans de financement. Les parties prenantes ont besoin de réponses rapides, mais un assistant public ne doit jamais exposer de données en dehors de leur rôle ou inventer des chiffres.",
    challengeAr:
      "مشاريع شبكة المياه تخلط التقارير الفنية والميزانيات وخطط التمويل. أصحاب المصلحة يحتاجون إلى إجابات سريعة، لكن المساعد العام يجب ألا يعرض أبداً بيانات خارج دورهم أو يخترع أرقاماً.",
    solution:
      "Built the financing module in Laravel 12 with MySQL and strict RBAC, then added an assistant that retrieves authorized documents with RAG and calls validated tools for structured data. Groq supplies fast inference behind the Tailwind CSS dashboard.",
    solutionFr:
      "Construit le module de financement dans Laravel 12 avec MySQL et un RBAC strict, puis ajouté un assistant qui récupère les documents autorisés avec RAG et appelle des outils validés pour les données structurées. Groq fournit une inférence rapide derrière le tableau de bord Tailwind CSS.",
    solutionAr:
      "بنيت وحدة التمويل في Laravel 12 مع MySQL وRBAC صارم، ثم أضفت مساعداً يسترجع المستندات المصرح بها مع RAG ويستدعي أدوات مُتحقق منها للبيانات المنظمة. Groq يوفر استدلالاً سريعاً خلف لوحة Tailwind CSS.",
    contribution:
      "Designed and implemented the project/financing module, defined the RBAC rules for assistant answers, wired the RAG + tool calling flow and integrated the Groq API.",
    contributionFr:
      "Conçu et implémenté le module projet/financement, défini les règles RBAC pour les réponses de l'assistant, configuré le flux RAG + appel d'outils et intégré l'API Groq.",
    contributionAr:
      "صممت ونفذت وحدة المشروع/التمويل وحددت قواعد RBAC لإجابات المساعد وربطت تدفق RAG + استدعاء الأدوات ودمجت Groq API.",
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
    workflowFr: [
      {
        title: "Suivre les projets et budgets",
        detail:
          "Laravel 12 modélise les projets, les plans de financement et leur cycle de vie dans MySQL.",
      },
      {
        title: "Vérifier les permissions",
        detail:
          "RBAC décide quels enregistrements un utilisateur — et donc l'assistant — peut lire.",
      },
      {
        title: "Récupérer et appeler les outils",
        detail:
          "L'assistant récupère les documents et appelle des outils en lecture seule pour les chiffres structurés.",
      },
      {
        title: "Répondre avec Groq",
        detail:
          "Une inférence rapide transforme le contexte fondé en une réponse claire dans le tableau de bord.",
      },
    ],
    workflowAr: [
      {
        title: "تتبع المشاريع والميزانيات",
        detail: "Laravel 12 ينمذج المشاريع وخطط التمويل ودورة حياتها في MySQL.",
      },
      {
        title: "التحقق من الأذونات",
        detail: "RBAC يقرر أي سجلات يمكن للمستخدم — وبالتالي المساعد — قراءتها.",
      },
      {
        title: "استرجاع واستدعاء الأدوات",
        detail: "المساعد يسترجع المستندات ويستدعي أدوات للقراءة فقط للأرقام المنظمة.",
      },
      {
        title: "الاستجابة مع Groq",
        detail: "الاستدلال السريع يحول السياق المؤسس إلى إجابة واضحة في لوحة القيادة.",
      },
    ],
    outcome:
      "A monitoring platform where financing data stays governed by roles while an AI assistant makes complex project information easy to query.",
    outcomeFr:
      "Une plateforme de surveillance où les données de financement restent régies par des rôles tandis qu'un assistant IA rend les informations complexes de projet faciles à interroger.",
    outcomeAr:
      "منصة مراقبة حيث تبقى بيانات التمويل محكومة بالأدوار بينما يجعل المساعد الذكي معلومات المشروع المعقدة سهلة الاستعلام.",
    status: "Academic project",
    statusFr: "Projet académique",
    statusAr: "مشروع أكاديمي",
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
    descriptionFr:
      "Plateforme énergétique sémantique avec une ontologie OWL 2 et des requêtes de langage naturel vers SPARQL.",
    descriptionAr:
      "منصة شبكة طاقة ذكية دلالية مع أنطولوجيا OWL 2 واستعلامات من اللغة الطبيعية إلى SPARQL.",
    detail:
      "A semantic energy platform built with Python, FastAPI and React 19. It models the smart grid with an OWL 2 ontology edited in Protégé, stores knowledge in Apache Jena Fuseki and translates natural-language questions into SPARQL with spaCy.",
    detailFr:
      "Une plateforme énergétique sémantique construite avec Python, FastAPI et React 19. Elle modélise le réseau intelligent avec une ontologie OWL 2 éditée dans Protégé, stocke la connaissance dans Apache Jena Fuseki et traduit les questions en langage naturel en SPARQL avec spaCy.",
    detailAr:
      "منصة طاقة دلالية مبنية على Python وFastAPI وReact 19. تنمذج الشبكة الذكية بأنطولوجيا OWL 2 محررة في Protégé وتخزن المعرفة في Apache Jena Fuseki وتترجم الأسئلة بلغة طبيعية إلى SPARQL مع spaCy.",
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
    image: solarxImg,
    aliases: [
      "solar x",
      "smart grid",
      "réseau électrique",
      "reseau electrique",
      "énergie",
      "energie",
      "ontologie",
      "sparql",
      "الشبكة الذكية",
      "الطاقة",
      "الأنطولوجيا",
    ],
    highlights: [
      "OWL 2 ontology in Protégé",
      "Apache Jena Fuseki triple store",
      "NLP-to-SPARQL query pipeline",
      "React 19 energy dashboard",
    ],
    highlightsFr: [
      "Ontologie OWL 2 dans Protégé",
      "Stockage triple Apache Jena Fuseki",
      "Chaîne de requêtes en langage naturel vers SPARQL",
      "Tableau de bord énergétique React 19",
    ],
    highlightsAr: [
      "أنطولوجيا OWL 2 في Protégé",
      "مخزن ثلاثي Apache Jena Fuseki",
      "خط استعلامات من NLP إلى SPARQL",
      "لوحة طاقة React 19",
    ],
    challenge:
      "Smart-grid data is heterogeneous and highly connected; relational tables lose the meaning of assets, sensors and energy flows. Asking questions in natural language also requires translating vague intent into precise graph queries.",
    challengeFr:
      "Les données de réseau intelligent sont hétérogènes et fortement connectées ; les tables relationnelles perdent le sens des actifs, capteurs et flux d'énergie. Poser des questions en langage naturel nécessite également de traduire une intention vague en requêtes de graphe précises.",
    challengeAr:
      "بيانات الشبكة الذكية غير متجانسة ومتصلة بشكل كبير؛ الجداول العلائقية تفقد معنى الأصول والمستشعرات وتدفقات الطاقة. طرح الأسئلة بلغة طبيعية يتطلب أيضاً ترجمة نية غامضة إلى استعلامات رسم بياني دقيقة.",
    solution:
      "Designed an OWL 2 ontology for the grid, loaded it into Apache Jena Fuseki and built a FastAPI pipeline where spaCy extracts entities and intent before a SPARQL query is generated and executed. React 19 visualizes both the graph results and the generated query.",
    solutionFr:
      "Conçu une ontologie OWL 2 pour le réseau, chargée dans Apache Jena Fuseki et construit une chaîne FastAPI où spaCy extrait les entités et l'intention avant qu'une requête SPARQL soit générée et exécutée. React 19 visualise à la fois les résultats du graphe et la requête générée.",
    solutionAr:
      "صممت أنطولوجيا OWL 2 للشبكة وحملتها في Apache Jena Fuseki وبنيت خط FastAPI حيث spaCy يستخرج الكيانات والنية قبل توليد وتنفيذ استعلام SPARQL. React 19 يصور كلاً من نتائج الرسم البياني والاستعلام المولد.",
    contribution:
      "Modelled the ontology in Protégé, set up the Fuseki endpoint, implemented the NLP-to-SPARQL translation in Python and built the React dashboard that inspects the results.",
    contributionFr:
      "Modélisé l'ontologie dans Protégé, configuré le point de terminaison Fuseki, implémenté la traduction du langage naturel vers SPARQL en Python et construit le tableau de bord React qui inspecte les résultats.",
    contributionAr:
      "نمذجت الأنطولوجيا في Protégé وأعددت نقطة نهاية Fuseki ونفذت ترجمة NLP إلى SPARQL في Python وبنيت لوحة React التي تفحص النتائج.",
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
    workflowFr: [
      {
        title: "Modéliser le réseau",
        detail: "Protégé définit les classes, relations et contraintes en OWL 2.",
      },
      {
        title: "Stocker le graphe de connaissances",
        detail: "Apache Jena Fuseki expose l'ontologie et les instances via SPARQL.",
      },
      {
        title: "Traduire la question",
        detail:
          "spaCy extrait les entités et l'intention, puis FastAPI construit une requête SPARQL.",
      },
      {
        title: "Afficher la réponse",
        detail: "React 19 affiche les résultats avec la requête générée pour la transparence.",
      },
    ],
    workflowAr: [
      {
        title: "نمذجة الشبكة",
        detail: "Protégé يحدد الفئات والعلاقات والقيود في OWL 2.",
      },
      {
        title: "تخزين الرسم البياني المعرفي",
        detail: "Apache Jena Fuseki يعرض الأنطولوجيا والمثيلات عبر SPARQL.",
      },
      {
        title: "ترجمة السؤال",
        detail: "spaCy يستخرج الكيانات والنية، ثم FastAPI يبني استعلام SPARQL.",
      },
      {
        title: "عرض الإجابة",
        detail: "React 19 يعرض النتائج مع الاستعلام المولد للشفافية.",
      },
    ],
    outcome:
      "An energy dashboard where users ask plain-language questions and see exactly which SPARQL query was generated to answer them.",
    outcomeFr:
      "Un tableau de bord énergétique où les utilisateurs posent des questions en langage simple et voient exactement quelle requête SPARQL a été générée pour y répondre.",
    outcomeAr:
      "لوحة طاقة حيث يطرح المستخدمون أسئلة بلغة بسيطة ويرون بالضبط أي استعلام SPARQL تم توليده للإجابة عليها.",
    status: "Academic project",
    statusFr: "Projet académique",
    statusAr: "مشروع أكاديمي",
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
    descriptionFr:
      "Plateforme multi-rôles de hackathons avec réservations sécurisées et recommandations par apprentissage automatique.",
    descriptionAr: "منصة هاكاثونات متعددة الأدوار مع حجوزات آمنة وتوصيات ML.",
    detail:
      "A Django 5.2 platform for running hackathons: multi-role accounts, secure workshop bookings, REST APIs and ML-based workshop recommendations built with scikit-learn. Participants can also export their records as PDFs with fpdf2.",
    detailFr:
      "Une plateforme Django 5.2 pour organiser des hackathons : comptes multi-rôles, réservations d'ateliers sécurisées, API REST et recommandations d'ateliers basées sur l'apprentissage automatique, construites avec scikit-learn. Les participants peuvent également exporter leurs dossiers en PDF avec fpdf2.",
    detailAr:
      "منصة Django 5.2 لإدارة الهاكاثونات: حسابات متعددة الأدوار وحجوزات ورش عمل آمنة وAPI REST وتوصيات ورش عمل قائمة على ML مبنية بـ scikit-learn. يمكن للمشاركين أيضاً تصدير سجلاتهم بصيغة PDF مع fpdf2.",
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
    image: hackflowImg,
    aliases: [
      "hack flow",
      "hackathon",
      "atelier",
      "workshop",
      "réservation d'atelier",
      "reservation atelier",
      "الهاكاثون",
      "ورشة",
      "الحجوزات",
    ],
    highlights: [
      "Multi-role hackathon workflows",
      "Secure workshop bookings",
      "scikit-learn recommendations",
      "PDF export with fpdf2",
    ],
    highlightsFr: [
      "Flux de hackathon multi-rôles",
      "Réservations d'ateliers sécurisées",
      "Recommandations avec scikit-learn",
      "Export PDF avec fpdf2",
    ],
    highlightsAr: [
      "سير عمل هاكاثون متعدد الأدوار",
      "حجوزات ورش عمل آمنة",
      "توصيات مع scikit-learn",
      "تصدير PDF مع fpdf2",
    ],
    challenge:
      "Hackathon participants, organizers and speakers need different views, and popular workshops can be overbooked. Suggesting workshops from interests alone often leads to irrelevant recommendations.",
    challengeFr:
      "Les participants, organisateurs et conférenciers de hackathon ont besoin de vues différentes, et les ateliers populaires peuvent être surbookés. Suggérer des ateliers uniquement à partir des intérêts conduit souvent à des recommandations non pertinentes.",
    challengeAr:
      "مشاركو ومنظمو ومتحدثو الهاكاثون يحتاجون إلى عروض مختلفة، وورش العمل الشائعة يمكن أن تُحجز بشكل زائد. اقتراح ورش العمل من الاهتمامات وحدها غالباً ما يؤدي إلى توصيات غير ذات صلة.",
    solution:
      "Implemented role-separated Django views and atomic booking logic, exposed REST APIs for integrations, and trained a scikit-learn model that recommends workshops from participant interests and past attendance. fpdf2 generates certificates and booking summaries.",
    solutionFr:
      "Implémenté des vues Django séparées par rôle et une logique de réservation atomique, exposé des API REST pour les intégrations, et entraîné un modèle scikit-learn qui recommande des ateliers à partir des intérêts des participants et de la fréquentation passée. fpdf2 génère des certificats et des résumés de réservation.",
    solutionAr:
      "نفذت عروض Django مفصولة حسب الدور ومنطق حجز ذري وعرضت API REST للتكاملات ودربت نموذج scikit-learn يوصي بورش العمل من اهتمامات المشاركين والحضور السابق. fpdf2 يولد الشهادات وملخصات الحجز.",
    contribution:
      "Built the Django models and booking flow, implemented the recommendation model, exposed the REST endpoints and created the PDF export utility.",
    contributionFr:
      "Construit les modèles Django et le flux de réservation, implémenté le modèle de recommandation, exposé les points de terminaison REST et créé l'utilitaire d'export PDF.",
    contributionAr:
      "بنيت نماذج Django وتدفق الحجز ونفذت نموذج التوصية وعرضت نقاط النهاية REST وأنشأت أداة تصدير PDF.",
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
    workflowFr: [
      {
        title: "Rejoindre avec un rôle",
        detail:
          "Les comptes participant, organisateur et conférencier voient des tableaux de bord personnalisés.",
      },
      {
        title: "Réserver en toute sécurité",
        detail:
          "Les transactions Django atomiques empêchent les doubles réservations sur les ateliers populaires.",
      },
      {
        title: "Recommander des ateliers",
        detail:
          "scikit-learn classe les sessions à partir des intérêts et de la fréquentation précédente.",
      },
      {
        title: "Exporter le dossier",
        detail: "fpdf2 produit des résumés de réservation et des certificats.",
      },
    ],
    workflowAr: [
      {
        title: "الانضمام بدور",
        detail: "حسابات المشارك والمنظم والمتحدث ترى لوحات مخصصة.",
      },
      {
        title: "الحجز بأمان",
        detail: "معاملات Django الذرية تمنع الحجوزات المزدوجة على ورش العمل الشائعة.",
      },
      {
        title: "التوصية بورش العمل",
        detail: "scikit-learn يصنف الجلسات من الاهتمامات والحضور السابق.",
      },
      {
        title: "تصدير السجل",
        detail: "fpdf2 ينتج ملخصات الحجز والشهادات.",
      },
    ],
    outcome:
      "A complete hackathon back office where bookings stay consistent and recommendations help participants discover relevant sessions.",
    outcomeFr:
      "Un espace d'administration de hackathon complet où les réservations restent cohérentes et les recommandations aident les participants à découvrir des sessions pertinentes.",
    outcomeAr:
      "مكتب خلفي كامل للهاكاثون حيث تبقى الحجوزات متسقة والتوصيات تساعد المشاركين على اكتشاف الجلسات ذات الصلة.",
    status: "Academic project",
    statusFr: "Projet académique",
    statusAr: "مشروع أكاديمي",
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
export const skillGroups: {
  title: string;
  titleFr?: string;
  titleAr?: string;
  items: string[];
  /** Only set when the entries are prose rather than technology names. */
  itemsFr?: string[];
  itemsAr?: string[];
}[] = [
  {
    title: "Frontend",
    titleFr: "Interface",
    titleAr: "الواجهة الأمامية",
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
    titleFr: "Côté serveur",
    titleAr: "الواجهة الخلفية",
    items: [
      "Java",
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
    titleFr: "Bases de données",
    titleAr: "قواعد البيانات",
    items: [
      "MongoDB",
      "MongoDB Atlas",
      "MySQL",
      "PostgreSQL",
      "Redis",
      "MinIO",
      "SQLite",
      "ChromaDB",
      "Apache Jena Fuseki",
    ],
  },
  {
    title: "AI & Data",
    titleFr: "IA & Données",
    titleAr: "الذكاء الاصطناعي والبيانات",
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
      "LangChain",
      "Ollama",
      "Groq API",
      "scikit-learn",
      "spaCy",
      "Protégé",
      "OWL 2",
      "SPARQL",
    ],
    itemsFr: [
      "Python",
      "Apprentissage automatique",
      "XGBoost",
      "SHAP",
      "YOLOv8",
      "Vision par ordinateur",
      "OCR",
      "PaddleOCR",
      "RAG",
      "LangChain",
      "Ollama",
      "Groq API",
      "scikit-learn",
      "spaCy",
      "Protégé",
      "OWL 2",
      "SPARQL",
    ],
    itemsAr: [
      "Python",
      "تعلم الآلة",
      "XGBoost",
      "SHAP",
      "YOLOv8",
      "الرؤية الحاسوبية",
      "OCR",
      "PaddleOCR",
      "RAG",
      "LangChain",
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
    titleFr: "DevOps & Cloud",
    titleAr: "DevOps والسحابة",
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
    titleFr: "Sécurité & Architecture",
    titleAr: "الأمان والمعمارية",
    items: ["OAuth 2.0 / OIDC", "JWT", "Keycloak", "RBAC", "Argon2id", "Microservices"],
  },
  {
    title: "Methodologies",
    titleFr: "Méthodologies",
    titleAr: "المنهجيات",
    items: ["Agile", "Scrum", "Object-Oriented Programming"],
    itemsFr: ["Agile", "Scrum", "Programmation orientée objet"],
    itemsAr: ["Agile", "Scrum", "البرمجة الكائنية التوجه"],
  },
  {
    title: "Languages",
    titleFr: "Langues",
    titleAr: "اللغات",
    items: ["Arabic — Native", "English — Intermediate", "French — Intermediate"],
    itemsFr: ["Arabe — Natif", "Anglais — Intermédiaire", "Français — Intermédiaire"],
    itemsAr: ["العربية — اللغة الأم", "الإنجليزية — متوسط", "الفرنسية — متوسط"],
  },
];

export type Experience = {
  role: string;
  company: string;
  /** Only set when the company/place name is prose rather than a proper noun. */
  companyFr?: string;
  companyAr?: string;
  period: string;
  detail: string;
  roleFr?: string;
  roleAr?: string;
  detailFr?: string;
  detailAr?: string;
  highlights: readonly string[];
  tag: string;
};

export const experience: Experience[] = [
  {
    role: "Engineering Internship · Full-Stack & AI Development",
    company: "Excellia Solutions",
    period: "07/2026 — 09/2026",
    detail:
      "Developed a banking platform on a microservices architecture: 15 Spring Boot services and 3 Python/FastAPI AI services. Integrated PaddleOCR, XGBoost/SHAP credit risk scoring and an AI assistant combining RAG and tool calling. Contributed to Keycloak security (OAuth 2.0/OIDC, JWT, RBAC), Kafka messaging, a React frontend and Docker Compose.",
    roleFr: "Stage d'ingénierie · Développement complet & IA",
    roleAr: "تدريب هندسي · تطوير متكامل وذكاء اصطناعي",
    detailFr:
      "Développement d'une plateforme bancaire en architecture microservices : 15 services Spring Boot et 3 services IA Python/FastAPI. Intégration de PaddleOCR, de la notation du risque de crédit XGBoost/SHAP et d'un assistant IA combinant RAG et appel d'outils. Contribution à la sécurité Keycloak (OAuth 2.0/OIDC, JWT, RBAC), à la messagerie Kafka, à l'interface React et à Docker Compose.",
    detailAr:
      "تطوير منصة مصرفية ببنية خدمات مصغرة: 15 خدمة Spring Boot و3 خدمات ذكاء اصطناعي Python/FastAPI. دمج PaddleOCR وتصنييم مخاطر الائتمان XGBoost/SHAP ومساعد ذكاء اصطناعي يجمع RAG واستدعاء الأدوات. المساهمة في أمان Keycloak (OAuth 2.0/OIDC، JWT، RBAC) ورسائل Kafka وواجهة React وDocker Compose.",
    highlights: ["Spring Boot", "FastAPI", "Keycloak", "Kafka", "React", "Docker Compose"],
    tag: "Recent",
  },
  {
    role: "Summer Internship · Full-Stack Development",
    company: "IRONHoster Academy",
    period: "07/2025 — 09/2025",
    detail:
      "Developed web applications using Angular and Spring Boot. Designed RESTful APIs, integrated database operations and collaborated on scalable application architecture and deployment workflows.",
    roleFr: "Stage d'été · Développement complet",
    roleAr: "تدريب صيفي · تطوير متكامل",
    detailFr:
      "Développement d'applications web avec Angular et Spring Boot. Conception d'API RESTful, intégration des opérations de base de données et collaboration sur l'architecture applicative évolutive et les flux de déploiement.",
    detailAr:
      "تطوير تطبيقات ويب باستخدام Angular وSpring Boot. تصميم واجهات RESTful ودمج عمليات قواعد البيانات والتعاون على معمارية تطبيقات قابلة للتوسع وسير نشر التطبيقات.",
    highlights: ["Angular", "Spring Boot", "REST APIs", "Databases"],
    tag: "Internship",
  },
  {
    role: "Summer Internship · Web Development",
    company: "9antra.tn — The Bridge",
    period: "07/2024 — 09/2024",
    detail:
      "Built responsive web interfaces with React.js and developed backend services with Express.js while participating in practical projects and collaborative development activities.",
    roleFr: "Stage d'été · Développement Web",
    roleAr: "تدريب صيفي · تطوير الويب",
    detailFr:
      "Conception d'interfaces web responsives avec React.js et développement de services côté serveur avec Express.js, tout en participant à des projets pratiques et à des activités collaboratives.",
    detailAr:
      "بناء واجهات ويب متجاوبة مع React.js وتطوير خدمات الخلفية مع Express.js مع المشاركة في مشاريع عملية وأنشطة تطوير تعاونية.",
    highlights: ["React.js", "Express.js", "Responsive UI"],
    tag: "Internship",
  },
  {
    role: "Summer Internship · Networks & Telecommunications",
    company: "Network infrastructure",
    companyFr: "Infrastructure réseau",
    companyAr: "بنية الشبكة",
    period: "07/2022 — 08/2022",
    detail:
      "Introduction to network infrastructure and telecommunications systems. Configured networking equipment and practiced troubleshooting basics.",
    roleFr: "Stage d'été · Réseaux & Télécommunications",
    roleAr: "تدريب صيفي · شبكات واتصالات",
    detailFr:
      "Introduction aux infrastructures réseau et aux systèmes de télécommunications. Configuration d'équipements réseau et pratique du diagnostic de pannes.",
    detailAr:
      "مقدمة إلى بنية الشبكات وأنظمة الاتصالات. تهيئة معدات الشبكات والتدرب على أساسيات استكشاف الأخطاء.",
    highlights: ["Networking", "Telecom", "Troubleshooting"],
    tag: "Internship",
  },
];

export const education = {
  degree: "Software Engineering Degree",
  degreeFr: "Diplôme d'ingénieur en génie logiciel",
  degreeAr: "شهادة في هندسة البرمجيات",
  school: "ESPRIT — Private Higher School of Engineering and Technology",
  schoolFr: "ESPRIT — École supérieure privée d'ingénierie et de technologie",
  schoolAr: "ESPRIT — المدرسة العليا الخاصة للهندسة والتكنولوجيا",
  period: "09/2022 — 2027 (expected)",
  periodFr: "09/2022 — 2027 (attendu)",
  periodAr: "09/2022 — 2027 (متوقع)",
  detail:
    "Full-stack development, software engineering and artificial intelligence, in Tunis, Tunisia.",
  detailFr: "Développement complet, génie logiciel et intelligence artificielle, à Tunis, Tunisie.",
  detailAr: "تطوير شامل وهندسة البرمجيات والذكاء الاصطناعي، في تونس العاصمة، تونس.",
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
