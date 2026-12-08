import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const JOURNEY_STEPS = [
  {
    id: 1,
    period: "2020-2023 — Lycée",
    date: "2020-2023",
    title: "Baccalauréat Général — Lycée Notre-Dame",
    desc: "Baccalauréat général Mention Bien (Mathématiques, Physique-Chimie, SVT, options Mathématiques expertes et Italien). C'est durant ces années que mon intérêt pour l'ingénierie s'est progressivement orienté vers le développement logiciel et le numérique.",
    order: 0,
  },
  {
    id: 2,
    period: "2023-2025 — My Digital School",
    date: "2023-2025",
    title: "Bachelor Cycle Web et Multimédia — My Digital School",
    desc: "Deux années pluridisciplinaires pour poser des bases solides en développement web, web design, ergonomie et gestion de projet, complétées par un premier stage de 2 mois en agence web (OC'COMUNIQUE) en 2024.",
    order: 1,
  },
  {
    id: 3,
    period: "Janvier 2024 — CLIVER",
    date: "Janvier 2024",
    title: "Création de la marque streetwear CLIVER",
    desc: "Lancement de A à Z de ma marque de vêtements (Self Evolution Begins) : identité, site e-commerce, pilotage des collections et analyse de données. Une expérience entrepreneuriale très formatrice sur la gestion de projet de bout en bout.",
    order: 2,
  },
  {
    id: 4,
    period: "04/2025 – 09/2026 — Agence IDIX",
    date: "2025-2026",
    title: "Stage (5 mois) puis Alternance Développeur Fullstack — Agence IDIX",
    desc: "17 mois en équipe Agile (Scrum et Kanban) au cœur de la solution SaaS PADDIX et de plateformes clients grand compte (FFB RSE, Vinci Autoroutes, SFEN, GRDF) : moteurs AstroJS, API Symfony, plugin Figma Astro Mail, Docker, GitLab CI et déploiements multi-environnements.",
    order: 3,
  },
  {
    id: 5,
    period: "2025-2026 — RNCP Niveau 6",
    date: "2026",
    title: "Bachelor Développement Web & Titre CDA — My Digital School",
    desc: "Obtention du titre professionnel Concepteur Développeur d'Applications (RNCP niveau 6) : conception logicielle et bases de données, API REST, tests automatisés, bonnes pratiques de sécurité (OWASP ASVS) et orchestration Docker Swarm.",
    order: 4,
  },
  {
    id: 6,
    period: "Cap 2027 — Epitech",
    date: "2027+",
    title: "MSc Cloud & Cybersécurité — Recherche d'alternance DevOps",
    desc: "Prochaine étape : intégrer le Master of Science Cloud & Cybersécurité à Epitech en alternance DevOps afin de passer d'un socle de développeur fullstack à l'ingénierie d'infrastructure, l'orchestration (Docker Swarm, Kubernetes), l'automatisation CI/CD et la cybersécurité.",
    order: 5,
  },
];

const SKILL_CATEGORIES = [
  {
    slug: "devops-infra-cyber",
    title: "DevOps, Infrastructure & Cybersécurité",
    desc: "En transition active depuis le développement fullstack vers l'ingénierie DevOps et la cybersécurité, je pratique au quotidien la conteneurisation (Docker, Docker Compose), le reverse-proxy Traefik et l'automatisation CI/CD (GitLab CI, GitHub Actions, Capistrano, Taskfile). J'ai également mis en place une orchestration Docker Swarm en formation, j'applique les bonnes pratiques OWASP ASVS (validation stricte, requêtes paramétrées, secrets isolés) et je poursuis ma montée en compétence sur Kubernetes.",
    icon: "lucide:Server",
    order: 0,
    tools: [
      { name: "Docker", iconPath: "/img/illu/apps/coding/docker.webp", order: 0 },
      { name: "Docker Swarm", iconPath: "/img/illu/apps/devops/docker-swarm.webp", order: 1 },
      { name: "Traefik", iconPath: "/img/illu/apps/devops/traefik.webp", order: 2 },
      { name: "GitLab CI", iconPath: "/img/illu/apps/devops/gitlab.webp", order: 3 },
      { name: "GitHub Actions", iconPath: "/img/illu/apps/devops/github-actions.webp", order: 4 },
      { name: "Kubernetes", iconPath: "/img/illu/apps/devops/kubernetes.webp", order: 5 },
      { name: "Bash", iconPath: "/img/illu/apps/devops/bash.webp", order: 6 },
      { name: "OWASP ASVS", iconPath: "/img/illu/apps/devops/owasp.webp", order: 7 },
    ],
  },
  {
    slug: "architecture-fullstack",
    title: "Architecture & Développement Fullstack",
    desc: "Mon socle principal, consolidé par le titre CDA (RNCP 6) et 17 mois en entreprise en frontend puis fullstack : modélisation de bases de données relationnelles (MCD/MLD/MPD), architecture d'API REST et développement d'applications testées et maintenables. Je travaille régulièrement avec TypeScript, Next.js, AstroJS, Symfony, PostgreSQL, MySQL et WordPress (thème Sage / Blade).",
    icon: "custom:code-editing",
    order: 1,
    tools: [
      { name: "TypeScript", iconPath: "/img/illu/apps/coding/typescript.webp", order: 0 },
      { name: "JavaScript", iconPath: "/img/illu/apps/coding/javascript.webp", order: 1 },
      { name: "Next.js", iconPath: "/img/illu/apps/coding/nextjs.webp", order: 2 },
      { name: "React", iconPath: "/img/illu/apps/coding/reactjs.webp", order: 3 },
      { name: "AstroJS", iconPath: "/img/illu/apps/coding/astro.webp", order: 4 },
      { name: "Symfony", iconPath: "/img/illu/apps/coding/symfony.webp", order: 5 },
      { name: "Twig", iconPath: "/img/illu/apps/coding/twig.webp", order: 6 },
      { name: "PHP", iconPath: "/img/illu/apps/coding/php.webp", order: 7 },
      { name: "PostgreSQL", iconPath: "/img/illu/apps/coding/postgresql.webp", order: 8 },
      { name: "MySQL", iconPath: "/img/illu/apps/coding/mysql.webp", order: 9 },
      { name: "WordPress", iconPath: "/img/illu/apps/coding/wordpress.webp", order: 10 },
      { name: "Three.js", iconPath: "/img/illu/apps/coding/threejs.webp", order: 11 },
      { name: "HTML", iconPath: "/img/illu/apps/coding/html.webp", order: 12 },
      { name: "CSS", iconPath: "/img/illu/apps/coding/css.webp", order: 13 },
    ],
  },
  {
    slug: "produit-design-agile",
    title: "Produit, Design System & Gestion de projet",
    desc: "Habitué à faire le lien entre enjeux produit, design et contraintes techniques : maquettage et Design Systems sur Figma (Auto Layout, composants, variables), gestion de projet Agile (Scrum, Kanban, découpage en sprints, estimations, daily meetings et démos clients), ainsi qu'une utilisation structurée de l'IA en complément des fondamentaux.",
    icon: "custom:web-design",
    order: 2,
    tools: [
      { name: "Figma", iconPath: "/img/illu/apps/web-design/figma.webp", order: 0 },
      { name: "Git / Gitflow", iconPath: "/img/illu/apps/coding/git.webp", order: 1 },
      { name: "Agile Scrum", iconPath: "/img/illu/apps/web-design/scrum.webp", order: 2 },
    ],
  },
  {
    slug: "culture-creative-audiovisuel",
    title: "Culture Créative & Audiovisuel",
    desc: "Socle complémentaire acquis lors de mes deux premières années de formation et à travers le lancement de CLIVER : identité visuelle, bases du print (Illustrator, Photoshop, InDesign) et montage vidéo (Premiere Pro, DaVinci Resolve). Un atout utile pour collaborer efficacement avec des directeurs artistiques et des équipes créatives.",
    icon: "custom:print-design",
    order: 3,
    tools: [
      { name: "Illustrator", iconPath: "/img/illu/apps/print-design/illustrator.webp", order: 0 },
      { name: "Photoshop", iconPath: "/img/illu/apps/print-design/photoshop.webp", order: 1 },
      { name: "InDesign", iconPath: "/img/illu/apps/print-design/indesign.webp", order: 2 },
      { name: "Premiere Pro", iconPath: "/img/illu/apps/video-editing/premiere-pro.webp", order: 3 },
      { name: "DaVinci Resolve", iconPath: "/img/illu/apps/video-editing/davinci.webp", order: 4 },
    ],
  },
];

