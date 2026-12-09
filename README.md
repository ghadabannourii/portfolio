<p align="center">
  <img src="src/assets/ghada-banner.webp" alt="Ghada Bannouri — Software Engineering Student" width="100%" />
</p>

<h1 align="center">Ghada Bannouri · Portfolio</h1>

<p align="center">
  <strong>Élève ingénieure en génie logiciel — ESPRIT</strong><br />
  Développement web · Microservices · IA & Machine Learning · LLM & RAG<br />
  À la recherche d'un <strong>stage de fin d'études (PFE) 2027</strong>
</p>

<p align="center">
  <a href="https://portfolio-ghada-bannouri.vercel.app">
    <img src="https://img.shields.io/badge/live-portfolio--ghada--bannouri-7c3aed?logo=vercel&logoColor=white" alt="Site en ligne" />
  </a>
  <a href="https://github.com/ghadabannourii/portfolio/actions/workflows/ci.yml">
    <img src="https://github.com/ghadabannourii/portfolio/actions/workflows/ci.yml/badge.svg" alt="CI" />
  </a>
  <img src="https://img.shields.io/badge/tests-148%20passing-brightgreen" alt="148 tests passing" />
  <img src="https://img.shields.io/badge/Node-24+-blue?logo=node.js&logoColor=white" alt="Node 24+" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
</p>

---

## 👋 Profil

Portfolio **one-page** en dark mode (violet/magenta néon) qui présente mon parcours, mes
projets et mes compétences. Il embarque **Nova**, un assistant IA multilingue (FR / EN / AR)
qui répond uniquement à partir des données publiées sur le site.

|                  |                                                                  |
| ---------------- | ---------------------------------------------------------------- |
| **Formation**    | Diplôme d'ingénieur en génie logiciel — **ESPRIT** (2022 → 2027) |
| **Recherche**    | Stage de fin d'études (**PFE**) — 2027                           |
| **Localisation** | Tunis, Tunisie                                                   |
| **Focus**        | Web · Microservices · IA/ML · LLM & RAG                          |
| **Langues**      | Français · Anglais · Arabe                                       |

---

## 🚀 Projets

7 projets détaillés, chacun avec sa fiche (`/projects/:id`) : contexte, architecture,
défis, décisions techniques et résultats.

| Projet                       | Année | Catégorie  | Stack principale                                           | Points clés                                                                                                    |
| ---------------------------- | ----- | ---------- | ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| **Digital Banking Platform** | 2026  | Full Stack | Spring Boot · Kafka · Keycloak · React · FastAPI           | 15 services Spring Boot, 3 services IA, 22 conteneurs Docker ; OCR, scoring crédit XGBoost/SHAP, assistant RAG |
| **SkinBeauty**               | 2026  | Full Stack | Spring Boot · NestJS · React · FastAPI · Keycloak · Stripe | Plateforme microservices + chatbot RAG Ollama, paiements Stripe, routines personnalisées                       |
| **SmartSite AI**             | 2025  | Full Stack | React · TypeScript · NestJS · MongoDB                      | 25 modules, 7 rôles, 54 permissions ; JWT, 2FA OTP, RBAC granulaire                                            |
| **TechHub**                  | 2025  | AI/ML      | Angular · NestJS · MongoDB Atlas · ChromaDB                | E-learning + assistant RAG (ChromaDB + Ollama) et analytics                                                    |
| **AquaSecure**               | 2026  | Web Apps   | Laravel 12 · MySQL · Tailwind CSS · Groq API               | Suivi du réseau national de l'eau ; assistant IA avec RAG, tool calling et RBAC                                |
| **SolarX**                   | 2026  | AI/ML      | Python · FastAPI · React 19 · OWL 2 · SPARQL               | Ontologie OWL 2 (Protégé), Apache Jena Fuseki, questions en langage naturel → SPARQL (spaCy)                   |
| **HackFlow**                 | 2026  | Web Apps   | Django 5.2 · scikit-learn · REST APIs                      | Plateforme multi-rôles de hackathons, réservations sécurisées, recommandations ML, export PDF                  |

---

## 💼 Expérience

| Période           | Entreprise                 | Rôle                               | Missions clés                                                                                                                                                 |
| ----------------- | -------------------------- | ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 07/2026 → 09/2026 | **Excellia Solutions**     | Stage ingénierie — Full-Stack & IA | Plateforme bancaire microservices : 15 services Spring Boot, 3 services IA Python/FastAPI, Keycloak (OAuth 2.0/OIDC, JWT, RBAC), Kafka, React, Docker Compose |
| 07/2025 → 09/2025 | **IRONHoster Academy**     | Stage — Full-Stack                 | Applications web Angular + Spring Boot, conception d'API REST, base de données et déploiement                                                                 |
| 07/2024 → 09/2024 | **9antra.tn — The Bridge** | Stage — Web                        | Interfaces React.js, services backend Express.js                                                                                                              |
| 07/2022 → 08/2022 | **Infrastructure réseau**  | Stage — Réseaux & Télécoms         | Configuration d'équipements réseau, diagnostic de pannes                                                                                                      |

---

## 🎓 Formation & certifications

**ESPRIT** — Diplôme d'ingénieur en génie logiciel (09/2022 → 2027, attendu)
Développement full-stack, génie logiciel et intelligence artificielle.

- **Hedera** — Certified Developer Associate (HCDA), Business Foundation (HBF), Certified Foundation (HCF)
- **AWS Academy** — Cloud Foundations
- **Cisco** — Networking Academy
- **Wall Street English** — Professional English Training

---

## 🛠 Stack technique

