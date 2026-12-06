import {
  certificates,
  education,
  experience,
  profile,
  projects,
  skillGroups,
  type Project,
} from "@/data/portfolio";
import { knowledgeBase, type KnowledgeDoc, type Lang } from "./knowledge";
import { riskRefusal } from "./safety";

export type { Lang } from "./knowledge";

export type Intent =
  | "greeting"
  | "overview"
  | "projects"
  | "skills"
  | "experience"
  | "education"
  | "certificates"
  | "contact"
  | "assistant"
  | "thanks"
  | "project"
  | "unknown";

export type Suggestion = { label: string; prompt: string };

export type AssistantAnswer = {
  text: string;
  sources: string[];
  suggestions: Suggestion[];
  intent: Intent;
};

const STOPWORDS = new Set(
  `le la les de des du un une et est sont pour avec sur dans que qui quoi comment ou où ce cette ces
   the a an and are as at be by for from how in is it of on or that the to what when where which who why with you
   merci thank thanks please s'il il elle je nous vous tu votre vos mon ma mes son sa ses
   من في على عن مع هذا هذه التي الذي كيف لماذا ماذا هل هو هي أنا انت أنت مع`
    .split(/\s+/)
    .filter(Boolean),
);

function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/ؤ/g, "و")
    .replace(/ئ/g, "ي")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

function tokenize(value: string): string[] {
  return normalize(value)
    .split(/\s+/)
    .filter((token) => token.length > 1 && !STOPWORDS.has(token));
}

/** Cheap IDF computed once over the knowledge base — no external model needed. */
const docTokenSets = knowledgeBase.map(
  (doc) => new Set(tokenize(`${doc.keywords.join(" ")} ${Object.values(doc.content).join(" ")}`)),
);
const documentFrequency = new Map<string, number>();
docTokenSets.forEach((set) =>
  set.forEach((token) => documentFrequency.set(token, (documentFrequency.get(token) ?? 0) + 1)),
);
const idf = (token: string) =>
  1 + Math.log((docTokenSets.length + 1) / ((documentFrequency.get(token) ?? 0) + 1));

/** Retrieval: keyword phrase matching + weighted TF-IDF similarity. */
function retrieve(query: string, lang: Lang, limit = 3): KnowledgeDoc[] {
  const normalizedQuery = normalize(query);
  const queryTokens = tokenize(query);

  return knowledgeBase
    .map((doc) => {
      const haystack = normalize(`${doc.keywords.join(" ")} ${doc.content[lang]}`);
      let score = 0;

      for (const rawKeyword of doc.keywords) {
        const keyword = normalize(rawKeyword);
        if (!keyword || keyword.length < 2) continue;
        if (normalizedQuery === keyword) score += 4;
        else if (
          normalizedQuery.includes(` ${keyword} `) ||
          normalizedQuery.startsWith(`${keyword} `) ||
          normalizedQuery.endsWith(` ${keyword}`)
        )
          score += 2.4;
      }

      for (const token of queryTokens) {
        if (haystack.includes(token)) score += idf(token) * 0.9;
        if (doc.keywords.some((keyword) => normalize(keyword).split(" ").includes(token)))
          score += idf(token) * 0.5;
      }

      return { doc, score: score * (doc.boost ?? 1) };
    })
    .filter((entry) => entry.score > 1.5)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.doc);
}

/** Exposed for the optional local Ollama adapter so both modes share the same RAG index. */
export function retrieveDocs(query: string, lang: Lang, limit = 3): KnowledgeDoc[] {
  return retrieve(query, lang, limit);
}

const stripArabicArticle = (token: string) => (token.startsWith("ال") ? token.slice(2) : token);

/** id + title + the natural-language aliases declared next to each project. */
const projectAliases = projects.map((project) => ({
  project,
  aliases: [
    normalize(project.id),
    normalize(project.title),
    ...(project.aliases ?? []).map(normalize),
  ].filter((alias) => alias.length > 1),
}));

function aliasInQuery(query: string, alias: string): boolean {
  if (alias.includes(" ")) return query.includes(alias);
  const candidates = query.split(" ").flatMap((token) => [token, stripArabicArticle(token)]);
  return candidates.some(
    (token) =>
      token === alias ||
      (alias.length >= 4 &&
        token.length >= 4 &&
        (token.startsWith(alias) || alias.startsWith(token))),
  );
}

