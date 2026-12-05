<p align="center">
  <img src="src/assets/ghada-banner.webp" alt="Ghada Bannouri — Software Engineering Student" width="100%" />
</p>

<h1 align="center">Ghada Bannouri — Portfolio</h1>

<p align="center">
  Portfolio <strong>one-page</strong> en dark mode violet/magenta néon — glassmorphism,
  animations au scroll et assistant IA local.<br />
  7 projets détaillés · <strong>Nova</strong> (RAG local + Ollama optionnel) · 3 langues (FR / EN / AR)
</p>

<p align="center">
  <a href="https://github.com/ghadabannourii/portfolio/actions/workflows/ci.yml"><img src="https://github.com/ghadabannourii/portfolio/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
  <img src="https://img.shields.io/badge/tests-62%20passing-brightgreen" alt="62 tests passing" />
  <img src="https://img.shields.io/badge/Node-24+-blue" alt="Node 24+" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
  <a href="https://lovable.dev"><img src="https://img.shields.io/badge/Built%20with-Lovable-EC4899" alt="Built with Lovable" /></a>
</p>

---

## ✨ Ce que contient le site

| Section          | Contenu                                                                                     |
| ---------------- | ------------------------------------------------------------------------------------------- |
| **Home**         | Hero avec typing animation, badges flottants, CTA, photo en halo pulsé                      |
| **About**        | Présentation, timeline éducation/expérience, traits (Problem Solver, Dream Big…)            |
| **Skills**       | Grille de badges technologiques avec filtres cliquables par catégorie                       |
| **Experience**   | Stages (Excellia Solutions, IRONHoster, 9antra.tn…) et projets personnels                   |
| **Projects**     | 7 cartes glassmorphism, filtres par catégorie, page détaillée `/projects/:id`               |
| **Certificates** | 6 certifications (Hedera HCDA/HBF/HCF, AWS, Cisco, English) + statut _Available on request_ |
| **Ask Nova**     | Assistant IA vocal multilingue (voir ci-dessous)                                            |
| **Contact**      | Formulaire e-mail réel (backend Brevo) + liens GitHub / LinkedIn / CV                       |

### Fonctionnalités transversales

- 🎵 **Lecteur de musique flottant** — bouton fixe en bas à droite, iframe YouTube IFrame API
  en boucle, égaliseur animé, halo qui respire, volume au survol.
- 🔍 **Signal hunt** — 5 signaux cachés dans les sections, compteur dans la navbar,
  notifications toast, mémorisation dans la session.
- ⌘K **Palette de commandes** (`⌘K` / `Ctrl+K`) — naviguer, ouvrir Nova, télécharger le CV,
  envoyer un e-mail.
- 📖 **Barre de progression de lecture** et indicateur de section actif dans la navbar
  (menu hamburger + panneau latéral sur mobile).
- 🌍 **Multilingue FR / EN / AR** — détection de la langue de la question pour Nova,
  traductions disponibles pour les projets, les certificats et l'interface.
- 📬 **Formulaire de contact réel** — envoi par API HTTPS vers les deux boîtes aux lettres,
  repli automatique sur `mailto:` sans clé API.

---

## 🧠 Nova — l'assistant IA

Nova est un assistant vocal qui connaît le profil de Ghada. **Par défaut, il fonctionne
entièrement en local : aucune clé API, aucun appel réseau.**

| Élément                   | Détail                                                                                                                     |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| **Base de connaissances** | [`src/lib/assistant/knowledge.ts`](src/lib/assistant/knowledge.ts) — profil, projets, compétences, expérience, certificats |
| **Moteur de recherche**   | [`src/lib/assistant/engine.ts`](src/lib/assistant/engine.ts) — mots-clés + TF-IDF, composition des réponses                |
| **Langues**               | FR / EN / AR, avec détection automatique de la langue de la question                                                       |
| **Voix**                  | Synthèse vocale du navigateur (`fr-FR`, `en-US`, `ar-SA`), découpage en phrases, vitesse réglable, rejeu par message       |
| **Micro**                 | Reconnaissance vocale quand le navigateur la prend en charge (résultats intermédiaires inclus)                             |

### Moteur de réponse : RAG local ou Ollama

Le panneau **Réglages** de Nova permet de choisir le moteur :

- **RAG local** (par défaut) : réponses déterministes, hors ligne, sans clé API.
- **Ollama** : si un démon Ollama tourne sur `http://localhost:11434`, Nova détecte
  automatiquement les modèles installés et sélectionne le meilleur disponible. L'adresse
  et le modèle sont mémorisés dans le navigateur. Le contexte envoyé au modèle vient
  exactement du même index RAG que le mode local (`retrieveDocs`), et le prompt impose la
  langue (FR / EN / AR) et interdit toute invention. Si Ollama ne répond pas, Nova revient
  automatiquement au RAG local avec une notice discrète dans la conversation.

