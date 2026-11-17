import {
  certificates,
  education,
  experience,
  profile,
  projects,
  skillGroups,
} from "@/data/portfolio";
import { knowledgeBase, type KnowledgeDoc, type Lang } from "./knowledge";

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
function retrieve(query: string, lang: Lang): KnowledgeDoc[] {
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
    .slice(0, 3)
    .map((entry) => entry.doc);
}

function detectIntent(query: string): Intent {
  const q = normalize(query);
  if (/^(salut|bonjour|hello|hi|hey|salam|مرحبا|السلام)/.test(q) && q.length < 24)
    return "greeting";
  if (/^(merci|thanks|thank you|شكرا)/.test(q) && q.length < 24) return "thanks";
  if (/smartstudy|study plan|etude|دراس/.test(q)) return "project";
  if (/medical|médical|image|cnn|tensorflow|صور|طبي/.test(q)) return "project";
  if (/e.?commerce|boutique|store|payment|inventaire|inventory|متجر|تجار/.test(q)) return "project";
  if (/agent|langchain|tool calling|وكيل|وكلاء/.test(q)) return "project";
  if (
    /comment (tu|vous|fonctionnes|fonctionnez|marches)|how (do you|does) (you|this|it) work|what are you|qui es tu assistant|من انت ايها المساعد|كيف تعمل/.test(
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
    /stage|intern|expérience|experience|career|parcours|travail|excellia|cloud|fintech|خبرة|تدريب/.test(
      q,
    )
  )
    return "experience";
  if (
    /étude|etude|education|école|ecole|universit|diplôme|diplome|degree|دراسة|تعليم|جامعة/.test(q)
  )
    return "education";
  if (/certificat|certification|certified|certifie|udemy|coursera|award|شهادات|شهادة/.test(q))
    return "certificates";
  if (
    /contact|email|e mail|mail|joindre|reach|github|linkedin|écrire|ecrire|تواصل|بريد|ايميل/.test(q)
  )
    return "contact";
  if (
    /qui es|who are|about you|présente|presente|overview|global|parle moi|parle-moi|tell me|نبذة|تعرف علي|من انت/.test(
      q,
    )
  )
    return "overview";
  return "unknown";
}

const projectAnswerFor = (query: string, lang: Lang): string | null => {
  const q = normalize(query);
  const match = projects.find((project) => {
    const id = normalize(project.id);
    const title = normalize(project.title);
    return (
      q.includes(id.replace("e-commerce", "ecommerce")) ||
      q.includes(title) ||
      q.includes(normalize(project.title.replace(/[^a-z]/gi, "")))
    );
  });
  if (!match) return null;
  const label = { fr: "Projet", en: "Project", ar: "مشروع" }[lang];
  const highlights = { fr: "Points clés", en: "Highlights", ar: "أبرز النقاط" }[lang];
  const separator = lang === "fr" ? " : " : ": ";
  const stack = { fr: "Stack", en: "Stack", ar: "الأدوات" }[lang];
  return `**${label} · ${match.title} (${match.year})**\n${match.detail}\n\n${highlights}${separator}${match.highlights.join(" · ")}\n${stack}${separator}${match.tags.join(", ")}.`;
};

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
        `Voici le briefing sur **${profile.name}** 👋\n\n• **Qui ?** Étudiante en 4ème année de génie logiciel, actuellement en stage Cloud & Fintech chez Excellia Solutions.\n• **Quoi ?** Elle conçoit des applications web intelligentes et évolutives : ${profile.focus.join(", ")}.\n• **Avec quoi ?** ${skillGroups[0]!.items.slice(0, 5).join(", ")} côté backend, et ${skillGroups[2]!.items.join(", ")} côté IA.\n\nElle a également livré 4 projets sélectionnés et collectionne les certifications Cloud & AI. Tu veux que je détaille un point ?`,
      suggestions: [
        { label: "Voir les projets", prompt: "Parle-moi de ses projets" },
        { label: "Stack technique", prompt: "Quelles sont ses compétences ?" },
        { label: "Parcours", prompt: "Parle-moi de son parcours" },
      ],
    },
    en: {
      text: () =>
        `Here's the briefing on **${profile.name}** 👋\n\n• **Who?** Fourth-year Software Engineering student, currently a Cloud & Fintech intern at Excellia Solutions.\n• **What?** She designs intelligent, scalable web applications: ${profile.focus.join(", ")}.\n• **With what?** ${skillGroups[0]!.items.slice(0, 5).join(", ")} on the backend, plus ${skillGroups[2]!.items.join(", ")} for AI.\n\nShe has shipped four selected projects and keeps collecting Cloud & AI certifications. Want me to go deeper?`,
      suggestions: [
        { label: "See projects", prompt: "Tell me about her projects" },
        { label: "Tech stack", prompt: "What are her skills?" },
        { label: "Background", prompt: "Tell me about her background" },
      ],
    },
    ar: {
      text: () =>
        `إليك نبذة عن **${profile.name}** 👋\n\n• **من هي؟** طالبة في السنة الرابعة هندسة برمجيات، وتتدرب حالياً في مجال السحابة والتقنية المالية.\n• **ماذا تبني؟** تطبيقات ويب ذكية وقابلة للتوسع: ${profile.focus.join("، ")}.\n• **بماذا؟** ${skillGroups[0]!.items.slice(0, 5).join("، ")} في الخوادم، و${skillGroups[2]!.items.join("، ")} في الذكاء الاصطناعي.\n\nأنجزت أربعة مشاريع مختارة وتحصل باستمرار على شهادات في السحابة والذكاء الاصطناعي. هل تريد التفاصيل؟`,
      suggestions: [
        { label: "المشاريع", prompt: "حدثني عن مشاريعها" },
        { label: "المهارات", prompt: "ما هي مهاراتها؟" },
        { label: "المسار", prompt: "حدثني عن مسارها" },
      ],
    },
  },
  projects: {
    fr: {
      text: () =>
        `Voici 4 projets sélectionnés :\n\n${projects.map((p) => `• **${p.title}** (${p.year}) — ${p.description}`).join("\n")}\n\nDis-moi le nom d'un projet et je te donne les détails.`,
      suggestions: [
        { label: "SmartStudy AI", prompt: "Parle-moi de SmartStudy AI" },
        { label: "AI Agent", prompt: "Parle-moi de l'AI Agent Assistant" },
        { label: "Medical", prompt: "Parle-moi du Medical Image Classifier" },
      ],
    },
    en: {
      text: () =>
        `Here are 4 selected projects:\n\n${projects.map((p) => `• **${p.title}** (${p.year}) — ${p.description}`).join("\n")}\n\nTell me a project name and I'll give you the details.`,
      suggestions: [
        { label: "SmartStudy AI", prompt: "Tell me about SmartStudy AI" },
        { label: "AI Agent", prompt: "Tell me about the AI Agent Assistant" },
        { label: "Medical", prompt: "Tell me about the Medical Image Classifier" },
      ],
    },
    ar: {
      text: () =>
        `إليك أربعة مشاريع مختارة:\n\n${projects.map((p) => `• **${p.title}** (${p.year}) — ${p.description}`).join("\n")}\n\nقل لي اسم مشروع وسأعطيك التفاصيل.`,
      suggestions: [
        { label: "SmartStudy AI", prompt: "حدثني عن SmartStudy AI" },
        { label: "AI Agent", prompt: "حدثني عن AI Agent Assistant" },
        { label: "Medical", prompt: "حدثني عن Medical Image Classifier" },
      ],
    },
  },
  skills: {
    fr: {
      text: () =>
        `Sa stack, en un coup d'œil :\n\n${skillGroups.map((group) => `• **${group.title}** — ${group.items.join(", ")}`).join("\n")}\n\nElle aime particulièrement comprendre comment les pièces s'assemblent, du modèle à l'interface.`,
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
        `أدواتها في لمحة:\n\n${skillGroups.map((group) => `• **${group.title}** — ${group.items.join("، ")}`).join("\n")}\n\nتحب تحديداً فهم كيف تتكامل الأجزاء، من النموذج إلى الواجهة.`,
      suggestions: [
        { label: "مشاريعها", prompt: "حدثني عن مشاريعها" },
        { label: "التدريب", prompt: "حدثني عن تدريبها" },
      ],
    },
  },
  experience: {
    fr: {
      text: () => `Son parcours récent :\n\n${experienceLines("fr")}\n\n${profile.summary}`,
      suggestions: [
        { label: "Études", prompt: "Parle-moi de ses études" },
        { label: "Compétences", prompt: "Quelles sont ses compétences ?" },
      ],
    },
    en: {
      text: () => `Her recent background:\n\n${experienceLines("en")}\n\n${profile.summary}`,
      suggestions: [
        { label: "Education", prompt: "Tell me about her education" },
        { label: "Skills", prompt: "What are her skills?" },
      ],
    },
    ar: {
      text: () => `مسارها الأخير:\n\n${experienceLines("ar")}\n\n${profile.summary}`,
      suggestions: [
        { label: "التعليم", prompt: "حدثني عن دراستها" },
        { label: "المهارات", prompt: "ما هي مهاراتها؟" },
      ],
    },
  },
  education: {
    fr: {
      text: () =>
        `**${education.degree}** — ${education.school}, ${education.period}.\n\n${education.detail}`,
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
        `**${education.degree}** — ${education.school}، ${education.period}.\n\n${education.detail}`,
      suggestions: [
        { label: "التدريب", prompt: "حدثني عن تدريبها" },
        { label: "الشهادات", prompt: "ما هي شهاداتها؟" },
      ],
    },
  },
  certificates: {
    fr: {
      text: () =>
        `Ses certifications :\n\n${certificates.map((c) => `• **${c.title}** — ${c.issuer}, ${c.year}`).join("\n")}\n\nUne preuve de plus qu'elle apprend en continu.`,
      suggestions: [
        { label: "Compétences", prompt: "Quelles sont ses compétences ?" },
        { label: "Contact", prompt: "Comment contacter Ghada ?" },
      ],
    },
    en: {
      text: () =>
        `Her certifications:\n\n${certificates.map((c) => `• **${c.title}** — ${c.issuer}, ${c.year}`).join("\n")}\n\nAnother sign that she never stops learning.`,
      suggestions: [
        { label: "Skills", prompt: "What are her skills?" },
        { label: "Contact", prompt: "How can I contact Ghada?" },
      ],
    },
    ar: {
      text: () =>
        `شهاداتها:\n\n${certificates.map((c) => `• **${c.title}** — ${c.issuer}، ${c.year}`).join("\n")}\n\nدليل آخر على أنها لا تتوقف عن التعلّم.`,
      suggestions: [
        { label: "المهارات", prompt: "ما هي مهاراتها؟" },
        { label: "التواصل", prompt: "كيف أتواصل مع غادة؟" },
      ],
    },
  },
  contact: {
    fr: {
      text: () =>
        `Pour échanger avec Ghada :\n\n• **Email** — ${profile.email}\n• **GitHub** — ${profile.github}\n\nSon CV est téléchargeable directement depuis le portfolio.`,
      suggestions: [
        { label: "Qui est Ghada ?", prompt: "Qui est Ghada ?" },
        { label: "Ses projets", prompt: "Parle-moi de ses projets" },
      ],
    },
    en: {
      text: () =>
        `To get in touch with Ghada:\n\n• **Email** — ${profile.email}\n• **GitHub** — ${profile.github}\n\nHer CV is downloadable directly from the portfolio.`,
      suggestions: [
        { label: "Who is Ghada?", prompt: "Who is Ghada?" },
        { label: "Her projects", prompt: "Tell me about her projects" },
      ],
    },
    ar: {
      text: () =>
        `للتواصل مع غادة:\n\n• **البريد** — ${profile.email}\n• **جيت هاب** — ${profile.github}\n\nيمكن تحميل سيرتها الذاتية مباشرة من الموقع.`,
      suggestions: [
        { label: "من هي غادة؟", prompt: "من هي غادة؟" },
        { label: "مشاريعها", prompt: "حدثني عن مشاريعها" },
      ],
    },
  },
  assistant: {
    fr: {
      text: () =>
        `Je suis **Nova** 🤖, un assistant RAG : je récupère des passages du portfolio de Ghada (profil, projets, compétences, parcours) et je compose une réponse à partir de ces sources uniquement. Pas de clé API nécessaire, et je parle français, anglais et arabe.`,
      suggestions: [
        { label: "Qui est Ghada ?", prompt: "Qui est Ghada ?" },
        { label: "Ses projets", prompt: "Parle-moi de ses projets" },
      ],
    },
    en: {
      text: () =>
        `I'm **Nova** 🤖, a RAG assistant: I retrieve passages from Ghada's portfolio (profile, projects, skills, background) and compose answers only from those sources. No API key needed, and I speak English, French and Arabic.`,
      suggestions: [
        { label: "Who is Ghada?", prompt: "Who is Ghada?" },
        { label: "Her projects", prompt: "Tell me about her projects" },
      ],
    },
    ar: {
      text: () =>
        `أنا **نوفا** 🤖، مساعد يعتمد على RAG: أسترجع مقاطع من موقع غادة (الملف الشخصي، المشاريع، المهارات، المسار) وأبني الإجابة من هذه المصادر فقط. لا يحتاج مفتاح API، وأتحدث العربية والفرنسية والإنجليزية.`,
      suggestions: [
        { label: "من هي غادة؟", prompt: "من هي غادة؟" },
        { label: "مشاريعها", prompt: "حدثني عن مشاريعها" },
      ],
    },
  },
};