/** The project a question is really about — longest alias wins, so names beat generic words. */
function matchProject(query: string): Project | null {
  const q = normalize(query);
  let best: { project: Project; length: number } | null = null;
  for (const entry of projectAliases) {
    for (const alias of entry.aliases) {
      if (!aliasInQuery(q, alias)) continue;
      if (!best || alias.length > best.length)
        best = { project: entry.project, length: alias.length };
    }
  }
  return best?.project ?? null;
}

function detectIntent(query: string): Intent {
  const q = normalize(query);
  if (/^(salut|bonjour|hello|hi|hey|salam|مرحبا|السلام)/.test(q) && q.length < 24)
    return "greeting";
  if (/^(merci|thanks|thank you|شكرا)/.test(q) && q.length < 24) return "thanks";
  // A question naming a project (title, id or natural alias) always wins.
  if (matchProject(q)) return "project";
  if (/skinbeauty|skincare|soin|peau|بشرة/.test(q)) return "project";
  if (/smart.?site|construction|chantier|qhse|procurement|inventaire/.test(q)) return "project";
  if (/techhub|e.?learning|elearning|quiz|chromadb|دورة/.test(q)) return "project";
  if (/aquasecure|water|eau|financement|financing|groq|ماء|تمويل/.test(q)) return "project";
  if (/solarx|smart grid|sparql|owl|ontolog|jena|solar|طاقة|شبكة/.test(q)) return "project";
  if (/hackflow|hackathon|workshop|atelier|fpdf|هاكاثون|ورشة|حجز/.test(q)) return "project";
  if (
    /comment (tu|vous|fonctionnes|fonctionnez|marches)|how (do you|does) (you|this|it) work|what are you|qui es tu assistant|من انت ايها المساعد|كيف تعمل|nova/.test(
      q,
    )
  )
    return "assistant";
  if (/projet|project|portfolio|réalisation|realisation|built|مشاريع|مشروع|اعمال/.test(q))
    return "projects";
  if (
    /compétence|competence|skill|stack|techno|technologies|framework|langage|language|مهارات|تقنيات/.test(
      q,
    )
  )
    return "skills";
  if (
    /stage|intern|expérience|experience|career|parcours|travail|excellia|cloud|fintech|تدرب|خبرة|تدريب/.test(
      q,
    )
  )
    return "experience";
  if (
    /étude|etude|education|école|ecole|universit|diplôme|diplome|degree|study|studies|studied|university|school|دراس|تعليم|جامعة/.test(
      q,
    )
  )
    return "education";
  if (/certificat|certification|certified|certifie|udemy|coursera|award|شهادات|شهادة/.test(q))
    return "certificates";
  if (
    /contact|email|e mail|mail|joindre|reach|github|linkedin|écrire|ecrire|phone|t[ée]l[ée]phone|num[ée]ro|تواصل|بريد|ايميل|هاتف|رقم/.test(
      q,
    )
  )
    return "contact";
  if (
    /disponible|available|hire|recruit|recruteur|embauche|opportunité|opportunity|job|poste|cdi|توظيف|فرصة|متاح/.test(
      q,
    )
  )
    return "contact";
  if (
    /qui es|who are|who is|about you|présente|presente|overview|global|parle moi|parle-moi|tell me|نبذة|تعرف علي|من انت|من هي/.test(
      q,
    )
  )
    return "overview";
  return "unknown";
}