const WORK_PROCESS_STEPS = [
  {
    id: 1,
    num: "01",
    title: "Cadrage produit & Risques",
    description:
      "J'analyse le besoin métier, j'estime le backlog en sprints et j'identifie dès le départ les contraintes techniques, limites et risques d'implémentation.",
    aiTag: "Et l'IA dans tout ça ?",
    aiText:
      "J'utilise l'IA pour challenger les spécifications, structurer les cahiers des charges et repérer rapidement les cas limites avant d'écrire la première ligne de code.",
    order: 0,
  },
  {
    id: 2,
    num: "02",
    title: "Architecture & Modélisation",
    description:
      "Je conçois la base de données (MCD/MLD/MPD), le découpage applicatif et le choix de stack pour poser une fondation modulaire, lisible et maintenable.",
    aiTag: "Et l'IA dans tout ça ?",
    aiText:
      "Exploration comparative d'architectures, revue critique des schémas de données et préparation de diagrammes que je valide et ajuste manuellement.",
    order: 1,
  },
  {
    id: 3,
    num: "03",
    title: "Développement sécurisé & Tests",
    description:
      "J'implémente les fonctionnalités en appliquant les bonnes pratiques OWASP ASVS (validation stricte, requêtes paramétrées, gestion des secrets) et des tests automatisés.",
    aiTag: "Et l'IA dans tout ça ?",
    aiText:
      "Accélération du code répétitif, écriture de cas de tests et relectures assistées — tout en gardant la compréhension totale du code produit et des fondamentaux sans IA.",
    order: 2,
  },
  {
    id: 4,
    num: "04",
    title: "Industrialisation CI/CD & Déploiement",
    description:
      "J'automatise les contrôles qualité, les audits de dépendances, les scripts de seed et les déploiements multi-environnements (dev, préprod, prod) avec Docker, Traefik et CI/CD.",
    aiTag: "Et l'IA dans tout ça ?",
    aiText:
      "Aide au diagnostic de logs, amélioration de Dockerfiles et relecture des pipelines CI/CD pour sécuriser chaque mise en production.",
    order: 3,
  },
];