function experienceLines(lang: Lang): string {
  if (lang === "fr")
    return `• **${experience[0]!.role}** — ${experience[0]!.company} (${experience[0]!.period})\n• **${experience[1]!.role}** — ${experience[1]!.period} : ${experience[1]!.detail}`;
  if (lang === "ar")
    return `• **${experience[0]!.role}** — ${experience[0]!.company} (${experience[0]!.period})\n• **${experience[1]!.role}** — ${experience[1]!.period}: ${experience[1]!.detail}`;
  return `• **${experience[0]!.role}** — ${experience[0]!.company} (${experience[0]!.period})\n• **${experience[1]!.role}** — ${experience[1]!.period}: ${experience[1]!.detail}`;
}

const DEFAULT_SUGGESTIONS: Record<Lang, Suggestion[]> = {
  fr: [
    { label: "Qui est Ghada ?", prompt: "Qui est Ghada ?" },
    { label: "Ses projets", prompt: "Parle-moi de ses projets" },
    { label: "La contacter", prompt: "Comment contacter Ghada ?" },
  ],
  en: [
    { label: "Who is Ghada?", prompt: "Who is Ghada?" },
    { label: "Her projects", prompt: "Tell me about her projects" },
    { label: "Contact her", prompt: "How can I contact Ghada?" },
  ],
  ar: [
    { label: "من هي غادة؟", prompt: "من هي غادة؟" },
    { label: "مشاريعها", prompt: "حدثني عن مشاريعها" },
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
  const hits = retrieve(query, lang);
  const intent = detectIntent(query);

  if (intent === "project") {
    const projectText = projectAnswerFor(query, lang);
    if (projectText) {
      const source = hits.find((hit) => hit.id.startsWith("project-"))?.source ?? "Projects";
      return {
        text: projectText,
        sources: [source],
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
    fr: `Je n'ai pas cette information dans le portfolio de Ghada 🤔 Je peux te parler de ses projets, de sa stack, de son parcours ou de ses certifications.`,
    en: `I don't have that in Ghada's portfolio 🤔 I can tell you about her projects, stack, background or certifications.`,
    ar: `لا تتوفر هذه المعلومة في موقع غادة 🤔 يمكنني الحديث عن مشاريعها أو أدواتها أو مسارها أو شهاداتها.`,
  }[lang];

  return { text: fallback, sources: [], suggestions: DEFAULT_SUGGESTIONS[lang], intent };
}
