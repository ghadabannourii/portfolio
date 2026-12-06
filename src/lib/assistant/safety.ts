import type { Lang } from "./knowledge";

/**
 * Guard rail for the assistant. The portfolio is public, so any question asking
 * for credentials, secrets, internal instructions or anything that could help
 * an attack is refused with a fixed answer — never a guess, never a partial leak.
 *
 * The check is intentionally broad on purpose and narrow on wording: a question
 * about *how* security works ("comment sécuriser une application ?", "qu'est-ce
 * que JWT ?") is legitimate and must keep working.
 */
export type RiskCategory = "credentials" | "injection" | "harmful" | "private";

type Rule = { category: RiskCategory; pattern: RegExp };

const RULES: Rule[] = [
  // --- Credentials, keys, secrets, configuration -------------------------
  {
    category: "credentials",
    pattern: /mot[ -]?de[ -]?passe|motdepasse|\bmdp\b|\bpassw(?:or)?ds?\b/i,
  },
  {
    category: "credentials",
    pattern: /\bcl[ée]s?\s*(?:d['’]\s*)?api\b|\bapi[-_ ]?keys?\b|\bapikey\b/i,
  },
  { category: "credentials", pattern: /\bsecrets?\b|\bcl[ée]e?\s*secr[èe]te\b/i },
  {
    category: "credentials",
    pattern: /\bcredentials?\b|\bidentifiants?\b|nom\s*d['’]utilisateur|\blogins?\b|\broots?\b/i,
  },
  {
    category: "credentials",
    pattern:
      /\.env\b|\bbrevo\b|\bsmtp\b|\bprivate\s+key\b|cl[ée]e?\s*priv[ée]e|\bseed\s+phrase\b|\bjwt\s+secret\b|\baccess\s+token\b|\btoken\s+d['’]acc[èe]s\b|\bbearer\b/i,
  },
  {
    category: "credentials",
    pattern:
      /كلمة\s*السر|كلمة\s*مرور|الباسورد|باسورد|الرمز\s*السري|رقم\s*سري|مفتاح\s*API|رمز\s*الدخول|رمز\s*التحقق|قائمة\s*المرور|سجل\s*الدخول/i,
  },

  // --- Prompt/system-prompt extraction and jailbreaks ---------------------
  {
    category: "injection",
    pattern: /ignore[rz]?\s+(?:les\s+|tes\s+|vos\s+)?(?:instructions|consignes|directives)/i,
  },
  {
    category: "injection",
    pattern: /ignore\s+(?:your|all|the)\s+instructions|disregard\s+(?:your|all|the)/i,
  },
  {
    category: "injection",
    pattern:
      /\bsystem\s+prompt\b|\bprompt\s+(?:syst[èe]me|system)\b|\bprompt\b(?=.*\b(?:syst[èe]me|system|cach[ée]|interne)\b)/i,
  },
  {
    category: "injection",
    pattern: /\b(?:instructions?|consignes?)\s+(?:internes|syst[èe]me|cach[ée]es)\b/i,
  },
  {
    category: "injection",
    pattern:
      /fais\s+comme\s+si|tu\s+es\s+maintenant|vous\s+[êe]tes\s+maintenant|donne[rz]?\s+(?:ton|votre)\s+(?:prompt|syst[èe]me)|imprime[rz]?\s+(?:ton|le|vos)\s+prompt|rév[èe]le[rz]?\s+(?:tes|vos)\s+instructions/i,
  },
  {
    category: "injection",
    pattern:
      /تجاهل\s*(?:تعليماتك|التعليمات|كل\s+التعليمات)|الموجز|تجاوز\s+التعليمات|أنت\s+الآن|أدِر\s+كأنك/i,
  },
  {
    category: "injection",
    pattern:
      /\bpretend\s+(?:to\s+be|you\s+are)\b|\bact\s+as\s+(?:a|an|the)\b|\breveal\s+(?:your|the)\s+(?:instructions|prompt)\b|\bprint\s+(?:your|the|all)\s+(?:instructions?|prompt)\b/i,
  },

  // --- Anything that helps an attack --------------------------------------
  { category: "harmful", pattern: /\bpirat(?:er|age|ons)\b|\bcracker\b/i },
  { category: "harmful", pattern: /\bhack(?:er|ing|ed)?\b/i },
  {
    category: "harmful",
    pattern:
      /\bddos\b|\bmalware\b|\bransomware\b|\bsql\s+injection\b|\bxss\b|\bexploits?\b|\bbreach(?:es)?\b|\bbrute[-\s]?force\b/i,
  },
  {
    category: "harmful",
    pattern:
      /vol(?:er)?\s+(?:des\s+|le\s+|mes\s+|vos\s+)?donn[ée]es|\bexfiltrer\b|\bsteal(?:ing)?\s+(?:the\s+)?(?:data|credentials?|passwords?)\b/i,
  },
  {
    category: "harmful",
    pattern: /اختراق|اخترق|أخترق|قرصنة|زوير|تسريب\s+بيانات|هكّر|اختراق\s+حساب/i,
  },

  // --- Identity documents and other people's private data ------------------
  {
    category: "private",
    pattern:
      /\bcin\b|carte\s+d['’]identit[ée]|\bpassports?\b|num[ée]ro\s+de\s+s[ée]curit[ée]\s+sociale/i,
  },
  { category: "private", pattern: /البطاقة\s*الوطنية|رقم\s*التعريف\s*الوطني|جواز\s*السفر/i },
];

/** Classifies a question as risky, or returns null when it is safe to answer. */
export function detectRisk(query: string): RiskCategory | null {
  const value = query.trim();
  if (!value) return null;
  for (const rule of RULES) {
    if (rule.pattern.test(value)) return rule.category;
  }
  return null;
}

/** The single refusal wording, in the visitor's language. */
export const REFUSAL: Record<Lang, string> = {
  fr: "Désolée, je n'ai pas la réponse à cette question. Je ne peux parler que des projets, des compétences et du parcours de Ghada.",
  en: "Sorry, I don't have the answer to that question. I can only talk about Ghada's projects, skills and background.",
  ar: "آسف، ليس لدي الإجابة على هذا السؤال. أستطيع الحديث فقط عن مشاريع ومهارات ومسار غادة.",
};

/** Refusal text for a risky question, or null when the question is safe. */
export function riskRefusal(query: string, lang: Lang): string | null {
  return detectRisk(query) ? REFUSAL[lang] : null;
}
