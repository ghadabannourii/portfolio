# Ghada's Tech Showcase

# Prompt à copier-coller dans Lovable (version enrichie)

---

Crée un site portfolio one-page ultra moderne pour **Ghada Bannouri**, étudiante en 4ème année Génie Logiciel spécialisée en développement web, actuellement en stage chez Excellia Solutions (Cloud & Fintech). Style **premium, dark mode violet/magenta néon**, catchy, pensé pour convaincre un recruteur en quelques secondes de scroll. Le site doit inclure une **musique de fond**, des **démos de projets avec liens GitHub**, et une **section certificats**.

## 🎨 Direction artistique

- **Palette** : fond très sombre (#0D0714 / #150A24), dégradés violet → magenta → rose fuchsia (#7B2CBF → #C026D3 → #EC4899). Blanc pur pour les titres, gris clair (#C9C3D4) pour le texte secondaire.
- **Style** : glassmorphism (cartes en verre dépoli, `backdrop-filter: blur`), bordures fines lumineuses (glow violet au hover), blobs flous en arrière-plan qui bougent lentement.
- **Typographie** : police display bold pour les titres (type Space Grotesk / Clash Display / Poppins), police lisible pour le texte (Inter/Manrope). "Bannouri" en dégradé rose-violet.
- **Icônes** : logos officiels pour chaque techno (Python, LLM, RAG, Spring Boot, .NET, NestJS, FastAPI, React, Next.js, MySQL, MongoDB, PostgreSQL, LangChain, OpenAI) en badges arrondis, glow au survol.
- Petites notes manuscrites roses dispersées : "Dream. Code. Build ♡", "Code. Innovate. Impact ♡", "From idea to impact ♡", "Build Something Great ♡".

## 🧭 Navbar (sticky, devient floue au scroll)

Logo `</> Ghada Bannouri` à gauche | liens : Home · About · Skills · Projects · Certificates · Demo · Contact | bouton pill dégradé "⬇ Download CV" à droite.

- Indicateur animé qui glisse sous le lien actif.
- Sur mobile : menu hamburger animé, panneau latéral qui glisse depuis la droite (slide-in), fond glassmorphism.

## 🎵 Lecteur de musique de fond (flottant, discret)

- Ajouter un **bouton musical flottant** en bas à droite de l'écran (cercle glassmorphism ~56px, icône 🎵), toujours visible en `position: fixed`, au-dessus de tout le contenu.
- Intégrer la musique via un **lecteur YouTube caché** (iframe `youtube.com/embed/xAR6N9N8e6U?autoplay=0&loop=1&playlist=xAR6N9N8e6U`), invisible à l'écran (taille 0 ou `display:none` mais fonctionnel via l'API YouTube IFrame), contrôlé en JS par le bouton flottant.
- Comportement : au premier clic sur le bouton, la musique démarre en boucle (les navigateurs bloquent l'autoplay avec son tant qu'il n'y a pas d'interaction, donc prévoir ce bouton comme déclencheur). Un second clic met en pause.
- Animation : quand la musique joue, afficher 3 petites barres façon égaliseur audio qui rebondissent en boucle à côté de l'icône (`keyframes` height animées, décalées). Quand en pause, les barres sont figées.
- Le bouton pulse doucement (halo lumineux qui respire) pour attirer l'œil sans être intrusif.
- Ajouter un slider discret (volume) qui apparaît au survol du bouton.

## 1️⃣ Section Hero

