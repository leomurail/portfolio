# Projets du Portfolio — Léo Murail (Référence & Préparation Back-Office)

> **Usage** : Document de référence regroupant uniquement les projets issus du parcours professionnel et du dossier CDA (positionnement **Builder / Architecture / DevOps & Cybersécurité**, objectif **alternance DevOps 2027 — MSc Cloud & Cyber Epitech**). Aucune modification n'a été faite sur le site ou la base de données : ce fichier sert de socle éditorial pour les futures sessions et le remplissage du back-office.

---

## 1. Règles éditoriales & Stratégie de sélection

- **Projets retenus (5)** : uniquement des projets concrets issus du dossier CDA (entreprise IDIX + projet LMS de formation), alignés avec la posture de **Builder** (conception, architecture, industrialisation CI/CD, conteneurisation, sécurité applicative et infra).
- **Projets volontairement écartés** :
  - *Architecture du Portfolio* (non présenté en tant que projet du portfolio).
  - *CMYK PDF Exporter* (ancien projet, code non conservé, ne reflète plus le niveau actuel).
  - Intégrations WordPress/Divi (OC'COMUNIQUE, 2024) et petits projets scolaires non alignés avec le cap DevOps/Architecture.
  - Missions freelance actuelles (choix de ne pas les mentionner sur le portfolio).
  - *CLIVER* (déjà traité dans la section dédiée `BrandProduct` du portfolio, inutile de le dupliquer dans `Projects`).
- **Confidentialité & Anonymisation** :
  - Les projets réalisés en entreprise (**IDIX**) sont présentés sans code source public ni lien interne.
  - Le projet LMS de formation (**Culture SR**) est présenté comme une **étude de cas technique anonymisée**, sans lien vers la production actuelle ni dépôt public.
- **Contraintes du back-office (`schema.prisma` & `src/app/(public)/projects/[slug]/page.tsx`)** :
  - `name` : `VarChar(64)` max.
  - `slug` : `VarChar(64)` max.
  - `desc` : texte brut découpé par `\n\n+` en paragraphes `<p>` (ne pas utiliser de syntaxe Markdown `#` ou `-` dans le texte collé en back-office).
  - `url` : lien principal optionnel (bouton *« Voir le projet »*).
  - `other_url` : tableau JSON optionnel `[{ "label": "...", "url": "..." }]`.

---

## 2. Catégories & Tags recommandés pour le back-office

### Catégories (`Categories`)
1. **DevOps & Infra** (`devops-infra`) — Conteneurisation, orchestration, CI/CD, sécurité d'infrastructure.
2. **Architecture & Fullstack** (`architecture-fullstack`) — Conception logicielle, API, modélisation BDD, SaaS.
3. **Produits & Outils** (`produits-outils`) — Conception de bout en bout d'outils internes, plugins et moteurs de rendu.

*(Note : les anciennes catégories `Design print` et `Montage vidéo` peuvent être retirées des filtres projets pour recentrer le portfolio sur le positionnement technique.)*

### Tags (`Tags`)
`Docker`, `Docker Compose`, `Docker Swarm`, `Traefik`, `GitLab CI`, `GitHub Actions`, `Capistrano`, `Taskfile`, `Sécurité / OWASP`, `Symfony`, `Doctrine`, `Next.js`, `AstroJS`, `Astrobook`, `TypeScript`, `Vitest`, `MySQL / MariaDB`, `PostgreSQL`, `Figma API`, `Monorepo`, `Zod`, `ESLint`.

---

## 3. Fiches détaillées des 5 projets CDA

---

### Projet 1 — Astro Mail : Plugin Figma & Serveur de rendu

- **Contexte** : Agence IDIX (alternance, 2025–2026) — Projet d'innovation interne conçu de bout en bout (POC → MVP).
- **Rôle** : Conception produit & technique, architecture Monorepo, développement du plugin Figma, du serveur de rendu Astro et de la suite de tests, sécurisation et processus de release.
- **Problématique résolue** : Remplacer une intégration d'e-mails HTML longue et rigide (tableaux imbriqués, CSS inline, compatibilité Outlook/Gmail) par un workflow no-code direct depuis Figma.
- **Architecture & Points techniques clés** :
  - **3 piliers** : Design System Figma strictement en Auto Layout → Plugin Figma (pont bidirectionnel `UIBridge` / `SandboxBridge`, pipeline `Parser → Transformer → Renderer`, export `Multipart/Form-Data`) → Serveur de rendu **Monorepo** (`packages/components`, `packages/renderer`, `packages/server`).
  - **Moteur de rendu & post-traitement DOM** : compilation Astro isolée par requête (`AstroBuilder` sur Node 24) suivie d'un pipeline **JSDOM** (`StyleInliner`, `GapTransformer`, `ColumnSizer`).
  - **Sécurité multi-couches (5 niveaux)** : whitelist IP (`ALLOWED_IPS`), validation du token Figma via `/v1/me` avec cache TTL 1h, liste blanche d'identifiants (`ALLOWED_FIGMA_IDS`), validation stricte **Zod**, et rate limiting par file d'attente (1 build simultané, timeout 60s, max 50 tâches).
  - **Qualité & Release** : **21 fichiers / 127 tests Vitest** (unitaires, intégration composants avec snapshots, intégration actions), gestion centralisée des erreurs (`ErrorService`), packaging d'artefact ZIP via GitLab et transmission sécurisée (Bitwarden).
- **Ressources visuelles disponibles dans `CDA/diagrammes/`** : `diagramme_activite_2.4.8_astro_builder.png`.

#### Champs prêts pour le back-office
- **Nom (`name`)** : `Astro Mail — Plugin Figma & Moteur Email`
- **Slug (`slug`)** : `astro-mail-plugin-figma`
- **Catégorie** : `Produits & Outils`
- **Tags** : `AstroJS`, `TypeScript`, `Figma API`, `Monorepo`, `Sécurité / OWASP`, `Zod`, `Vitest`, `GitLab CI`
- **URL principale (`url`)** : *(vide — outil interne IDIX)*
- **Description (`desc` — prêt à coller)** :

```text
Astro Mail est un outil interne conçu de bout en bout chez IDIX pour automatiser la production de newsletters HTML compatibles avec tous les clients mail (Outlook, Gmail, Apple Mail) directement depuis une maquette Figma, sans intervention manuelle d'un développeur.

Le système repose sur une architecture en trois piliers : un Design System Figma structuré en Auto Layout, un plugin Figma isolé (communication Sandbox/UI via un pont dédié et pipeline Parser, Transformer, Renderer) et un serveur de rendu organisé en Monorepo (librairie de composants email, moteur Astro et API de compilation). Après compilation, une pipeline JSDOM applique automatiquement l'inlining CSS, l'insertion de spacers compatibles email et le calcul responsive des colonnes.

Une attention particulière a été portée à la sécurité et à la fiabilité : architecture de défense en profondeur à 5 niveaux (filtrage IP, validation du token Figma via API avec cache TTL, liste blanche d'identifiants, schémas Zod et limitation de charge par file d'attente) ainsi qu'une suite de 127 tests automatisés sous Vitest couvrant l'ensemble de la chaîne de transformation.
```

---

### Projet 2 — PADDIX Marque Blanche : Moteur de rendu Astro SSR/SSG

- **Contexte** : Agence IDIX (stage + alternance, 2025–2026) — Moteur de rendu générique pour la solution SaaS cross-média **PADDIX** (utilisée pour les démos commerciales et les déclinaisons clients comme GRDF CRAC et Keolis).
- **Rôle** : Conception modulaire, développement des interfaces et blocs dynamiques, documentation de composants isolés sous Astrobook, sécurisation des prévisualisations.
- **Architecture & Points techniques clés** :
  - **Astro v5 Hybride (SSR/SSG)** : prévisualisation dynamique côté serveur (SSR) et génération de sites statiques optimisés (SSG), entièrement pilotés par les données API via le SDK interne `@paddix/paddix-api-client`.
  - **Thématisation dynamique** : personnalisation complète depuis le back-office PADDIX (logo, couleurs, typographies, `border-radius` injectés en Custom Properties CSS) sans redéploiement.
  - **Pattern de séparation en 3 niveaux** : `Orchestrateur (.astro)` → `Logique de transformation & fallbacks (.ts)` → `Composant UI pur (.astro)` isolé et testé dans **Astrobook** avec contrat de types TypeScript partagé.
  - **Instanciation dynamique & Sécurité** : registre central mappant dynamiquement les types de blocs CMS ; middleware de prévisualisation validant les jetons `render_job_id`/`token`, générant un cookie sécurisé `PADDIX_RENDER` (`HTTPOnly`, `Secure`, TTL 30 min) et validant les schémas d'URL via **Zod**.
- **Ressources visuelles disponibles dans `CDA/diagrammes/`** : `carto technique paddix.png`, `diagramme activité export paddix marque blanche.png`, `diagramme utilisation paddix marque blanche.png`, `diagramme_activite_2.2.2_content_article.png`.

#### Champs prêts pour le back-office
- **Nom (`name`)** : `PADDIX Marque Blanche — Moteur Astro`
- **Slug (`slug`)** : `paddix-marque-blanche-astro`
- **Catégorie** : `Produits & Outils`
- **Tags** : `AstroJS`, `Astrobook`, `TypeScript`, `Zod`, `Sécurité / OWASP`, `GitLab CI`
- **URL principale (`url`)** : *(vide — SaaS propriétaire IDIX)*
- **Description (`desc` — prêt à coller)** :

```text
PADDIX Marque Blanche est un moteur de rendu générique conçu au sein de l'écosystème SaaS PADDIX chez IDIX pour générer rapidement des sites web et démonstrations clients entièrement personnalisés à leur charte graphique, sans recréer de rendu sur mesure.

Développé sous Astro v5 en mode hybride (SSR pour la prévisualisation en direct et SSG pour l'export statique), le moteur est entièrement piloté par les données du CMS via un SDK interne. Le thème (couleurs, typographies, logo, arrondis) est injecté dynamiquement en variables CSS et chaque bloc éditorial est résolu via un registre d'instanciation dynamique.

L'architecture repose sur une séparation stricte entre orchestration, transformation typée des données et composants UI purs documentés et validés isolément sous Astrobook. Les prévisualisations sont protégées dès la racine par un middleware vérifiant les jetons API, posant un cookie HTTPOnly/Secure et validant chaque paramètre via Zod.
```

---

### Projet 3 — PADDIX API & Publication Vinci : API Symfony & Workflow Automatisé

- **Contexte** : Agence IDIX (alternance, 2025–2026) — Cœur backend de la solution SaaS multi-tenant **PADDIX** (Symfony, PostgreSQL, Doctrine, architecture par plugins), avec pour cas concret l'automatisation de la publication de newsletters pour **Vinci Autoroutes** (*L'Essentiel*).
- **Rôle** : Évolution de l'API REST existante sans régression, modélisation Doctrine, développement du workflow événementiel d'export et de transfert FTP résilient, industrialisation CI/CD.
- **Architecture & Points techniques clés** :
  - **Architecture modulaire par plugins** : séparation stricte entre le cœur SaaS (`CoreBundle`, `ContentPlugin`) et la logique spécifique au tenant (`EssentielPlugin`).
  - **Modélisation & Migrations Doctrine** : extension non-intrusive de l'entité `Newsletter` (`PublishableInterface` + `PublishableEntityTrait`), génération et nettoyage des migrations SQL PostgreSQL (`published_at`, `unpublished_at`).
  - **Orchestration événementielle & Résilience** : émission de `POST_PUBLISH` captée par `NewsletterSubscriber` → exécution de `NewsletterExportCommand` (déclenchement du rendu Astro/MJML, extraction du ZIP, réécriture des chemins d'assets relatifs en URLs absolues) → upload via `FtpService` (Flysystem) avec **stratégie de retry automatique** (4 tentatives espacées de 10s) et journalisation complète.
  - **Docker & Qualité CI/CD** : environnement local Docker Compose + Traefik (`.traefik.me`) + Makefile + montage sécurisé des clés SSH en lecture seule ; pipeline GitLab CI exécutant **PHPUnit**, **PHPSpec**, **PHPStan niveau 6**, **Rector** et déploiement multi-environnements via **Capistrano**.
- **Ressources visuelles disponibles dans `CDA/diagrammes/`** : `Carto technique Stack Docker Paddix API.png`, `carto déploiement paddix.png`, `diagramme activite paddix api edition publish vinci essentiel.png`, `diagramme activite migrations paddix api.png`.

#### Champs prêts pour le back-office
- **Nom (`name`)** : `PADDIX API — Symfony & Publication Vinci`
- **Slug (`slug`)** : `paddix-api-symfony-vinci`
- **Catégorie** : `Architecture & Fullstack`
- **Tags** : `Symfony`, `Doctrine`, `PostgreSQL`, `Docker`, `Docker Compose`, `Traefik`, `GitLab CI`, `Capistrano`
- **URL principale (`url`)** : *(vide — API interne IDIX)*
- **Description (`desc` — prêt à coller)** :

```text
L'API PADDIX est le cœur backend REST (Symfony, PostgreSQL, Doctrine) de la plateforme SaaS multi-tenant d'IDIX. Elle centralise les données, orchestre les appels vers les moteurs de rendu et sépare le socle générique des développements spécifiques clients via une architecture modulaire par plugins.

J'y ai conçu et implémenté le workflow automatisé de publication de newsletters pour Vinci Autoroutes : évolution non-intrusive de l'entité Newsletter via interfaces et traits Doctrine, migrations PostgreSQL maîtrisées, et orchestration événementielle déclenchant automatiquement le rendu externe, l'extraction de l'archive ZIP et la réécriture des chemins d'assets en URLs absolues.

Pour garantir la fiabilité en production face aux instabilités réseau, le transfert s'appuie sur un FtpService (Flysystem) doté d'une stratégie de reconnexion automatique et d'une journalisation des jobs. Le tout s'inscrit dans un environnement Docker Compose + Traefik unifié par Makefile, validé en CI GitLab (PHPUnit, PHPSpec, PHPStan niveau 6, Rector) et déployé via Capistrano.
```

---

### Projet 4 — FFB RSE : Dockerisation, Symfony & Quality Gates CI/CD

- **Contexte** : Agence IDIX (08/2025 – 10/2025) — Refonte et évolution de la plateforme RSE pour la **Fédération Française du Bâtiment (FFB)**. Projet présenté au Dossier Professionnel du Titre CDA RNCP 6.
- **Rôle** : Mise à niveau de l'environnement Docker multiplateforme, conception BDD/métier/architecture de la section *Ressources*, modernisation de la pipeline de sécurité et qualité GitLab CI.
- **Architecture & Points techniques clés** :
  - **Docker multiplateforme (macOS / Linux)** : résolution des conflits de permissions UID/GID via `--chown` dans le `Dockerfile`, ajout des dépendances système manquantes (`libicu-dev` pour `intl`), automatisation de l'import SQL via `Makefile` (Nginx, PHP-FPM, MariaDB, Traefik).
  - **Conception & Sécurité applicative** : modélisation UML (cas d'utilisation, séquence) et MPD en table unique `ressource_entity` avec relations intègres et colonnes JSON ciblées ; centralisation stricte des règles métier via des **backed Enums PHP 8** (`RessourceCategory`, `RessourceTag`) ; requêtes Doctrine `QueryBuilder` paramétrées contre les injections SQL ; protection CSRF en back-office ; front optimisé (`IntersectionObserver`, gestion cookies `SameSite=Lax`).
  - **CI/CD & Sécurité (Quality Gates)** : alignement de l'image CI Docker et de l'environnement local sur Node 24, résolution des vulnérabilités `npm audit`, migration de JSHint (obsolète) vers **ESLint** avec règles strictes, correction du script `validate-npm.sh` pour bloquer uniquement sur les vulnérabilités critiques. Déploiement multi-environnements GitLab CI + Capistrano sécurisé par clés SSH `ed25519` et variables CI masquées/protégées.
- **Ressources visuelles disponibles dans `CDA/diagrammes/`** : `MPD ressourc eentity FFB RSE.png`, `daigramm utilisation ffb rse.png`.

#### Champs prêts pour le back-office
- **Nom (`name`)** : `FFB RSE — Docker, Symfony & CI/CD`
- **Slug (`slug`)** : `ffb-rse-docker-symfony-cicd`
- **Catégorie** : `DevOps & Infra`
- **Tags** : `Docker`, `Docker Compose`, `Traefik`, `GitLab CI`, `Capistrano`, `Symfony`, `Doctrine`, `MySQL / MariaDB`, `ESLint`, `Sécurité / OWASP`
- **URL principale (`url`)** : *(vide — ou URL publique FFB RSE si souhaité)*
- **Description (`desc` — prêt à coller)** :

```text
Dans le cadre de l'évolution de la plateforme RSE de la Fédération Française du Bâtiment (FFB) chez IDIX, je suis intervenu sur toute la chaîne technique : fiabilisation de l'environnement Docker, conception d'un module complet sous Symfony et sécurisation de la pipeline CI/CD.

J'ai d'abord unifié l'environnement Docker Compose (Nginx, PHP-FPM, MariaDB, Traefik) entre Linux et macOS en résolvant les conflits de permissions UID/GID, en complétant les dépendances système du Dockerfile et en automatisant l'import de base de données via Makefile. J'ai ensuite conçu et implémenté de bout en bout la section Ressources (podcasts, témoignages, liens utiles) : modélisation UML et MPD, énumérations PHP 8 strictes comme source de vérité métier et requêtes Doctrine paramétrées contre les injections SQL.

Enfin, j'ai modernisé le stage Quality Gates de la pipeline GitLab CI : alignement des images sur Node 24, correction de la dette de sécurité npm, migration de JSHint vers ESLint et filtrage précis des vulnérabilités critiques avant déploiement multi-environnements via Capistrano, clés SSH ed25519 et secrets GitLab protégés.
```

---

### Projet 5 — Plateforme LMS & Infrastructure Docker Swarm *(Étude de cas anonymisée)*

- **Contexte** : Projet de formation en équipe pluridisciplinaire (7 personnes : marketing, design, 3 devs, 2 cyber) réalisé pour un organisme indépendant de formation en systèmes, réseaux et cybersécurité (livré en 2026). **Nom et visuels anonymisés par confidentialité.**
- **Rôle** : Porteur de 80 à 90 % de l'implémentation technique — architecture découplée, conception de la base de données (MCD/MLD/MPD), développement API Symfony & front Next.js, et **mise en place complète de l'infrastructure DevOps et CI/CD**.
- **Architecture & Points techniques clés** :
  - **Architecture découplée** : Next.js (SSR, couche IHM, protection des secrets serveur) + API REST Symfony / Doctrine (couche métier et données) + MariaDB.
  - **Modélisation BDD** : conception complète MCD/MLD/MPD, relations bidirectionnelles Doctrine (`Course`, `Attachment`, `Category`, `Thumbnail` avec `orphanRemoval`, `CourseProgress`, `SiteSetting`), traçabilité (`created_by` / `modified_by`), requêtes DQL optimisées (`CourseRepository`).
  - **DevOps & Sécurité d'infrastructure** : Docker Compose en local, **Docker Swarm** sur VPS OVH en dev et production, gestion isolée des secrets par environnement, reverse-proxy **Traefik** (redirection HTTP→HTTPS automatique, certificats Let's Encrypt, TLS 1.2 minimum, en-têtes anti-XSS/MITM), automatisation des déploiements via **Taskfile** (`task prod:deploy`) et pipeline **GitHub Actions** multi-branches (`main`, `dev`, `release-*`) avec transfert filtré via `rsync` sur SSH.
- **Ressources visuelles disponibles dans `CDA/diagrammes/`** : `carto déploiement culture-sr.png`, `carto technique culture-sr.png`, `MCD base de donnée culture-sr.png`, `MPD base de donnée culture-sr.png` *(à nettoyer/anonymiser si le nom apparaît dans le titre du schéma)*.

#### Champs prêts pour le back-office
- **Nom (`name`)** : `Plateforme LMS & Infra Docker Swarm`
- **Slug (`slug`)** : `plateforme-lms-docker-swarm`
- **Catégorie** : `DevOps & Infra`
- **Tags** : `Docker Swarm`, `Docker`, `Traefik`, `GitHub Actions`, `Taskfile`, `Symfony`, `Next.js`, `MySQL / MariaDB`, `Sécurité / OWASP`
- **URL principale (`url`)** : *(vide — étude de cas anonymisée, pas de lien prod)*
- **Description (`desc` — prêt à coller)** :

```text
Conception, développement et déploiement d'une plateforme pédagogique complète (site vitrine, espace de cours LMS et back-office d'administration) réalisée en équipe pluridisciplinaire pour un organisme indépendant de formation en systèmes, réseaux et cybersécurité (étude de cas anonymisée).

Suite à un audit révélant des vulnérabilités sur l'existant, j'ai porté l'architecture découplée du projet : un frontend Next.js en rendu serveur (SSR) pour protéger les échanges côté serveur, couplé à une API REST Symfony avec MariaDB. J'ai conçu le modèle relationnel complet (MCD/MLD/MPD), les entités Doctrine avec gestion stricte du cycle de vie des médias et traçabilité des actions, ainsi que les requêtes de filtrage et pagination.

Côté infrastructure, j'ai mis en place toute la chaîne DevOps : conteneurisation Docker Compose en local, orchestration Docker Swarm sur VPS pour les environnements distants, reverse-proxy Traefik (HTTPS automatique Let's Encrypt, TLS 1.2+, en-têtes de sécurité), automatisation par Taskfile et pipeline CI/CD GitHub Actions multi-environnements.
```

---

## 4. Piste complémentaire présente dans `CDA/documents/`

Le dossier `CDA/documents/` contient également des ressources sur **Paddix GRDF CRAC** (`Paddix GRDF CRAC render`, `Padix GRDF CRAC API`, et `05b-activity-crac-puppeteer.png`). Si tu souhaites un 6e projet ou mettre davantage en avant la refonte du moteur de rendu HTML/PDF pour GRDF CRAC, il peut facilement être ajouté comme fiche dédiée.

---

## 5. Checklist avant saisie dans le back-office

- [ ] Valider les 3 catégories retenues (`DevOps & Infra`, `Architecture & Fullstack`, `Produits & Outils`) et nettoyer les anciennes catégories non utilisées.
- [ ] Créer/vérifier les tags techniques listés en section 2.
- [ ] Sélectionner 1 visuel propre (`thumbnail`) par projet parmi les schémas de `CDA/diagrammes/` (en anonymisant le titre si besoin pour le projet 5).