const projectAnswerFor = (query: string, lang: Lang): string | null => {
  const match = matchProject(query);
  if (!match) return null;

  const label = { fr: "Projet", en: "Project", ar: "مشروع" }[lang];
  const highlights = { fr: "Points clés", en: "Highlights", ar: "أبرز النقاط" }[lang];
  const caseLabels = {
    fr: {
      challenge: "Défi",
      contribution: "Contribution",
      workflow: "Déroulé",
      outcome: "Résultat",
      status: "Statut",
    },
    en: {
      challenge: "Challenge",
      contribution: "Contribution",
      workflow: "Workflow",
      outcome: "Outcome",
      status: "Status",
    },
    ar: {
      challenge: "التحدي",
      contribution: "مساهمتها",
      workflow: "الخطوات",
      outcome: "النتيجة",
      status: "الحالة",
    },
  }[lang];
  const separator = lang === "fr" ? " : " : ": ";
  const stack = { fr: "Technologies", en: "Stack", ar: "الأدوات" }[lang];

  // Get localized content
  const detail =
    lang === "fr"
      ? match.detailFr || match.detail
      : lang === "ar"
        ? match.detailAr || match.detail
        : match.detail;
  const highlightsList =
    lang === "fr"
      ? match.highlightsFr || match.highlights
      : lang === "ar"
        ? match.highlightsAr || match.highlights
        : match.highlights;
  const challenge =
    lang === "fr"
      ? match.challengeFr || match.challenge
      : lang === "ar"
        ? match.challengeAr || match.challenge
        : match.challenge;
  const contribution =
    lang === "fr"
      ? match.contributionFr || match.contribution
      : lang === "ar"
        ? match.contributionAr || match.contribution
        : match.contribution;
  const workflow =
    lang === "fr"
      ? match.workflowFr || match.workflow
      : lang === "ar"
        ? match.workflowAr || match.workflow
        : match.workflow;
  const outcome =
    lang === "fr"
      ? match.outcomeFr || match.outcome
      : lang === "ar"
        ? match.outcomeAr || match.outcome
        : match.outcome;
  const status =
    lang === "fr"
      ? match.statusFr || match.status
      : lang === "ar"
        ? match.statusAr || match.status
        : match.status;

  const lines = [
    `**${label} · ${match.title} (${match.year})**`,
    detail,
    "",
    `${highlights}${separator}${highlightsList.join(" · ")}`,
  ];
  if (challenge) lines.push(`${caseLabels.challenge}${separator}${challenge}`);
  if (contribution) lines.push(`${caseLabels.contribution}${separator}${contribution}`);
  if (workflow?.length) {
    lines.push(
      `${caseLabels.workflow}${separator}${workflow.map((step) => step.title).join(" → ")}`,
    );
  }
  if (outcome) lines.push(`${caseLabels.outcome}${separator}${outcome}`);
  if (status) lines.push(`${caseLabels.status}${separator}${status}`);
  lines.push(`${stack}${separator}${match.tags.join(", ")}.`);
  return lines.join("\n");
};

/** The status word under a certification, translated but never the certificate name itself. */
function certificateStatus(value: string, lang: Lang): string {
  if (value.toLowerCase() !== "certified") return value;
  return { fr: "Certifiée", en: "Certified", ar: "معتمدة" }[lang];
}

type Copy = Record<Lang, { text: (hits: KnowledgeDoc[]) => string; suggestions: Suggestion[] }>;

