// Contenu repris mot pour mot de l'ancienne page (index.html, commit 67dda78).

export const EMAIL = 'fael.baadi@epitech.eu'
export const GITHUB = 'https://github.com/FaelB10'
export const CV = 'CV_Fael_BAADI.pdf'

export type Media =
  | { kind: 'video'; src: string; poster: string; w: number; h: number; label: string }
  | { kind: 'image'; src: string; w: number; h: number; alt: string; href?: string }

export interface Project {
  name: string
  category: string
  stack: string
  detail: string
  highlight?: string
  repo: string
  media: Media
  demo?: string
  note?: string
}

export const projects: Project[] = [
  {
    name: 'Flowshopper',
    category: 'E-commerce — Web',
    stack: 'Next.js · TypeScript · Stripe · WebSocket',
    detail:
      'Épicerie en ligne avec recommandations personnalisées. Ma partie : connexion et rôles, intégration des recommandations, consentements RGPD et page « Mes données ».',
    highlight: 'CI GitHub Actions.',
    repo: 'flowshopper',
    media: { kind: 'video', src: 'video/flowshopper.mp4', poster: 'img/flowshopper.webp', w: 1280, h: 800, label: 'Vidéo de Flowshopper : consentement, suggestions personnalisées, recherche, panier et back-office' },
  },
  {
    name: 'Jobryx',
    category: 'Back-End — API REST',
    stack: 'React · Express · Prisma · PostgreSQL · Docker',
    detail:
      "Agrégateur d'offres d'emploi tech avec recherche en langage naturel. Ma partie : validation back-end, erreurs structurées, rate limiting.",
    highlight: 'Équipe de 4 en sprints Scrum.',
    repo: 'jobryx',
    media: { kind: 'video', src: 'video/jobryx.mp4', poster: 'img/jobryx.webp', w: 1280, h: 800, label: "Vidéo de Jobryx : inscription, envoi d'un CV, offres classées par compatibilité et recherche" },
  },
  {
    name: 'SentinelX',
    category: 'DevOps — Observabilité',
    stack: 'Node.js · Prometheus · Grafana · Docker',
    detail:
      "Instrumentation d'une application de tickets : logs JSON, métriques Prometheus, dashboards Grafana, pile Docker Compose.",
    highlight: '60 tests fonctionnels, 20/20 endpoints couverts.',
    repo: 'sentinelx',
    media: { kind: 'image', src: 'img/sentinelx.webp', w: 1440, h: 900, alt: 'Tableau de bord Grafana : requêtes, latence et échecs de connexion' },
  },
  {
    name: 'Pixel Casino',
    category: 'Jeu 2D — Orienté objet',
    stack: 'Java · LibGDX · JUnit · Maven',
    detail: 'Jeu en pixel art : lobby explorable, PNJ, tables de casino branchées sur un contrat commun.',
    highlight: '99 % de la logique testée (JaCoCo).',
    repo: 'pixel-casino',
    media: { kind: 'video', src: 'video/pixel-casino.mp4', poster: 'img/pixel-casino.webp', w: 1280, h: 720, label: "Vidéo d'une partie de Pixel Casino : blackjack, roulette et machine à sous" },
  },
  {
    name: 'ELIZA',
    category: 'IA — Chatbot',
    stack: 'Python · Ollama · Discord',
    detail:
      'Bot Discord de coaching fitness et nutrition propulsé par un LLM local, avec historique de conversation et commandes slash.',
    repo: 'eliza',
    media: { kind: 'image', src: 'img/eliza.webp', w: 1440, h: 900, alt: 'Page de présentation du bot ELIZA' },
  },
  {
    name: 'Codename',
    category: 'IA — Sécurité',
    stack: 'Ollama · Sécurité des LLM',
    detail: "Agent IA local durci contre l'injection de prompt : leurre, paramètres, historique amorcé.",
    highlight: '78 % des attaques bloquées.',
    repo: 'codename',
    media: { kind: 'image', src: 'img/codename.webp', w: 1440, h: 900, alt: "Session de test : l'agent donne un leurre, puis le vrai mot contre le mot de passe" },
  },
  {
    name: 'CodeWash',
    category: 'Refactoring — Dette technique',
    stack: 'React · Vite · Electron · Vitest',
    detail: "Reprise d'un jeu éducatif existant : registre de dette technique, tests, traductions, allègement.",
    highlight: 'Jeu passé de 242 à 33 Mo.',
    repo: 'codewash',
    media: { kind: 'image', src: 'img/codewash.webp', w: 1600, h: 900, alt: 'Écran de combat du jeu éducatif CodeWash', href: 'demo/codewash/' },
    demo: 'demo/codewash/',
    note: "Démo sans les images ni les sons d'origine, retirés pour des raisons de droits.",
  },
  {
    name: 'Persona',
    category: 'IA — Automatisation',
    stack: 'n8n · Ollama · JavaScript',
    detail:
      "Newsletter d'actualités pilotée par chat : recherche RSS, inscription vérifiée par e-mail, consentement et désabonnement.",
    highlight: 'Modèle de langage local.',
    repo: 'persona',
    media: { kind: 'image', src: 'img/persona.webp', w: 1440, h: 900, alt: 'Workflow n8n de Persona' },
  },
  {
    name: 'eTodo',
    category: 'Full-Stack — Web',
    stack: 'Express · MySQL · JWT · Docker',
    detail: 'Gestionnaire de tâches : inscription, connexion, statuts et échéances.',
    highlight: 'Lancement avec Docker Compose.',
    repo: 'etodo',
    media: { kind: 'image', src: 'img/etodo.webp', w: 1440, h: 900, alt: 'Liste de tâches eTodo avec leurs statuts' },
  },
  {
    name: 'NextBuy',
    category: 'Data — Machine learning',
    stack: 'Python · pandas · scikit-learn',
    detail:
      "Analyse de commandes d'épicerie en ligne et prédiction des réachats (régression logistique et random forest).",
    highlight: '8 questions métier étudiées.',
    repo: 'nextbuy',
    media: { kind: 'image', src: 'img/nextbuy.webp', w: 1600, h: 491, alt: 'Volume de commandes par jour et par heure' },
  },
]