Modèles recommandés, par ordre de préférence : `qwen2.5:7b`, `qwen2.5:3b`, `qwen3:8b`,
puis `llama3.3`, `llama3.2`, `mistral:latest`. Qwen est le meilleur choix pour le
français, l'anglais et l'arabe (`ollama pull qwen2.5:3b`, ~2 Go) ; le modèle déjà
présent (`llama3.2:latest`) fonctionne très bien en attendant.

La voix privilégie une voix **natural / online / google**, sinon une voix locale, puis
décompose chaque réponse en phrases (pitch 1.12, rate 1.04) : la prononciation est plus
naturelle et les longues réponses ne se figent plus dans Chrome. Le Markdown, les émojis
et les tirets sont retirés avant lecture. Quand aucune voix arabe n'est installée dans le
navigateur (cas fréquent sur Windows), Nova tente automatiquement une **voix arabe en
ligne** — sans clé API — via [`src/lib/assistant/onlineSpeech.ts`](src/lib/assistant/onlineSpeech.ts) ;
cette option est désactivable dans les réglages.

---

## 🛠 Stack technique

| Couche      | Technologies                                                          |
| ----------- | --------------------------------------------------------------------- |
| Framework   | TanStack Start (file-based routing), React 19, TypeScript             |
| Styles & UI | Tailwind CSS 4, shadcn/ui (Radix UI), `motion` (animations), Recharts |
| Qualité     | Vitest + Testing Library, ESLint, Prettier, GitHub Actions            |
| IA          | RAG local (mots-clés + TF-IDF), Ollama optionnel, Web Speech API      |
| Backend     | Server functions TanStack Start, API HTTPS Brevo, Cloudflare Workers  |
| Build       | Vite 8, Nitro, `nodejs_compat`                                        |

---

## 📁 Structure du projet

```
src/
├── routes/                 # Routage TanStack Start (fichiers = routes)
│   ├── __root.tsx          #   layout racine (shell de l'application)
│   ├── index.tsx           #   page unique : Hero → … → Contact
│   └── projects/$id.tsx    #   fiche détaillée d'un projet
├── components/             # Nova, SignalHunt, CommandPalette, RecruiterDock,
│   │                       # VisualEffects + composants ui/ (shadcn)
├── data/
│   └── portfolio.ts        # ⭐ SOURCE UNIQUE DE VÉRITÉ (voir plus bas)
├── lib/
│   ├── assistant/          # knowledge.ts, engine.ts, ollama.ts,
│   │                       # speech.ts, onlineSpeech.ts (+ tests)
│   └── …                   # utils, mailto, capture d'erreurs
├── assets/                 # images des projets, portrait, bannière, CV
└── functions/contact.ts    # fonction serveur du formulaire (Brevo)

.github/workflows/ci.yml    # CI : typecheck + lint + tests + build
docs/lovable-prompt.md      # prompt initial (cahier des charges)
.lovable/plan/              # plans de développement Lovable
```

> Voir aussi [`src/routes/README.md`](src/routes/README.md) pour les conventions de routage
> (ne jamais créer `src/pages/`, `routeTree.gen.ts` est auto-généré).

---

## 🚀 Démarrage rapide