const copy: Record<Exclude<Intent, "project" | "unknown">, Copy> = {
  greeting: {
    fr: {
      text: () =>
        `Salut ! 👋 Moi c'est Nova, l'assistant IA de Ghada. Je connais ses projets, ses compétences et son parcours. Pose-moi une question !`,
      suggestions: [
        { label: "Qui est Ghada ?", prompt: "Qui est Ghada ?" },
        { label: "Ses projets", prompt: "Parle-moi de ses projets" },
        { label: "La contacter", prompt: "Comment contacter Ghada ?" },
      ],
    },
    en: {
      text: () =>
        `Hi! 👋 I'm Nova, Ghada's AI assistant. I know her projects, skills and background. Ask me anything!`,
      suggestions: [
        { label: "Who is Ghada?", prompt: "Who is Ghada?" },
        { label: "Her projects", prompt: "Tell me about her projects" },
        { label: "Contact her", prompt: "How can I contact Ghada?" },
      ],
    },
    ar: {
      text: () =>
        `مرحباً! 👋 أنا نوفا، المساعد الذكي لغادة. أعرف مشاريعها ومهاراتها ومسارها. اسألني أي شيء!`,
      suggestions: [
        { label: "من هي غادة؟", prompt: "من هي غادة؟" },
        { label: "مشاريعها", prompt: "حدثني عن مشاريعها" },
        { label: "التواصل معها", prompt: "كيف أتواصل مع غادة؟" },
      ],
    },
  },
  thanks: {
    fr: {
      text: () => `Avec plaisir ! ✨ Si tu veux aller plus loin, demande-moi un projet en détail.`,
      suggestions: [],
    },
    en: {
      text: () => `You're welcome! ✨ Ask me about any project if you want to dig deeper.`,
      suggestions: [],
    },
    ar: { text: () => `العفو! ✨ اسألني عن أي مشروع إذا أردت التعمق أكثر.`, suggestions: [] },
  },
  overview: {
    fr: {
      text: () =>
        `Voici le résumé sur **${profile.name}** 👋\n\n• **Qui ?** Étudiante en dernière année de génie logiciel à l'ESPRIT — à la recherche d'un stage de fin d'études (PFE) pour 2027. Dernier stage : Développement complet & IA chez Excellia Solutions.\n• **Ce qu'elle construit** — Applications web intelligentes : ${profile.focusFr.slice(0, 3).join(", ")}.\n• **Technologies** — ${skillGroups
          .find((group) => group.title === "Backend")!
          .items.slice(0, 4)
          .join(", ")} côté serveur · ${(
          skillGroups.find((group) => group.title === "AI & Data")!.itemsFr ??
          skillGroups.find((group) => group.title === "AI & Data")!.items
        )
          .slice(0, 6)
          .join(
            ", ",
          )} côté IA.\n• **Projets** — ${projects.length} projets : microservices, RBAC, RAG, ontologie sémantique et recommandation par apprentissage automatique.\n\nTu veux que j'approfondisse un point ?`,
      suggestions: [
        { label: "Ses projets", prompt: "Parle-moi de ses projets" },
        { label: "Technologies & IA", prompt: "Quelles sont ses compétences ?" },
        { label: "La contacter", prompt: "Comment contacter Ghada ?" },
      ],
    },
    en: {
      text: () =>
        `Here's the briefing on **${profile.name}** 👋\n\n• **Who?** Final-year Software Engineering student at ESPRIT — seeking a 2027 graduation internship (PFE). Latest internship: Full-Stack & AI at Excellia Solutions.\n• **What she builds** — Intelligent web applications: ${profile.focus.slice(0, 3).join(", ")}.\n• **Stack** — ${skillGroups
          .find((group) => group.title === "Backend")!
          .items.slice(0, 4)
          .join(", ")} on the backend · ${skillGroups
          .find((group) => group.title === "AI & Data")!
          .items.slice(0, 6)
          .join(
            ", ",
          )} for AI.\n• **Projects** — ${projects.length} projects: microservices, RBAC, RAG, semantic ontology and ML recommendations.\n\nWant me to dig deeper on any point?`,
      suggestions: [
        { label: "Her projects", prompt: "Tell me about her projects" },
        { label: "Stack & AI", prompt: "What are her skills?" },
        { label: "Contact her", prompt: "How can I contact Ghada?" },
      ],
    },
    ar: {
      text: () =>
        `إليك نبذة عن **${profile.name}** 👋\n\n• **من هي؟** طالبة في السنة النهائية هندسة برمجيات في ESPRIT — تبحث عن تدريب نهاية الدراسة (PFE) لعام 2027. آخر تدريب: التطوير الشامل والذكاء الاصطناعي لدى Excellia Solutions.\n• **ما تبنيه** — تطبيقات ويب ذكية: ${profile.focusAr.slice(0, 3).join("، ")}.\n• **الأدوات** — ${skillGroups
          .find((group) => group.title === "Backend")!
          .items.slice(0, 4)
          .join("، ")} في الخوادم · ${(
          skillGroups.find((group) => group.title === "AI & Data")!.itemsAr ??
          skillGroups.find((group) => group.title === "AI & Data")!.items
        )
          .slice(0, 6)
          .join(
            "، ",
          )} في الذكاء الاصطناعي.\n• **المشاريع** — ${projects.length} مشاريع: خدمات مصغرة وصلاحيات وRAG وأنطولوجيا دلالية وتوصيات ML.\n\nهل تريد التعمق في نقطة معينة؟`,
      suggestions: [
        { label: "مشاريعها", prompt: "حدثني عن مشاريعها" },
        { label: "المهارات والذكاء الاصطناعي", prompt: "ما هي مهاراتها؟" },
        { label: "التواصل", prompt: "كيف أتواصل مع غادة؟" },
      ],
    },
  },
  projects: {
    fr: {
      text: () =>
        `Voici ${projects.length} projets sélectionnés :\n\n${projects.map((p) => `• **${p.title}** (${p.year}) — ${p.descriptionFr || p.description}`).join("\n")}\n\nDis-moi le nom d'un projet et je te donne les détails.`,
      suggestions: [
        { label: "Digital Banking Platform", prompt: "Parle-moi de la Digital Banking Platform" },
        { label: "SkinBeauty", prompt: "Parle-moi de SkinBeauty" },
        { label: "SmartSite AI", prompt: "Parle-moi de SmartSite AI" },
        { label: "TechHub", prompt: "Parle-moi de TechHub" },
        { label: "SolarX", prompt: "Parle-moi de SolarX" },
      ],
    },
    en: {
      text: () =>
        `Here are ${projects.length} selected projects:\n\n${projects.map((p) => `• **${p.title}** (${p.year}) — ${p.description}`).join("\n")}\n\nTell me a project name and I'll give you the details.`,
      suggestions: [
        { label: "Digital Banking Platform", prompt: "Tell me about the Digital Banking Platform" },
        { label: "SkinBeauty", prompt: "Tell me about SkinBeauty" },
        { label: "SmartSite AI", prompt: "Tell me about SmartSite AI" },
        { label: "TechHub", prompt: "Tell me about TechHub" },
        { label: "SolarX", prompt: "Tell me about SolarX" },
      ],
    },
    ar: {
      text: () =>
        `إليك ${projects.length} مشاريع مختارة:\n\n${projects.map((p) => `• **${p.title}** (${p.year}) — ${p.descriptionAr || p.description}`).join("\n")}\n\nقل لي اسم مشروع وسأعطيك التفاصيل.`,
      suggestions: [
        { label: "المنصة المصرفية", prompt: "حدثني عن المنصة المصرفية الرقمية" },
        { label: "SkinBeauty", prompt: "حدثني عن SkinBeauty" },
        { label: "SmartSite AI", prompt: "حدثني عن SmartSite AI" },
        { label: "TechHub", prompt: "حدثني عن TechHub" },
        { label: "SolarX", prompt: "حدثني عن SolarX" },
      ],
    },
  },
  skills: {
    fr: {
      text: () =>
        `Ses technologies, en un coup d'œil :\n\n${skillGroups
          .map(
            (group) =>
              `• **${group.titleFr ?? group.title}** — ${(group.itemsFr ?? group.items).join(", ")}`,
          )
          .join(
            "\n",
          )}\n\nElle aime particulièrement comprendre comment les pièces s'assemblent, du modèle à l'interface.`,
      suggestions: [
        { label: "Ses projets", prompt: "Parle-moi de ses projets" },
        { label: "Le stage", prompt: "Parle-moi de son stage" },
      ],
    },
    en: {
      text: () =>
        `Her stack at a glance:\n\n${skillGroups.map((group) => `• **${group.title}** — ${group.items.join(", ")}`).join("\n")}\n\nShe especially likes understanding how the pieces fit together, from model to interface.`,
      suggestions: [
        { label: "Her projects", prompt: "Tell me about her projects" },
        { label: "The internship", prompt: "Tell me about her internship" },
      ],
    },
    ar: {
      text: () =>
        `أدواتها في لمحة:\n\n${skillGroups
          .map(
            (group) =>
              `• **${group.titleAr ?? group.title}** — ${(group.itemsAr ?? group.items).join("، ")}`,
          )
          .join("\n")}\n\nتحب تحديداً فهم كيف تتكامل الأجزاء، من النموذج إلى الواجهة.`,
      suggestions: [
        { label: "مشاريعها", prompt: "حدثني عن مشاريعها" },
        { label: "التدريب", prompt: "حدثني عن تدريبها" },
      ],
    },
  },
  experience: {
    fr: {
      text: () => `Son parcours récent :\n\n${experienceLines("fr")}\n\n${summaryFor("fr")}`,
      suggestions: [
        { label: "Études", prompt: "Parle-moi de ses études" },
        { label: "Compétences", prompt: "Quelles sont ses compétences ?" },
      ],
    },
    en: {
      text: () => `Her recent background:\n\n${experienceLines("en")}\n\n${summaryFor("en")}`,
      suggestions: [
        { label: "Education", prompt: "Tell me about her education" },
        { label: "Skills", prompt: "What are her skills?" },
      ],
    },
    ar: {
      text: () => `مسارها الأخير:\n\n${experienceLines("ar")}\n\n${summaryFor("ar")}`,
      suggestions: [
        { label: "التعليم", prompt: "حدثني عن دراستها" },
        { label: "المهارات", prompt: "ما هي مهاراتها؟" },
      ],
    },
  },
  education: {
    fr: {
      text: () =>
        `**${education.degreeFr}** — ${education.schoolFr}, ${education.periodFr}.\n\n${education.detailFr}`,
      suggestions: [
        { label: "Le stage", prompt: "Parle-moi de son stage" },
        { label: "Certifications", prompt: "Quelles certifications a-t-elle ?" },
      ],
    },
    en: {
      text: () =>
        `**${education.degree}** — ${education.school}, ${education.period}.\n\n${education.detail}`,
      suggestions: [
        { label: "The internship", prompt: "Tell me about her internship" },
        { label: "Certifications", prompt: "What certifications does she have?" },
      ],
    },
    ar: {
      text: () =>
        `**${education.degreeAr}** — ${education.schoolAr}، ${education.periodAr}.\n\n${education.detailAr}`,
      suggestions: [
        { label: "التدريب", prompt: "حدثني عن تدريبها" },
        { label: "الشهادات", prompt: "ما هي شهاداتها؟" },
      ],
    },
  },
  certificates: {
    fr: {
      text: () =>
        `Ses certifications :\n\n${certificates
          .map((c) => `• **${c.title}** — ${c.issuer}, ${certificateStatus(c.year, "fr")}`)
          .join("\n")}\n\nUne preuve de plus qu'elle apprend en continu.`,
      suggestions: [
        { label: "Compétences", prompt: "Quelles sont ses compétences ?" },
        { label: "Contact", prompt: "Comment contacter Ghada ?" },
      ],
    },
    en: {
      text: () =>
        `Her certifications:\n\n${certificates
          .map((c) => `• **${c.title}** — ${c.issuer}, ${certificateStatus(c.year, "en")}`)
          .join("\n")}\n\nAnother sign that she never stops learning.`,
      suggestions: [
        { label: "Skills", prompt: "What are her skills?" },
        { label: "Contact", prompt: "How can I contact Ghada?" },
      ],
    },
    ar: {
      text: () =>
        `شهاداتها:\n\n${certificates
          .map((c) => `• **${c.title}** — ${c.issuer}، ${certificateStatus(c.year, "ar")}`)
          .join("\n")}\n\nدليل آخر على أنها لا تتوقف عن التعلّم.`,
      suggestions: [
        { label: "المهارات", prompt: "ما هي مهاراتها؟" },
        { label: "التواصل", prompt: "كيف أتواصل مع غادة؟" },
      ],
    },
  },
  contact: {
    fr: {
      text: () =>
        `Pour échanger avec Ghada :\n\n• **Courriel** — ${profile.email}\n• **Courriel universitaire** — ${profile.outlook}\n• **Téléphone** — ${profile.phone}\n• **LinkedIn** — ${profile.linkedin}\n• **GitHub** — ${profile.github}\n\nSon CV est téléchargeable directement depuis le portfolio.`,
      suggestions: [
        { label: "Qui est Ghada ?", prompt: "Qui est Ghada ?" },
        { label: "Ses projets", prompt: "Parle-moi de ses projets" },
      ],
    },
    en: {
      text: () =>
        `To get in touch with Ghada:\n\n• **Email** — ${profile.email}\n• **University email** — ${profile.outlook}\n• **Phone** — ${profile.phone}\n• **LinkedIn** — ${profile.linkedin}\n• **GitHub** — ${profile.github}\n\nHer CV is downloadable directly from the portfolio.`,
      suggestions: [
        { label: "Who is Ghada?", prompt: "Who is Ghada?" },
        { label: "Her projects", prompt: "Tell me about her projects" },
      ],
    },
    ar: {
      text: () =>
        `للتواصل مع غادة:\n\n• **البريد** — ${profile.email}\n• **البريد الجامعي** — ${profile.outlook}\n• **الهاتف** — ${profile.phone}\n• **LinkedIn** — ${profile.linkedin}\n• **GitHub** — ${profile.github}\n\nيمكن تحميل سيرتها الذاتية مباشرة من الموقع.`,
      suggestions: [
        { label: "من هي غادة؟", prompt: "من هي غادة؟" },
        { label: "مشاريعها", prompt: "حدثني عن مشاريعها" },
      ],
    },
  },
  assistant: {
    fr: {
      text: () =>
        `Je suis **Nova** 🤖 — un assistant RAG construit par Ghada pour son portfolio.\n\nJe récupère des passages de sa base de connaissances (profil, projets, compétences, parcours, certifications) et je compose des réponses uniquement à partir de ces sources. Aucune clé API, aucun appel externe — tout tourne en local dans ton navigateur.\n\nJe parle français, anglais et arabe, et je peux lire mes réponses à voix haute. Je suis la preuve vivante qu'elle sait construire des systèmes IA qui fonctionnent.`,
      suggestions: [
        { label: "Qui est Ghada ?", prompt: "Qui est Ghada ?" },
        { label: "Ses projets IA", prompt: "Parle-moi de ses projets IA" },
        { label: "Ses technologies IA", prompt: "Quelles sont ses compétences en IA ?" },
      ],
    },
    en: {
      text: () =>
        `I'm **Nova** 🤖 — a RAG assistant built by Ghada for her portfolio.\n\nI retrieve passages from her knowledge base (profile, projects, skills, background, certifications) and compose answers only from those sources. No API key, no external call — everything runs locally in your browser.\n\nI speak French, English and Arabic, and I can read my answers aloud. I'm living proof that she knows how to build AI systems that work.`,
      suggestions: [
        { label: "Who is Ghada?", prompt: "Who is Ghada?" },
        { label: "Her AI projects", prompt: "Tell me about her AI projects" },
        { label: "Her AI stack", prompt: "What are her AI skills?" },
      ],
    },
    ar: {
      text: () =>
        `أنا **نوفا** 🤖 — مساعد RAG أنشأته غادة لمحفظتها.\n\nأسترجع مقاطع من قاعدة معرفتها (الملف الشخصي والمشاريع والمهارات والمسار والشهادات) وأبني الإجابات من هذه المصادر فقط. لا مفتاح API، لا نداء خارجي — كل شيء يعمل محلياً في متصفحك.\n\nأتحدث الفرنسية والإنجليزية والعربية ويمكنني قراءة إجاباتي بصوت عالٍ. أنا دليل حي على أنها تعرف كيف تبني أنظمة ذكاء اصطناعي تعمل.`,
      suggestions: [
        { label: "من هي غادة؟", prompt: "من هي غادة؟" },
        { label: "مشاريع الذكاء الاصطناعي", prompt: "حدثني عن مشاريعها في الذكاء الاصطناعي" },
        { label: "مهاراتها في الذكاء الاصطناعي", prompt: "ما هي مهاراتها في الذكاء الاصطناعي؟" },
      ],
    },
  },
};