const FAQ_ITEMS = [
  {
    id: 1,
    kicker: "Question 01",
    title: "Pourquoi évoluer du développement fullstack vers le DevOps et la cybersécurité ?",
    answer:
      "Mes expériences en entreprise (stage frontend puis alternance fullstack chez IDIX) et mon projet de fin d'études CDA m'ont montré que la qualité d'une application ne s'arrête pas au code : elle dépend tout autant de son architecture, de sa sécurité et de la fiabilité de son infrastructure. Travailler sur Docker, Traefik, les pipelines CI/CD et les quality gates de sécurité m'a donné envie d'aller plus loin et d'en faire mon cap professionnel.",
    order: 0,
  },
  {
    id: 2,
    kicker: "Question 02",
    title: "Quelle est ma façon de travailler avec l'IA au quotidien ?",
    answer:
      "J'utilise l'IA de manière structurée pour gagner en méthode et en vélocité : synthétiser une documentation, challenger une architecture, accélérer l'écriture de tests ou auditer un bloc de code. Je sais concevoir une base de données, architecturer un projet et coder sans IA : c'est cette base technique qui me permet de garder un regard critique sur ce qu'elle génère.",
    order: 1,
  },
  {
    id: 3,
    kicker: "Question 03",
    title: "Quel type d'alternance et d'équipe je recherche pour mon MSc à Epitech ?",
    answer:
      "En tant que sortant de Bachelor CDA (RNCP niveau 6) avec de bonnes bases en fullstack, Docker et CI/CD, je recherche une alternance DevOps / Infrastructure / Cloud pour accompagner mon Master of Science Cloud & Cybersécurité à Epitech. Je veux rejoindre une équipe exigeante où je pourrai contribuer dès le départ tout en continuant à progresser sur l'orchestration (Docker, Kubernetes), l'automatisation et la sécurité.",
    order: 2,
  },
  {
    id: 4,
    kicker: "Question 04",
    title: "Ce que m'ont apporté mes 17 mois chez IDIX et l'aventure CLIVER ?",
    answer:
      "Chez IDIX, j'ai découvert les contraintes réelles de la production : SaaS multi-tenant, projets grands comptes, travail en sprints avec chef de projet et directeur artistique, présentations clients et gestion d'environnements dev/préprod/prod. En parallèle, lancer ma marque CLIVER m'a appris le pragmatisme produit et la gestion d'un projet de A à Z.",
    order: 3,
  },
];

const BRAND_PRODUCTS = [
  {
    id: 1,
    name: "Tee-shirt Oversize Vert",
    collection: "CLIVER — Collection 01",
    productImg: "/img/pages/brand/products/cliver-tee-green.webp",
    posterImg: "/img/pages/brand/brand-content-part-bg.webp",
    videoUrl: "https://www.youtube.com/embed/sVH37zZR8j8",
    desc: "Direction artistique, tournage et montage vertical pour le lancement de la première collection CLIVER.",
    isFeatured: true,
    order: 0,
  },
  {
    id: 2,
    name: "Sweatshirt Blanc",
    collection: "CLIVER — Shooting Studio",
    productImg: "/img/pages/brand/products/cliver-sweatshirt-white.webp",
    posterImg: "/img/pages/brand/cliver-img-posing-tee-shirt-black.webp",
    videoUrl: "https://www.youtube.com/embed/EPttaijosF0",
    desc: "Captation studio et rythme dynamique mettant en avant les coupes et broderies du sweatshirt blanc.",
    isFeatured: true,
    order: 1,
  },
  {
    id: 3,
    name: "Hoodie Gris",
    collection: "CLIVER — Lookbook",
    productImg: "/img/pages/brand/products/cliver-hoodie-grey.webp",
    posterImg: "/img/pages/brand/background-last-cta-cliver-brand.webp",
    videoUrl: "https://www.youtube.com/embed/oD46i8WfHAQ",
    desc: "Mise en scène lookbook de la pièce phare de la collection avec un travail soigné sur la lumière et l'ambiance.",
    isFeatured: false,
    order: 2,
  },
];

const LEGAL_PAGES = [
  {
    slug: "mentions-legales",
    title: "Mentions légales",
    content: `## Éditeur du site
Le présent portfolio est édité par Léo Murail.

Contact : contact@leomurail.fr

## Hébergement
Ce site est hébergé sur infrastructure serveur dédiée en Europe.

## Propriété intellectuelle
L'ensemble des contenus présents sur ce site (textes, visuels, maquettes, vidéos, modèles 3D, code source et créations de la marque CLIVER) sont la propriété exclusive de Léo Murail, sauf mention contraire. Toute reproduction ou utilisation sans autorisation préalable est interdite.`,
  },
  {
    slug: "politique-de-confidentialite",
    title: "Politique de confidentialité",
    content: `## Collecte des données personnelles
Les informations recueillies via le formulaire de contact (nom, adresse email, entreprise, téléphone, motif et message) sont uniquement utilisées pour répondre à vos demandes d'information, d'échange technique ou d'opportunité professionnelle.

## Conservation et partage
Vos données ne sont ni vendues ni cédées à des tiers. Elles sont conservées uniquement le temps nécessaire au traitement de nos échanges professionnels.

## Vos droits
Conformément au Règlement Général sur la Protection des Données (RGPD), vous disposez d'un droit d'accès, de rectification et de suppression de vos données personnelles en écrivant à contact@leomurail.fr.`,
  },
];

const PROJECT_CATEGORIES = [
  {
    name: "DevOps & Infra",
    slug: "devops-infra",
    color: "#3b82f6",
    icon: "lucide:Server",
  },
  {
    name: "Architecture & Fullstack",
    slug: "architecture-fullstack",
    color: "#6366f1",
    icon: "custom:code-editing",
  },
  {
    name: "Produits & Outils",
    slug: "produits-outils",
    color: "#0ea5e9",
    icon: "lucide:Wrench",
  },
];

const PROJECT_TAGS = [
  { name: "Docker", slug: "docker" },
  { name: "Docker Compose", slug: "docker-compose" },
  { name: "Docker Swarm", slug: "docker-swarm" },
  { name: "Traefik", slug: "traefik" },
  { name: "GitLab CI", slug: "gitlab-ci" },
  { name: "GitHub Actions", slug: "github-actions" },
  { name: "Capistrano", slug: "capistrano" },
  { name: "Taskfile", slug: "taskfile" },
  { name: "Sécurité / OWASP", slug: "securite-owasp" },
  { name: "Symfony", slug: "symfony" },
  { name: "Doctrine", slug: "doctrine" },
  { name: "Next.js", slug: "nextjs" },
  { name: "AstroJS", slug: "astrojs" },
  { name: "Astrobook", slug: "astrobook" },
  { name: "TypeScript", slug: "typescript" },
  { name: "Vitest", slug: "vitest" },
  { name: "MySQL / MariaDB", slug: "mysql-mariadb" },
  { name: "PostgreSQL", slug: "postgresql" },
  { name: "Figma API", slug: "figma-api" },
  { name: "Monorepo", slug: "monorepo" },
  { name: "Zod", slug: "zod" },
  { name: "ESLint", slug: "eslint" },
  { name: "WordPress", slug: "wordpress" },
  { name: "Sage / Blade", slug: "sage-blade" },
  { name: "Agile Scrum", slug: "agile-scrum" },
];