- Badge pill "🚀 Hello, I'm 👋".
- Titre géant "Ghada Bannouri" avec effet typing animation (lettre par lettre) au chargement.
- Sous-titre "Software Engineering Student" en dégradé animé (shine qui glisse en boucle).
- Tagline "Building intelligent • Scalable • Modern Web Applications" en fade-in mot par mot (stagger).
- 4 badges flottants : Web Development, AI & Machine Learning, LLM & RAG, Tool Calling (animation float verticale douce, décalée).
- 2 CTA : "🚀 View My Projects" (rempli, dégradé, halo pulsé au hover, scale 1.05) et "✉️ Contact Me" (outline qui se remplit au hover).
- Photo à droite (utiliser l'image fournie) dans une forme arrondie avec halo pulsé en fond, blobs flous en parallax léger, mini-icônes flottantes autour (`</>`, cœur, roue crantée).
- Particules/étoiles scintillantes discrètes en arrière-plan.

## 2️⃣ Section "My Skills"

- Grille de badges tech (Spring Boot, NestJS, React JS, Django, Laravel, MongoDB, MySQL, PostgreSQL, LLM, RAG, Tool Calling, Python, .NET, FastAPI), apparition en scroll-reveal avec stagger.
- Hover : léger soulèvement + glow + petit rebond de l'icône.
- Illustration décorative (laptop, écouteurs, manette, plante) + note manuscrite "Code. Innovate. Impact ♡".

## 3️⃣ Section "Top Projects" (avec démo + GitHub pour chaque projet)

- Filtres pill cliquables : All / Web Apps / AI/ML / Full Stack, transition fade au clic.
- 4 cartes projets glassmorphism, tag coloré en overlay ("Full Stack", "AI/ML") :
  1. **SmartStudy AI** — plateforme d'apprentissage IA, plans d'étude personnalisés, RAG pour Q&A documents. Tags : Next.js, Spring Boot, PostgreSQL.
  2. **Medical Image Classifier** — CNN pour détecter des maladies sur images médicales. Tags : Python, TensorFlow, Flask.
  3. **E-commerce Platform** — paiement intégré, inventaire temps réel. Tags : Spring Boot, React, MySQL.
  4. **AI Agent Assistant** — système multi-agents LLM, RAG, tool calling. Tags : LangChain, OpenAI, NestJS.
- Chaque carte a **deux boutons clairement visibles** :
  - "▶ Live Demo" → ouvre le lien de démo (vidéo ou déploiement live) dans une modale ou un nouvel onglet.
  - "🐙 View on GitHub" → lien direct vers le repo GitHub (icône GitHub officielle, ouvre un nouvel onglet).
  - Prévoir des variables/placeholders faciles à remplacer : `{{demo_link_1}}`, `{{github_link_1}}`, etc. pour chaque projet.
- Animation carte : tilt 3D léger qui suit la souris, zoom léger de l'image, icône flèche "↗" en fade-in au hover.
- Apparition en fade + slide-up au scroll, stagger 0.1s entre cartes.

## 4️⃣ Section "Certificates" (nouvelle section)

- Titre "🎓 Certificates & Achievements" + sous-titre "Continuous learning, continuous growth".
- Grille de cartes certificats (glassmorphism, format portrait ou carte horizontale) contenant :
  - Miniature/badge du certificat (image ou icône de la plateforme émettrice : Coursera, Udemy, Microsoft, AWS, etc. — utiliser des placeholders faciles à remplacer par les vraies images).
  - Titre du certificat.
  - Organisme émetteur + date.
  - Bouton "🔗 View Certificate" qui ouvre le PDF/lien du certificat dans un nouvel onglet.
- Animation : cartes en fade + slide-up au scroll, hover = léger zoom + glow doré/violet sur la bordure (pour rappeler la notion de "réussite").
- Prévoir un carrousel horizontal scrollable sur mobile (swipe) si plus de 4 certificats.

## 5️⃣ Section "Watch My Demo" (démo globale du portfolio/projets)

- Bloc vidéo avec thumbnail, bouton play circulaire pulsé (halo qui s'étend en boucle), durée affichée.
- Texte à droite : titre, description, boutons "▶ Watch Demo" et "🐙 View on GitHub" (lien vers le profil GitHub général).
- Note manuscrite "From idea to impact ♡" avec flèche courbée en SVG.
- Clic sur play → modale/lightbox vidéo, fond assombri, transition fade + scale.

## 6️⃣ Section "About Me"

- Texte de présentation percutant (passion pour créer des applications web innovantes et systèmes intelligents, transformer des idées en solutions avec Spring Boot, NestJS, React, Django, Laravel et l'IA).
- 4 tags : Problem Solver, Fast Learner, Team Player, Dream Big — apparition en cascade.
- Illustration bureau (laptop, livres "Learn / Code / Grow", plante) + note "Future Software Engineer ♡".
- Timeline à droite (Education : Computer Science Engineering, En cours, 2023–Présent ; Experience : Internship / Personal Projects) avec ligne verticale qui se dessine progressivement au scroll.

## 7️⃣ Section Contact / Footer

- "Let's Work Together" + accroche + bouton "📩 Send Message" qui pulse.
- Icônes réseaux (GitHub, LinkedIn, Email, X) en cercles glassmorphism, hover = rotation légère + glow coloré.
- Note manuscrite "Build Something Great ♡" + flèche.
- Footer : "© 2025 Ghada Bannouri | Software Engineering Student" à gauche, "Code · Learn · Build · Grow ♡" à droite.

## ✨ Effets globaux à implémenter partout

1. **Scroll reveal** (fade + translateY) via Intersection Observer sur toutes les sections, stagger sur les enfants.
2. **Smooth scroll** natif entre les ancres.
3. **Curseur personnalisé** optionnel (point qui suit la souris, grossit au survol des liens).
4. **Boutons** : dégradé animé au hover, élévation avec glow, scale 1.03-1.05, transition 0.25-0.3s.
5. **Blobs flous** en arrière-plan, déplacement lent en boucle (15-20s).
6. **Glassmorphism cohérent** : `background: rgba(255,255,255,0.05)`, `backdrop-filter: blur(12px)`, bordure `1px solid rgba(255,255,255,0.1)`.
7. **Responsive complet** mobile-first : navbar en hamburger, grilles en 1 colonne, hero en colonne, lecteur musique reste flottant en bas à droite même sur mobile.
8. **Dark mode uniquement**.
9. Utiliser Framer Motion (ou équivalent) pour toutes les animations d'entrée/hover.

## 📄 Contenu et liens à utiliser

- Email : ghadabannouri.221@gmail.com
- GitHub : github.com/ghadabannourii
- Musique de fond (lien à intégrer en embed YouTube) : https://www.youtube.com/watch?v=xAR6N9N8e6U
- Prévoir des placeholders clairs et faciles à remplacer pour : les liens de démo de chaque projet, les liens GitHub de chaque projet, les images/fichiers des certificats.

Génère le site en une seule page fluide, dans l'ordre : Hero → Skills → Projects (avec Demo + GitHub) → Certificates → Watch My Demo → About → Contact, avec le lecteur de musique flottant visible partout. Rendu final : sérieux technique + créativité, pour capter l'attention d'un recruteur en quelques secondes de scroll.

## Ce qui a été ajouté (design & UX)

- **Nova**, un assistant IA vocal qui connaît le profil de Ghada. Par défaut, il fonctionne en RAG local : les documents sont dans `src/lib/assistant/knowledge.ts`, la recherche (mots-clés + TF-IDF) et la composition des réponses dans `src/lib/assistant/engine.ts`. **Aucune clé API n'est nécessaire.** Il répond en français, anglais et arabe, détecte la langue de la question, parle via la synthèse vocale du navigateur (voix locale, vitesse réglable, réécoute par message) et peut écouter via le microphone quand le navigateur le permet.
- **Signal hunt** : 5 signaux cachés dans les sections, avec compteur dans la navbar et notifications. Les signaux trouvés sont mémorisés dans la session.
- **Palette de commandes** `⌘K` / `Ctrl+K` pour naviguer, ouvrir l'assistant, télécharger le CV ou envoyer un email.
- **Nouvelles sections** : Experience, Meet Nova, barre de progression de lecture, cartes projets améliorées (highlights, liens sécurisés), état "Available on request" pour les certificats sans URL réelle.
- **Source unique de vérité** : toutes les informations sont dans `src/data/portfolio.ts`. L'interface et l'assistant lisent ce fichier : modifiez-le une seule fois pour mettre à jour les deux.

### Nova : Ollama optionnel et voix avancée

Le panneau **Réglages** de Nova permet de choisir le moteur de réponse :

- **RAG local** (par défaut) : réponses déterministes, sans réseau, sans clé API.
- **Ollama** : si un démon Ollama tourne sur `http://localhost:11434`, Nova détecte
  automatiquement les modèles installés et sélectionne le meilleur disponible.
  L'adresse et le modèle sont mémorisés dans le navigateur. Le contexte envoyé au
  modèle vient exactement du même index RAG que le mode local (`retrieveDocs`),
  et le prompt impose la langue (FR / EN / AR) interdit toute invention.
  Si Ollama ne répond pas, Nova revient automatiquement au RAG local avec une
  notice discrète dans la conversation.

Modèles recommandés, par ordre de préférence : `qwen2.5:7b`, `qwen2.5:3b`,
`qwen3:8b`, puis `llama3.3`, `llama3.2`, `mistral:latest`. Qwen est le meilleur
choix pour le français, l'anglais et l'arabe ; installez-le quand vous avez
de l'espace disque (`ollama pull qwen2.5:3b`, ~2 Go). Le modèle déjà présent
(`llama3.2:latest`) fonctionne très bien en attendant.

La voix utilise les locales `fr-FR`, `en-US` et `ar-SA`. Comme sur le portfolio
d'Aya Aidi, Nova privilégie une voix **natural / online / google**, sinon une
voix locale, puis décompose chaque réponse en phrases (pitch 1.12, rate 1.04) :
la prononciation est plus naturelle et les longues réponses ne se figent plus
dans Chrome. Le Markdown, les émojis et les tirets sont retirés avant lecture ;
vitesse, arrêt et rejeu restent disponibles.

Quand aucune voix arabe n'est installée dans le navigateur (cas fréquent sur
Windows), Nova tente automatiquement une **voix arabe en ligne** — sans clé API —
via `playOnlineVoice` (`src/lib/assistant/onlineSpeech.ts`). Cette option peut
être désactivée dans les réglages ; si elle échoue, un message discret invitant
à ajouter la langue arabe dans les paramètres du système s'affiche. La
reconnaissance vocale exploite les résultats intermédiaires quand le navigateur
les prend en charge.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/67693a06-1ec4-47bd-91e1-23ad5cc94dec).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Qualité & CI

```sh
npm run verify      # typecheck + lint + tests + build (44 tests unitaires)
```

La CI [`.github/workflows/ci.yml`](.github/workflows/ci.yml) exécute exactement
cette commande sur **chaque pull request** et sur **chaque push vers `main` et
`dev`**, et échoue si une seule étape échoue.

## Formulaire de contact (backend e-mail)

Le formulaire n'ouvre plus l'application mail : il envoie la demande à
`ghadabannouri.221@gmail.com` **et** `ghada.bannouri@esprit.tn` via l'API HTTPS
de [Brevo](https://www.brevo.com). Ce choix fonctionne sur Cloudflare Workers
(le runtime de build de ce projet) et sur Vercel, contrairement au SMTP
classique (Gmail/nodemailer) qui ne peut pas ouvrir de socket TCP sur Workers.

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

Sur Vercel ou Cloudflare, ajouter les mêmes variables dans les réglages
d'environnement du projet (ne pas uploader `.env`). Sans `BREVO_API_KEY`, le
formulaire retombe automatiquement sur `mailto:` avec les deux adresses
préremplies au lieu d'échouer silencieusement.

Sur Cloudflare Workers (la cible de build actuelle), déclarer la clé comme
secret du Worker plutôt que dans le code :

```sh
npx wrangler secret put BREVO_API_KEY
```

Le build active `nodejs_compat`, donc `process.env.BREVO_API_KEY` est bien lu à
l'exécution (les autres variables `CONTACT_*` sont optionnelles).

> Le quota gratuit Brevo permet 300 e-mails par jour, largement suffisant pour
> un portfolio.

## Déploiement sur Vercel

Aucune configuration Vercel n'est versionnée dans ce dépôt : le réglage se fait
ensuite directement dans le dashboard Vercel, une fois la CI verte.

1. Attendre que `npm run verify` passe sur `dev` / `main`.
2. Sur [vercel.com/new](https://vercel.com/new), importer le dépôt GitHub.
3. Laisser Vercel détecter TanStack Start / Nitro et utiliser `npm run build`.
   Seule `BREVO_API_KEY` est nécessaire pour le formulaire de contact (elle est
   facultative : sans elle, le formulaire bascule sur `mailto:`).
4. Déployer depuis la branche `dev`. Les preview deployments sont activés pour
   chaque PR.

## Coordonnées publiques

- Email : ghadabannouri.221@gmail.com
- Email universitaire : ghada.bannouri@esprit.tn
- Téléphone : 92000071
- LinkedIn : https://www.linkedin.com/in/ghada-bannouri-9082392b4/
- GitHub : https://github.com/ghadabannourii