function experienceLines(lang: Lang): string {
  return experience
    .map((item) => {
      const role =
        (lang === "fr" ? item.roleFr : lang === "ar" ? item.roleAr : item.role) ?? item.role;
      const detail =
        (lang === "fr" ? item.detailFr : lang === "ar" ? item.detailAr : item.detail) ??
        item.detail;
      const company =
        (lang === "fr" ? item.companyFr : lang === "ar" ? item.companyAr : null) ?? item.company;
      return `• **${role}** — ${company} (${item.period})${lang === "fr" ? " : " : ": "}${detail}`;
    })
    .join("\n");
}

function summaryFor(lang: Lang): string {
  if (lang === "fr") return profile.summary;
  if (lang === "ar") return profile.summaryAr;
  return profile.summaryEn;
}

const DEFAULT_SUGGESTIONS: Record<Lang, Suggestion[]> = {
  fr: [
    { label: "Qui est Ghada ?", prompt: "Qui est Ghada ?" },
    { label: "Ses projets", prompt: "Parle-moi de ses projets" },
    { label: "Technologies & IA", prompt: "Quelles sont ses compétences en IA ?" },
    { label: "La contacter", prompt: "Comment contacter Ghada ?" },
  ],
  en: [
    { label: "Who is Ghada?", prompt: "Who is Ghada?" },
    { label: "Her projects", prompt: "Tell me about her projects" },
    { label: "Stack & AI", prompt: "What are her AI skills?" },
    { label: "Contact her", prompt: "How can I contact Ghada?" },
  ],
  ar: [
    { label: "من هي غادة؟", prompt: "من هي غادة؟" },
    { label: "مشاريعها", prompt: "حدثني عن مشاريعها" },
    { label: "مهارات الذكاء الاصطناعي", prompt: "ما هي مهاراتها في الذكاء الاصطناعي؟" },
    { label: "التواصل", prompt: "كيف أتواصل مع غادة؟" },
  ],
};