const PROJECT_THUMBNAILS = [
  {
    path: "/img/projects/astro-mail.webp",
    alt: "Espace Figma Astro Mail avec templates de newsletters et interface du plugin",
    width: 1200,
    height: 750,
  },
  {
    path: "/img/projects/paddix-marque-blanche.webp",
    alt: "Rendu marque blanche PADDIX personnalisé aux couleurs de Renault",
    width: 1200,
    height: 750,
  },
  {
    path: "/img/projects/paddix-api.webp",
    alt: "Interface d'administration PADDIX pour la gestion des newsletters et contenus",
    width: 1200,
    height: 638,
  },
  {
    path: "/img/projects/ffb-rse.webp",
    alt: "Section Ressources Podcast de la plateforme Bâtisseur Responsable (FFB RSE)",
    width: 1200,
    height: 668,
  },
  {
    path: "/img/projects/lms-docker-swarm.webp",
    alt: "Aperçu de la plateforme LMS et de son architecture Docker Swarm, Traefik, Next.js et Symfony",
    width: 1200,
    height: 750,
  },
  {
    path: "/img/projects/sfen-academie-235.webp",
    alt: "Portail Académie 235 de la SFEN après refonte WordPress Sage",
    width: 1200,
    height: 750,
  },
];

const PROJECTS_DATA = [
  {
    name: "Astro Mail — Plugin Figma & Moteur Email",
    slug: "astro-mail-plugin-figma",
    categorySlug: "produits-outils",
    thumbnailPath: "/img/projects/astro-mail.webp",
    url: "",
    other_url: [{ label: "Agence IDIX", url: "https://idix.fr" }],
    tags: [
      "astrojs",
      "typescript",
      "figma-api",
      "monorepo",
      "securite-owasp",
      "zod",
      "vitest",
      "gitlab-ci",
    ],
    desc: `Outil interne conçu chez IDIX pour transformer automatiquement une maquette Figma en newsletter HTML compatible avec les principaux clients mail (Outlook, Gmail, Apple Mail), sans intégration manuelle.`,
    content: `<h2>Contexte et problématique métier</h2>
<p>La production d'e-mails HTML fiables reste l'un des exercices les plus contraignants du web : tableaux imbriqués, styles CSS inline obligatoires, gestion spécifique des clients Outlook (MSO) et déclinaisons responsives. L'objectif d'<strong>Astro Mail</strong> était de supprimer cette étape manuelle en permettant aux designers de concevoir directement dans Figma, puis d'exporter un code HTML prêt à l'envoi.</p>

<h2>Architecture en trois piliers</h2>
<p>J'ai conçu et structuré le système autour de trois briques complémentaires :</p>
<ul>
  <li><strong>Design System Figma</strong> : composants modulaires construits en Auto Layout avec variantes explicites (header, édito, citation, chiffres clés, articles une et deux colonnes, footer).</li>
  <li><strong>Plugin Figma isolé</strong> : séparation stricte entre la Sandbox Figma et l'interface UI via un pont de messagerie dédié, accompagné d'un pipeline <em>Parser → Transformer → Renderer</em>.</li>
  <li><strong>Serveur de rendu en Monorepo</strong> : bibliothèque de composants e-mail, moteur de compilation Astro et API REST dédiée au build et à la prévisualisation.</li>
</ul>

<figure>
  <img src="/img/projects/gallery/astro-mail-design-system.webp" alt="Design System modulaire Astro Mail dans Figma" />
  <figcaption>Bibliothèque de blocs et composants Auto Layout servant de contrat visuel entre Figma et le moteur de rendu.</figcaption>
</figure>

<h2>Interface du plugin &amp; mode Design / Dev</h2>
<p>Le plugin propose deux modes d'utilisation adaptés aux profils de l'équipe. En mode <strong>Design</strong>, l'utilisateur lance la compilation, prévisualise le rendu HTML final, vérifie les polices disponibles et exporte directement le livrable. En mode <strong>Dev</strong>, un inspecteur dédié expose l'arborescence des nœuds Figma et les propriétés de variantes pour faciliter le diagnostic.</p>

<figure>
  <img src="/img/projects/gallery/astro-mail-plugin-design.webp" alt="Barre d'actions du plugin Astro Mail en mode Design" />
  <figcaption>Mode Design du plugin : export HTML, prévisualisation en direct et vérification des polices.</figcaption>
</figure>

<figure>
  <img src="/img/projects/gallery/astro-mail-plugin-dev.webp" alt="Inspecteur d'arborescence en mode Dev du plugin Astro Mail" />
  <figcaption>Mode Dev : inspection détaillée des frames, instances et propriétés de variantes extraites depuis Figma.</figcaption>
</figure>

<h2>Pipeline de compilation, sécurité et tests</h2>
<p>Après génération par Astro, une passe <strong>JSDOM</strong> transforme le DOM pour inliner les styles CSS, insérer les spacers compatibles Outlook et calculer les largeurs responsives des colonnes.</p>
<blockquote>La sécurité repose sur une défense en profondeur à 5 niveaux : filtrage IP, validation du jeton Figma via API avec cache TTL, liste blanche d'identifiants, validation stricte des payloads via Zod et limitation de charge par file d'attente.</blockquote>
<p>L'ensemble de la chaîne de parsing et de transformation est couvert par <strong>127 tests unitaires sous Vitest</strong> exécutés en CI GitLab, accompagnés d'une documentation technique et utilisateur intégrée.</p>

<figure>
  <img src="/img/projects/gallery/astro-mail-docs.webp" alt="Documentation technique et guide de démarrage d'Astro Mail" />
  <figcaption>Portail de documentation interne (Design &amp; Technical) destiné aux équipes de l'agence.</figcaption>
</figure>`,
  },
  {
    name: "PADDIX Marque Blanche — Moteur Astro",
    slug: "paddix-marque-blanche-astro",
    categorySlug: "produits-outils",
    thumbnailPath: "/img/projects/paddix-marque-blanche.webp",
    url: "https://paddix.com",
    other_url: [{ label: "Agence IDIX", url: "https://idix.fr" }],
    tags: [
      "astrojs",
      "astrobook",
      "typescript",
      "zod",
      "securite-owasp",
      "gitlab-ci",
    ],
    desc: `Moteur de rendu générique développé sous Astro v5 pour l'écosystème SaaS PADDIX, capable de générer des sites et démonstrations clients entièrement personnalisés à leur charte graphique sans développement spécifique.`,
    content: `<h2>Enjeu : passer du sur-mesure à un moteur réutilisable</h2>
<p>Au sein de l'écosystème SaaS <strong>PADDIX</strong> chez IDIX, chaque démonstration commerciale ou déclinaison de compte rendu d'activité nécessitait auparavant d'adapter les templates manuellement. L'objectif du moteur Marque Blanche était d'industrialiser ce rendu afin qu'un même socle technique puisse refléter instantanément l'identité visuelle de n'importe quel client.</p>

<h2>Architecture hybride Astro v5 &amp; thémage dynamique</h2>
<p>Le projet repose sur <strong>Astro v5</strong> en mode hybride : rendu serveur (SSR) pour la prévisualisation instantanée depuis le back-office, et génération statique (SSG) pour l'export final.</p>
<ul>
  <li><strong>Injection de thème</strong> : les couleurs, typographies, logos et rayons d'arrondis issus du CMS sont injectés dynamiquement sous forme de variables CSS.</li>
  <li><strong>Registre de blocs</strong> : chaque section éditoriale (hero, éditorial, chiffres clés, newsletter, interlocuteurs) est résolue via un registre d'instanciation typé.</li>
  <li><strong>Composants isolés</strong> : séparation nette entre orchestration des données et composants UI purs, documentés et testés visuellement sous <strong>Astrobook</strong>.</li>
</ul>

<figure>
  <img src="/img/projects/gallery/paddix-mb-adecco.webp" alt="Déclinaison marque blanche PADDIX aux couleurs d'Adecco" />
  <figcaption>Même moteur de rendu Astro v5 appliqué automatiquement à la charte graphique Adecco.</figcaption>
</figure>

<figure>
  <img src="/img/projects/gallery/paddix-mb-edf.webp" alt="Déclinaison marque blanche PADDIX aux couleurs d'EDF Renouvelables" />
  <figcaption>Autre déclinaison client générée sans modification de code grâce au registre de blocs et aux variables CSS.</figcaption>
</figure>

<h2>Sécurisation des prévisualisations</h2>
<p>L'accès aux routes de prévisualisation est protégé dès la racine par un middleware dédié : vérification des jetons API, pose d'un cookie <code>HTTPOnly</code> / <code>Secure</code> et validation systématique des paramètres entrants avec <strong>Zod</strong>.</p>`,
  },
  {
    name: "PADDIX API — Symfony & Publication Vinci",
    slug: "paddix-api-symfony-vinci",
    categorySlug: "architecture-fullstack",
    thumbnailPath: "/img/projects/paddix-api.webp",
    url: "https://paddix.com",
    other_url: [{ label: "Agence IDIX", url: "https://idix.fr" }],
    tags: [
      "symfony",
      "doctrine",
      "postgresql",
      "docker",
      "docker-compose",
      "traefik",
      "gitlab-ci",
      "capistrano",
    ],
    desc: `Évolution du cœur backend Symfony/PostgreSQL de la plateforme SaaS PADDIX et conception d'un workflow automatisé de génération, réécriture d'assets et publication de newsletters pour Vinci Autoroutes.`,
    content: `<h2>Rôle du socle backend PADDIX</h2>
<p>L'API <strong>PADDIX</strong> (Symfony, Doctrine, PostgreSQL) centralise les données éditoriales de la plateforme multi-tenant d'IDIX et orchestre les appels vers les moteurs de rendu externes. Le socle générique est isolé des besoins spécifiques clients grâce à une architecture modulaire par plugins.</p>

<figure>
  <img src="/img/projects/gallery/paddix-api-projects.webp" alt="Liste des projets multi-tenant dans le back-office PADDIX" />
  <figcaption>Console d'administration multi-tenant centralisant les projets et leurs configurations.</figcaption>
</figure>

<h2>Workflow automatisé de publication pour Vinci Autoroutes</h2>
<p>J'ai conçu et implémenté le pipeline complet permettant aux équipes de publier une newsletter en un clic depuis l'interface d'administration :</p>
<ul>
  <li><strong>Extension non-intrusive</strong> : enrichissement de l'entité <code>Newsletter</code> via interfaces et traits Doctrine, accompagné de migrations PostgreSQL versionnées.</li>
  <li><strong>Orchestration événementielle</strong> : appel au moteur de rendu externe, réception et extraction de l'archive ZIP générée.</li>
  <li><strong>Réécriture des assets</strong> : transformation automatique des chemins relatifs en URLs absolues prêtes pour le routage e-mail.</li>
  <li><strong>Transfert résilient</strong> : envoi vers le serveur cible via un <code>FtpService</code> basé sur Flysystem, doté d'une stratégie de reconnexion automatique et d'une journalisation des jobs.</li>
</ul>

<figure>
  <img src="/img/projects/gallery/paddix-api-dashboard.webp" alt="Tableau de bord d'un projet connecté à l'API PADDIX" />
  <figcaption>Tableau de bord de gestion des contenus, chemins de fer et lots de génération.</figcaption>
</figure>

<h2>Environnement Docker &amp; qualité continue</h2>
<p>Le développement et les tests s'appuient sur une stack <strong>Docker Compose + Traefik</strong> unifiée par Makefile. Chaque merge request passe par des contrôles automatisés sous GitLab CI (<strong>PHPUnit</strong>, <strong>PHPSpec</strong>, <strong>PHPStan niveau 6</strong>, <strong>Rector</strong>) avant déploiement via <strong>Capistrano</strong>.</p>`,
  },
  {
    name: "FFB RSE — Docker, Symfony & CI/CD",
    slug: "ffb-rse-docker-symfony-cicd",
    categorySlug: "devops-infra",
    thumbnailPath: "/img/projects/ffb-rse.webp",
    url: "https://www.rse.ffbatiment.fr/",
    other_url: [{ label: "Agence IDIX", url: "https://idix.fr" }],
    tags: [
      "docker",
      "docker-compose",
      "traefik",
      "gitlab-ci",
      "capistrano",
      "symfony",
      "doctrine",
      "mysql-mariadb",
      "eslint",
      "securite-owasp",
    ],
    desc: `Intervention complète sur la plateforme RSE de la Fédération Française du Bâtiment (FFB) : fiabilisation de la stack Docker locale, développement du module Ressources sous Symfony et modernisation de la pipeline GitLab CI.`,
    content: `<h2>Fiabilisation de l'environnement Docker multi-OS</h2>
<p>À mon arrivée sur le projet <strong>Bâtisseur Responsable (FFB RSE)</strong>, l'environnement local présentait des écarts entre Linux et macOS. J'ai unifié la stack <strong>Docker Compose</strong> (Nginx, PHP-FPM, MariaDB, Traefik) en corrigeant les conflits de permissions UID/GID, en complétant les dépendances système du Dockerfile et en automatisant l'import de base de données via Makefile.</p>

<h2>Conception du module Ressources sous Symfony</h2>
<p>J'ai conçu et développé de bout en bout la section <strong>Ressources</strong> regroupant trois typologies de contenus (podcasts Vision RSE, témoignages d'entreprises et liens utiles) :</p>
<ul>
  <li><strong>Modélisation</strong> : conception UML et modèle physique de données (MPD) avant implémentation des entités Doctrine.</li>
  <li><strong>Typage métier</strong> : utilisation d'énumérations PHP 8 comme source de vérité unique pour les catégories et filtres.</li>
  <li><strong>Sécurité</strong> : requêtes Doctrine paramétrées et validation stricte des formulaires d'administration contre les injections SQL et XSS.</li>
</ul>

<figure>
  <img src="/img/projects/gallery/ffb-rse-links.webp" alt="Page Liens utiles de la section Ressources FFB RSE" />
  <figcaption>Vue publique de la section Ressources avec filtrage dynamique par typologie et thématique.</figcaption>
</figure>

<figure>
  <img src="/img/projects/gallery/ffb-rse-admin.webp" alt="Back-office d'administration des ressources FFB RSE" />
  <figcaption>Interface d'administration permettant de gérer témoignages, liens utiles et podcasts.</figcaption>
</figure>

<h2>Modernisation de la pipeline GitLab CI &amp; déploiement</h2>
<p>J'ai remis à niveau l'étape <strong>Quality Gates</strong> de la pipeline GitLab CI : alignement des images sur Node 24, résolution des vulnérabilités npm, migration de JSHint vers <strong>ESLint</strong> et filtrage des vulnérabilités critiques avant déploiement multi-environnements via <strong>Capistrano</strong>, clés SSH ed25519 et secrets protégés.</p>`,
  },
  {
    name: "Plateforme LMS & Infra Docker Swarm",
    slug: "plateforme-lms-docker-swarm",
    categorySlug: "devops-infra",
    thumbnailPath: "/img/projects/lms-docker-swarm.webp",
    url: "",
    other_url: [],
    tags: [
      "docker-swarm",
      "docker",
      "traefik",
      "github-actions",
      "taskfile",
      "symfony",
      "nextjs",
      "mysql-mariadb",
      "securite-owasp",
    ],
    desc: `Conception, développement et déploiement d'une plateforme pédagogique complète (site vitrine, espace LMS et back-office) pour un organisme de formation en systèmes, réseaux et cybersécurité.`,
    content: `<h2>Audit de l'existant et refonte découplée</h2>
<p>Réalisé en équipe pluridisciplinaire (design, marketing, développement et cybersécurité) pour un organisme de formation en systèmes, réseaux et cybersécurité, ce projet visait à remplacer une plateforme existante présentant plusieurs vulnérabilités identifiées lors d'un audit initial.</p>
<p>J'ai porté l'architecture technique découplée du projet :</p>
<ul>
  <li><strong>Frontend Next.js en rendu serveur (SSR)</strong> : maintien des appels sensibles et de la logique d'authentification côté serveur.</li>
  <li><strong>API REST Symfony &amp; MariaDB</strong> : conception du modèle relationnel complet (MCD, MLD, MPD), entités Doctrine avec gestion du cycle de vie des médias, traçabilité des actions, filtrage et pagination.</li>
</ul>

<h2>Infrastructure Docker Swarm, Traefik &amp; durcissement</h2>
<p>Côté opérations et sécurité, j'ai mis en place l'ensemble de la chaîne d'hébergement et de livraison :</p>
<ul>
  <li><strong>Conteneurisation &amp; orchestration</strong> : Docker Compose en local et déploiement sous <strong>Docker Swarm</strong> sur VPS pour les environnements distants.</li>
  <li><strong>Reverse-proxy Traefik</strong> : terminaison HTTPS automatique via Let's Encrypt, restriction TLS 1.2+ et injection d'en-têtes de sécurité HTTP.</li>
  <li><strong>Automatisation &amp; CI/CD</strong> : orchestration des tâches locales par <strong>Taskfile</strong> et pipeline <strong>GitHub Actions</strong> multi-environnements (contrôles lint/sécurité puis synchronisation et redéploiement Swarm).</li>
</ul>

<blockquote>Cette réalisation m'a permis d'articuler concrètement développement applicatif, sécurité applicative (OWASP) et exploitation d'infrastructure conteneurisée sur serveur.</blockquote>`,
  },
  {
    name: "SFEN — Académie 235 & Parc WordPress Sage",
    slug: "sfen-academie-235-wordpress-sage",
    categorySlug: "architecture-fullstack",
    thumbnailPath: "/img/projects/sfen-academie-235.webp",
    url: "https://www.sfen.org/academie-235/",
    other_url: [{ label: "Agence IDIX", url: "https://idix.fr" }],
    tags: ["wordpress", "sage-blade", "securite-owasp", "agile-scrum"],
    desc: `Maintien en condition de sécurité du parc WordPress de la SFEN (4 sites dont 2 multisites) et refonte de la section Académie 235 sous thème Sage/Blade avec scripts de seed multi-environnements et pilotage Agile.`,
    content: `<h2>Sécurisation d'un parc de 4 sites WordPress</h2>
<p>Au sein de l'agence IDIX, je suis intervenu sur l'écosystème web de la <strong>SFEN</strong> composé de 4 plateformes distinctes (2 multisites et 2 monosites : <code>sfen</code>, <code>sfeninenglish</code>, <code>sfen-regions</code> et <code>sfen-network</code>). J'ai assuré les mises à jour de sécurité du cœur WordPress, des packages et des extensions sur l'ensemble du parc afin de réduire la surface d'exposition.</p>

<h2>Refonte de l'Académie 235 sous thème Sage &amp; Blade</h2>
<p>La refonte de la section pédagogique <strong>Académie 235</strong> s'appuyait sur un thème <strong>Sage</strong> imposant une architecture de code structurée et des vues <strong>Blade</strong>, avec gestion des données éditoriales et intégration d'un module de formulaires.</p>
<ul>
  <li><strong>Scripts de seed multi-environnements</strong> : création et exécution de scripts directement sur serveur à travers les environnements (local, dev, préproduction, production) pour initialiser les contenus automatiquement et éviter toute ressaisie manuelle en back-office.</li>
  <li><strong>Respect des conventions Sage</strong> : découpage propre des contrôleurs de vues, templates Blade et styles associés.</li>
</ul>

<h2>Pilotage Agile, chiffrage &amp; relation client</h2>
<p>Ce projet a constitué un exercice complet de gestion de projet Agile :</p>
<ul>
  <li><strong>Chiffrage et sprints</strong> : première estimation complète du backlog avec temps alloué par tâche, puis découpage en <strong>3 sprints d'une semaine</strong>.</li>
  <li><strong>Daily meetings &amp; conseil technique</strong> : échanges quotidiens avec la cheffe de projet et le directeur artistique pour challenger les maquettes, exposer les limites techniques et anticiper les risques de chaque implémentation.</li>
  <li><strong>Workflow de tickets rigoureux</strong> : suivi complet des états (<em>À faire</em> → <em>En cours</em> → <em>À revoir</em> → <em>À livrer / À valider dev</em> → <em>À livrer / À valider test</em> → <em>À livrer / À valider prod</em> → <em>Done</em>).</li>
  <li><strong>Restitution client</strong> : prise en main de la démonstration hebdomadaire pour présenter directement l'avancement de l'Académie 235 au client.</li>
</ul>`,
  },
];