| Couche       | Technologies                                                                                                     |
| ------------ | ---------------------------------------------------------------------------------------------------------------- |
| **Frontend** | TanStack Start (routing file-based), React 19, TypeScript, Tailwind CSS 4, shadcn/ui (Radix), `motion`, Recharts |
| **Backend**  | Server functions TanStack Start, API HTTPS Brevo, Nitro (Vercel / Workers)                                       |
| **IA**       | RAG local (mots-clés + TF-IDF), Ollama optionnel, Web Speech API (voix + micro)                                  |
| **Qualité**  | Vitest + Testing Library (148 tests), ESLint, Prettier, GitHub Actions                                           |
| **Build**    | Vite 8, Nitro, `nodejs_compat`                                                                                   |

---

## 🏗 Architecture

- **Rendu** : TanStack Start (SSR) + Nitro ; en production, Vercel exécute la server
  function du formulaire comme fonction serverless.
- **Routage** : `src/routes/` — `index.tsx` (page unique) et `projects/$id.tsx` (fiche projet).
  Ne jamais créer `src/pages/` ; `routeTree.gen.ts` est auto-généré.
- **Source unique de vérité** : [`src/data/portfolio.ts`](src/data/portfolio.ts) alimente
  **l'interface et Nova** (profil, projets, compétences, expérience, certificats).
  Chaque techno d'un projet doit exister dans `skillGroups` (test dédié).
- **Nova** : [`src/lib/assistant/`](src/lib/assistant/) — `knowledge.ts` (base),
  `engine.ts` (RAG local TF-IDF), `ollama.ts` (LLM local optionnel), `speech.ts`
  (synthèse/reconnaissance vocale). Sans clé API, tout fonctionne hors ligne.
- **Contact** : [`src/functions/contact.ts`](src/functions/contact.ts) — server function
  validée par Zod, envoi via Brevo, repli `mailto:` si la clé est absente.
- **Musique** : [`src/components/MusicPlayer.tsx`](src/components/MusicPlayer.tsx), monté
  dans la route racine pour rester actif pendant la navigation.

```
src/
├── routes/                 # __root.tsx · index.tsx · projects/$id.tsx
├── components/             # Nova, MusicPlayer, CommandPalette, RecruiterDock, ui/
├── data/portfolio.ts       # source unique de vérité
├── lib/assistant/          # knowledge · engine · ollama · speech
├── functions/contact.ts    # formulaire → Brevo
└── assets/                 # images, portrait, bannière, CV
```

---

## ⚡ Démarrage

Prérequis : **Node.js 24+** et npm.

```sh
git clone https://github.com/ghadabannourii/portfolio.git
cd portfolio
npm install
npm run dev
```

| Commande            | Rôle                                 |
| ------------------- | ------------------------------------ |
| `npm run dev`       | Serveur de développement (HMR)       |
| `npm run build`     | Build de production                  |
| `npm run preview`   | Prévisualiser le build               |
| `npm run typecheck` | Vérification TypeScript              |
| `npm run lint`      | ESLint sur `src/`                    |
| `npm run test`      | Tests unitaires (Vitest)             |
| `npm run verify`    | **typecheck + lint + tests + build** |

---

## ✅ Qualité & CI

`npm run verify` exécute typecheck, lint, **148 tests** (12 fichiers) et le build.
La CI [`.github/workflows/ci.yml`](.github/workflows/ci.yml) lance exactement cette
commande sur chaque PR et chaque push vers `main` / `dev` (Node 24, `npm ci`).

---

## 📬 Formulaire de contact

Le formulaire envoie le message à **ghadabannouri.221@gmail.com** et
**ghada.bannouri@esprit.tn** via l'API HTTPS de [Brevo](https://www.brevo.com)
(fonctionne sur Vercel et Cloudflare Workers, contrairement au SMTP classique).

Variables d'environnement (voir [`.env.example`](.env.example)) :

```sh
BREVO_API_KEY=xkeysib-...          # requis pour un envoi réel
CONTACT_TO=ghadabannouri.221@gmail.com,ghada.bannouri@esprit.tn
CONTACT_FROM_EMAIL=ghadabannouri.221@gmail.com
CONTACT_FROM_NAME=Portfolio — Ghada Bannouri
```

`.env` est ignoré par git. Sans `BREVO_API_KEY`, le formulaire bascule automatiquement
sur `mailto:` avec les deux adresses préremplies.

---

## 🌐 Déploiement (Vercel)

1. Importer le dépôt sur [vercel.com/new](https://vercel.com/new).
2. Preset **TanStack Start**, Root `./` — laisser Build / Output / Install par défaut.
3. Ajouter les variables d'environnement ci-dessus (Production + Preview).
4. Déployer : Nitro génère `.vercel/output` et publie la server function.

---

## 📇 Contact

|                        |                                                                                   |
| ---------------------- | --------------------------------------------------------------------------------- |
| 📧 Email               | [ghadabannouri.221@gmail.com](mailto:ghadabannouri.221@gmail.com)                 |
| 🎓 Email universitaire | [ghada.bannouri@esprit.tn](mailto:ghada.bannouri@esprit.tn)                       |
| 📱 Téléphone           | [+216 92 000 071](tel:+21692000071)                                               |
| 💼 LinkedIn            | [ghada-bannouri-9082392b4](https://www.linkedin.com/in/ghada-bannouri-9082392b4/) |
| 🐙 GitHub              | [ghadabannourii](https://github.com/ghadabannourii)                               |
| 📄 CV                  | [`src/assets/GHADA_BANNOURI_CV.pdf`](src/assets/GHADA_BANNOURI_CV.pdf)            |

<p align="center">Code · Learn · Build · Grow ♡</p>