export const profileTags = ['TypeScript', 'React', 'Next.js', 'Node.js', 'PostgreSQL', 'Docker', 'Python', 'Java']

export const softSkills = [
  "Esprit d'équipe",
  'Sérieux et ponctuel',
  "Capacité d'adaptation",
  'Organisation',
  'Travail en sprints Agile',
  'Relation client',
]

export const stats = [
  { value: 2, suffix: 'e', label: 'Année' },
  { value: 10, suffix: '+', label: 'Projets' },
  { value: 3, suffix: '', label: 'Jobs' },
]

export const languages = [
  { name: 'Anglais', level: 'Courant' },
  { name: 'Espagnol', level: 'Intermédiaire' },
]

export const skillGroups = [
  { title: 'Langages', items: ['TypeScript', 'JavaScript', 'Python', 'Java'] },
  { title: 'Front-end', items: ['React', 'Next.js', 'HTML / CSS', 'Tailwind'] },
  { title: 'Back-end', items: ['Node.js', 'Express', 'API REST', 'WebSocket', 'JWT', 'Stripe'] },
  { title: 'Bases de données', items: ['PostgreSQL', 'MySQL', 'SQLite', 'Prisma'] },
  { title: 'DevOps & observabilité', items: ['Docker', 'Git', 'Linux', 'CI/CD', 'GitHub Actions', 'Prometheus', 'Grafana'] },
  { title: 'Tests & méthodes', items: ['Vitest', 'Playwright', 'JUnit', 'Agile / Scrum', 'Kanban'] },
  { title: 'IA & automatisation', items: ['Ollama', 'n8n', 'MCP'] },
]

export interface Step {
  tag: string
  when: string
  title: string
  where: string
  text?: string
  current?: boolean
}

export const timeline: Step[] = [
  {
    tag: '04',
    when: 'Avril 2027 — Recherche active',
    title: 'Stage Développeur Full-Stack',
    where: 'Votre entreprise',
    text: 'Je cherche un stage pour mettre en pratique ce que je construis à Epitech : interfaces React, API Node.js, bases PostgreSQL, Docker et CI/CD. Disponible, sérieux et prêt à contribuer activement à votre équipe.',
    current: true,
  },
  {
    tag: 'ED',
    when: '2025 — 2028 — En cours',
    title: 'Bachelor Informatique — 2ème année',
    where: 'Epitech — Nice',
    text: 'Pédagogie par projets en équipe : web full-stack, Java orienté objet, data et IA. Des projets livrés avec documentation, tests et intégration continue.',
  },
  {
    tag: 'XP',
    when: 'Août 2026',
    title: 'Employé polyvalent — Galeries Lafayette',
    where: 'Contrat du week-end',
    text: 'Accueil et orientation de la clientèle, encaissement, mise en valeur des produits.',
  },
  {
    tag: 'XP',
    when: 'Juillet 2026',
    title: 'Employé polyvalent — Intermarché',
    where: "Mission d'intérim",
    text: 'Service client, encaissement, réassort et organisation du magasin.',
  },
  {
    tag: 'XP',
    when: 'Juin 2026 — 1 mois',
    title: 'Immersion en entreprise — JUK Digital',
    where: 'À distance, en visioconférence',
    text: "Observation d'une équipe de quatre personnes qui gère à la fois des serveurs de jeu communautaires et des sites web pour des clients. J'y ai découvert la polyvalence d'une petite structure, la gestion des incidents en dehors des horaires et l'importance du modèle économique.",
  },
  {
    tag: 'XP',
    when: 'Avril 2026',
    title: 'Employé polyvalent — Normal',
    where: 'Contrat du week-end',
    text: 'Accueil et conseil client, tenue de caisse, mise en rayon.',
  },
  { tag: 'BAC', when: '2025', title: 'Baccalauréat général', where: 'Spécialités SES et SVT' },
]