async function main() {
  // 1. Journey steps (sync + prune obsolete)
  for (const step of JOURNEY_STEPS) {
    await prisma.journeyStep.upsert({
      where: { id: step.id },
      update: {
        period: step.period,
        date: step.date,
        title: step.title,
        desc: step.desc,
        order: step.order,
      },
      create: step,
    });
  }
  await prisma.journeyStep.deleteMany({
    where: { id: { notIn: JOURNEY_STEPS.map((s) => s.id) } },
  });

  // 2. Skill categories & tools (sync + replace tools cleanly + prune obsolete categories)
  for (const cat of SKILL_CATEGORIES) {
    const { tools, ...catData } = cat;
    const savedCat = await prisma.skillCategory.upsert({
      where: { slug: catData.slug },
      update: {
        title: catData.title,
        desc: catData.desc,
        icon: catData.icon,
        order: catData.order,
      },
      create: catData,
    });

    await prisma.skillTool.deleteMany({
      where: { skillCategoryId: savedCat.id },
    });
    await prisma.skillTool.createMany({
      data: tools.map((tool) => ({
        ...tool,
        skillCategoryId: savedCat.id,
      })),
    });
  }
  await prisma.skillCategory.deleteMany({
    where: { slug: { notIn: SKILL_CATEGORIES.map((c) => c.slug) } },
  });

  // 3. Work process steps
  for (const step of WORK_PROCESS_STEPS) {
    await prisma.workProcessStep.upsert({
      where: { id: step.id },
      update: {
        num: step.num,
        title: step.title,
        description: step.description,
        aiTag: step.aiTag,
        aiText: step.aiText,
        order: step.order,
      },
      create: step,
    });
  }
  await prisma.workProcessStep.deleteMany({
    where: { id: { notIn: WORK_PROCESS_STEPS.map((s) => s.id) } },
  });

  // 4. FAQ items
  for (const faq of FAQ_ITEMS) {
    await prisma.faqItem.upsert({
      where: { id: faq.id },
      update: {
        kicker: faq.kicker,
        title: faq.title,
        answer: faq.answer,
        order: faq.order,
      },
      create: faq,
    });
  }
  await prisma.faqItem.deleteMany({
    where: { id: { notIn: FAQ_ITEMS.map((f) => f.id) } },
  });

  // 5. Brand products
  for (const product of BRAND_PRODUCTS) {
    await prisma.brandProduct.upsert({
      where: { id: product.id },
      update: {
        name: product.name,
        collection: product.collection,
        productImg: product.productImg,
        posterImg: product.posterImg,
        videoUrl: product.videoUrl,
        desc: product.desc,
        isFeatured: product.isFeatured,
        order: product.order,
      },
      create: product,
    });
  }
  await prisma.brandProduct.deleteMany({
    where: { id: { notIn: BRAND_PRODUCTS.map((p) => p.id) } },
  });

  // 6. Contact settings (singleton id = 1, no location)
  await prisma.contactSettings.upsert({
    where: { id: 1 },
    update: {
      intro:
        "À la recherche d'une alternance DevOps pour mon MSc Cloud & Cybersécurité à Epitech. Recruteur, CTO ou équipe technique : écrivez-moi pour échanger sur vos enjeux d'infrastructure, d'architecture ou de produit.",
      email: "contact@leomurail.fr",
      city: "",
      region: "",
      responseDelay: "Sous 24 à 48h ouvrées",
    },
    create: {
      id: 1,
      intro:
        "À la recherche d'une alternance DevOps pour mon MSc Cloud & Cybersécurité à Epitech. Recruteur, CTO ou équipe technique : écrivez-moi pour échanger sur vos enjeux d'infrastructure, d'architecture ou de produit.",
      email: "contact@leomurail.fr",
      city: "",
      region: "",
      responseDelay: "Sous 24 à 48h ouvrées",
    },
  });

  // 7. Social links (GitHub + LinkedIn for personal, Instagram CLIVER for brand)
  const socialLinks = [
    {
      id: 1,
      label: "GitHub",
      url: "https://github.com/leomurail",
      icon: "custom:github",
      placement: "personal",
      order: 0,
    },
    {
      id: 2,
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/l%C3%A9o-murail-8aa072297/",
      icon: "custom:linkedin",
      placement: "personal",
      order: 1,
    },
    {
      id: 3,
      label: "Instagram CLIVER",
      url: "https://instagram.com/cliverproject",
      icon: "custom:instagram",
      placement: "brand",
      order: 2,
    },
  ];
  for (const link of socialLinks) {
    await prisma.socialLink.upsert({
      where: { id: link.id },
      update: {
        label: link.label,
        url: link.url,
        icon: link.icon,
        placement: link.placement,
        order: link.order,
      },
      create: link,
    });
  }
  await prisma.socialLink.deleteMany({
    where: { id: { notIn: socialLinks.map((l) => l.id) } },
  });

  // 8. Contact reasons
  const contactReasons = [
    {
      id: 1,
      value: "alternance-devops",
      label: "Opportunité d'alternance DevOps",
      order: 0,
    },
    {
      id: 2,
      value: "echange-tech",
      label: "Échange technique / Architecture & SaaS",
      order: 1,
    },
    { id: 3, value: "cliver", label: "Marque CLIVER", order: 2 },
    { id: 4, value: "autre", label: "Autre", order: 3 },
  ];
  for (const reason of contactReasons) {
    await prisma.contactReason.upsert({
      where: { id: reason.id },
      update: {
        value: reason.value,
        label: reason.label,
        order: reason.order,
      },
      create: reason,
    });
  }
  await prisma.contactReason.deleteMany({
    where: { id: { notIn: contactReasons.map((r) => r.id) } },
  });

  // 9. Legal pages
  for (const page of LEGAL_PAGES) {
    await prisma.legalPage.upsert({
      where: { slug: page.slug },
      update: {
        title: page.title,
        content: page.content,
      },
      create: page,
    });
  }
  await prisma.legalPage.deleteMany({
    where: { slug: { notIn: LEGAL_PAGES.map((p) => p.slug) } },
  });

  // 10. Categories, Tags, Thumbnails & Projects (clean sync)
  await prisma.tagsJoin.deleteMany({});
  await prisma.projects.deleteMany({});
  await prisma.thumbnails.deleteMany({});
  await prisma.categories.deleteMany({});
  await prisma.tags.deleteMany({});

  const categoryIdBySlug = new Map<string, number>();
  for (const cat of PROJECT_CATEGORIES) {
    const created = await prisma.categories.create({ data: cat });
    categoryIdBySlug.set(cat.slug, created.id);
  }

  const tagIdBySlug = new Map<string, number>();
  for (const tag of PROJECT_TAGS) {
    const created = await prisma.tags.create({ data: tag });
    tagIdBySlug.set(tag.slug, created.id);
  }

  const thumbnailIdByPath = new Map<string, number>();
  for (const thumb of PROJECT_THUMBNAILS) {
    const created = await prisma.thumbnails.create({ data: thumb });
    thumbnailIdByPath.set(thumb.path, created.id);
  }

  for (const proj of PROJECTS_DATA) {
    const categoryId = categoryIdBySlug.get(proj.categorySlug);
    const thumbnailId = thumbnailIdByPath.get(proj.thumbnailPath);
    if (!categoryId || !thumbnailId) {
      throw new Error(`Missing category or thumbnail for project ${proj.slug}`);
    }

    const createdProject = await prisma.projects.create({
      data: {
        name: proj.name,
        slug: proj.slug,
        url: proj.url,
        other_url: proj.other_url,
        desc: proj.desc,
        content: proj.content,
        category_id: categoryId,
        thumbnail_id: thumbnailId,
      },
    });

    const tagJoinData = proj.tags
      .map((tagSlug) => tagIdBySlug.get(tagSlug))
      .filter((id): id is number => typeof id === "number")
      .map((tagId) => ({
        project_id: createdProject.id,
        tag_id: tagId,
      }));

    if (tagJoinData.length > 0) {
      await prisma.tagsJoin.createMany({ data: tagJoinData });
    }
  }

  console.log("Seed completed successfully.");
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