export const quickPrompts = DEFAULT_SUGGESTIONS;

/** Detect the language of a question so answers match the visitor. */
export function detectLang(text: string, fallback: Lang = "fr"): Lang {
  if (/[\u0600-\u06FF]/.test(text)) return "ar";
  const normalized = normalize(text);
  const french = (
    normalized.match(
      /\b(qui|est|que|quoi|comment|pourquoi|parle|moi|ses|son|une|des|compétences|projets|merci|bonjour|français| Contact)\b/g,
    ) ?? []
  ).length;
  const english = (
    normalized.match(
      /\b(who|what|how|why|tell|about|her|his|the|projects|skills|thanks|hello|english)\b/g,
    ) ?? []
  ).length;
  if (french > english) return "fr";
  if (english > french) return "en";
  return fallback;
}

export function answer(query: string, lang: Lang): AssistantAnswer {
  // Security guard rail: risky questions are refused before any retrieval.
  const refusal = riskRefusal(query, lang);
  if (refusal) {
    return { text: refusal, sources: [], suggestions: [], intent: "unknown" };
  }

  const hits = retrieve(query, lang);
  const intent = detectIntent(query);

  if (intent === "project") {
    const projectText = projectAnswerFor(query, lang);
    if (projectText) {
      const match = matchProject(query);
      return {
        text: projectText,
        sources: match ? [`Projects / ${match.title}`] : ["Projects"],
        suggestions: copy.projects[lang].suggestions,
        intent,
      };
    }
  }

  if (intent !== "unknown" && intent !== "project") {
    const entry = copy[intent][lang];
    return {
      text: entry.text(hits),
      sources: hits.map((hit) => hit.source),
      suggestions: entry.suggestions,
      intent,
    };
  }

  if (hits.length > 0) {
    const labels = {
      fr: "Voici ce que j'ai trouvé",
      en: "Here's what I found",
      ar: "إليك ما وجدته",
    }[lang];
    return {
      text: `${labels} :\n\n${hits
        .slice(0, 2)
        .map((hit) => `• ${hit.content[lang]}`)
        .join("\n\n")}`,
      sources: hits.map((hit) => hit.source),
      suggestions: DEFAULT_SUGGESTIONS[lang],
      intent,
    };
  }

  const fallback = {
    fr: `Je n'ai pas cette information dans le portfolio de Ghada 🤔 Je peux te parler de ses projets, de ses technologies, de son parcours ou de ses certifications.`,
    en: `I don't have that in Ghada's portfolio 🤔 I can tell you about her projects, stack, background or certifications.`,
    ar: `لا تتوفر هذه المعلومة في موقع غادة 🤔 يمكنني الحديث عن مشاريعها أو أدواتها أو مسارها أو شهاداتها.`,
  }[lang];

  return { text: fallback, sources: [], suggestions: DEFAULT_SUGGESTIONS[lang], intent };
}