Prérequis : **Node.js 24+** et npm — [installer avec nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone https://github.com/ghadabannourii/portfolio.git
cd portfolio
npm i
npm run dev        # ouvrir l'URL affichée dans le terminal
```

| Commande            | Rôle                                                      |
| ------------------- | --------------------------------------------------------- |
| `npm run dev`       | serveur de développement (HMR)                            |
| `npm run build`     | build de production                                       |
| `npm run preview`   | prévisualiser le build                                    |
| `npm run typecheck` | vérification TypeScript (`tsc --noEmit`)                  |
| `npm run lint`      | analyse ESLint sur `src/`                                 |
| `npm run test`      | tests unitaires (Vitest) — `test:watch` en mode watch     |
| `npm run format`    | formatage Prettier de tout le dépôt                       |
| `npm run verify`    | **typecheck + lint + tests + build** (une seule commande) |

---

## ✅ Qualité & CI

```sh
npm run verify      # typecheck + lint + tests + build (62 tests unitaires)
```

La CI [`.github/workflows/ci.yml`](.github/workflows/ci.yml) exécute exactement cette
commande sur **chaque pull request** et sur **chaque push vers `main` et `dev`** (Node 24,
`npm ci`), et échoue si une seule étape échoue. Le badge en haut du fichier reflète son
état en direct.

---

## 🔁 Source unique de vérité

Toutes les informations affichées — profil, projets, compétences, expérience,
certificats, signaux — vivent dans **[`src/data/portfolio.ts`](src/data/portfolio.ts)**.

L'interface **et** l'assistant Nova lisent ce fichier : modifiez-le une seule fois et les
deux se mettent à jour (y compris les traductions FR / AR, les filtres de compétences et
les réponses de Nova).

Points d'attention :

- Chaque technologie d'un `stack` de projet **doit** exister dans `skillGroups`,
  sinon le test _« defines every project technology in the skills catalogue »_ échoue.
- Les images des projets sont posées dans `src/assets/` puis importées en haut du fichier.
- Le fil des projets est trié dans l'ordre du tableau : `banking-platform`,
  `skinbeauty`, `smartsite`, `techhub`, `aquasecure`, `solarx`, `hackflow`.

---

## 📬 Formulaire de contact (backend e-mail)

Le formulaire n'ouvre plus l'application mail : il envoie la demande à
`ghadabannouri.221@gmail.com` **et** `ghada.bannouri@esprit.tn` via l'API HTTPS de
[Brevo](https://www.brevo.com). Ce choix fonctionne sur Cloudflare Workers (le runtime de
build de ce projet) et sur Vercel, contrairement au SMTP classique (Gmail/nodemailer) qui
ne peut pas ouvrir de socket TCP sur Workers.

### Configuration locale

1. Créer un compte Brevo gratuit.
2. Vérifier l'adresse expéditrice dans **Senders & IP** (par exemple votre Gmail).
3. Créer une clé API dans **SMTP & API → API Keys**.
4. Copier `.env.example` en `.env` et renseigner :

```sh
BREVO_API_KEY=xkeysib-...
CONTACT_TO=ghadabannouri.221@gmail.com,ghada.bannouri@esprit.tn
CONTACT_FROM_EMAIL=ghadabannouri.221@gmail.com
CONTACT_FROM_NAME=Portfolio — Ghada Bannouri
```

`.env` est ignoré par git : la clé ne sera jamais committée.

### Déploiement

Sur Vercel ou Cloudflare, ajouter les mêmes variables dans les réglages d'environnement du
projet (ne pas uploader `.env`). Sans `BREVO_API_KEY`, le formulaire retombe
automatiquement sur `mailto:` avec les deux adresses préremplies au lieu d'échouer
silencieusement.

Sur Cloudflare Workers (la cible de build actuelle), déclarer la clé comme secret du
Worker plutôt que dans le code :

```sh
npx wrangler secret put BREVO_API_KEY
```

Le build active `nodejs_compat`, donc `process.env.BREVO_API_KEY` est bien lu à
l'exécution (les autres variables `CONTACT_*` sont optionnelles).

> Le quota gratuit Brevo permet 300 e-mails par jour, largement suffisant pour un portfolio.

---

## 🌐 Déploiement

### Cloudflare Workers (cible actuelle)

Le build produit un bundle Nitro prêt à déployer (`.output/`) :

```sh
npm run build
npx nitro deploy --prebuilt
```

### Vercel

Aucune configuration Vercel n'est versionnée dans ce dépôt : le réglage se fait ensuite
directement dans le dashboard Vercel, une fois la CI verte.

1. Attendre que `npm run verify` passe sur `dev` / `main`.
2. Sur [vercel.com/new](https://vercel.com/new), importer le dépôt GitHub.
3. Laisser Vercel détecter TanStack Start / Nitro et utiliser `npm run build`.
   Seule `BREVO_API_KEY` est nécessaire pour le formulaire de contact (facultative :
   sans elle, le formulaire bascule sur `mailto:`).
4. Déployer depuis la branche `dev`. Les _preview deployments_ sont activés pour chaque PR.

---

## 🔗 Built with Lovable

This project was built with [Lovable](https://lovable.dev).

Continuez à développer dans l'[éditeur Lovable](https://lovable.dev/projects/67693a06-1ec4-47bd-91e1-23ad5cc94dec).

- **Ship faster** : décrivez ce que vous voulez construire, Lovable génère le code.
- **Stay in sync** : chaque changement fait dans Lovable est committé dans ce dépôt.
- **Full ownership** : ce code vous appartient — poussez sur `main` et vos changements
  remontent dans Lovable, prêts pour le prompt suivant.

> ⚠️ N'écrasez jamais l'historique déjà poussé (pas de force-push ni de rebase sur les
> commits publiés) : cela réécrirait l'historique côté Lovable.

---

## 📄 Annexe

- [`docs/lovable-prompt.md`](docs/lovable-prompt.md) — prompt initial (cahier des charges
  complet : direction artistique, sections, animations, contenus).
- [`.lovable/plan/`](.lovable/plan/) — plans de développement successifs.

---

## 📇 Coordonnées

|                        |                                                                                   |
| ---------------------- | --------------------------------------------------------------------------------- |
| 📧 Email               | [ghadabannouri.221@gmail.com](mailto:ghadabannouri.221@gmail.com)                 |
| 🎓 Email universitaire | [ghada.bannouri@esprit.tn](mailto:ghada.bannouri@esprit.tn)                       |
| 📱 Téléphone           | [+216 92 000 071](tel:+21692000071)                                               |
| 💼 LinkedIn            | [ghada-bannouri-9082392b4](https://www.linkedin.com/in/ghada-bannouri-9082392b4/) |
| 🐙 GitHub              | [ghadabannourii](https://github.com/ghadabannourii)                               |

<p align="center">Code · Learn · Build · Grow ♡</p>
