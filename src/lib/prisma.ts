import { PrismaClient } from "@prisma/client";

interface MockAdminUser {
  id: number;
  username: string;
  password_hash: string;
  role: string;
  token_version: number;
  failed_attempts: number;
  locked_until: Date | null;
  singleton_key: string | null;
  created_at: Date;
  updated_at: Date;
}

interface MockCategory {
  id: number;
  name: string;
  slug: string;
  color: string;
  icon?: string | null;
}

interface MockTag {
  id: number;
  name: string;
  slug: string;
}

interface MockThumbnail {
  id: number;
  path: string;
  alt: string;
  width: number;
  height: number;
}

interface MockProject {
  id: number;
  category_id: number;
  thumbnail_id: number;
  name: string;
  slug: string;
  url: string;
  other_url: unknown;
  desc: string | null;
}

interface MockTagJoin {
  project_id: number;
  tag_id: number;
}

interface MockDbStore {
  categories: MockCategory[];
  tags: MockTag[];
  thumbnails: MockThumbnail[];
  projects: MockProject[];
  tagsJoin: MockTagJoin[];
  nextIds: {
    categories: number;
    tags: number;
    thumbnails: number;
    projects: number;
  };
}

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
  mockAdminUsers: MockAdminUser[] | undefined;
  mockAdminNextId: number | undefined;
  mockDb: MockDbStore | undefined;
};

let loggedMockNotice = false;
let dbOffline = false;

function logMockNotice() {
  if (!loggedMockNotice) {
    loggedMockNotice = true;
    console.info("[Prisma] Database not connected — using in-memory fallback");
  }
}

function getMockAdminStore(): MockAdminUser[] {
  if (!globalForPrisma.mockAdminUsers) {
    globalForPrisma.mockAdminUsers = [];
    globalForPrisma.mockAdminNextId = 1;
  }
  return globalForPrisma.mockAdminUsers;
}

function getMockDbStore(): MockDbStore {
  if (!globalForPrisma.mockDb) {
    globalForPrisma.mockDb = {
      categories: [
        { id: 1, name: "Développement web", slug: "web-development", color: "#be45ff", icon: "custom:code-editing" },
        { id: 2, name: "Design web", slug: "web-design", color: "#0045f3", icon: "custom:web-design" },
        { id: 3, name: "Design print", slug: "print-design", color: "#f2005a", icon: "custom:print-design" },
      ],
      tags: [
        { id: 1, name: "Next.js", slug: "nextjs" },
        { id: 2, name: "React", slug: "react" },
        { id: 3, name: "TypeScript", slug: "typescript" },
        { id: 4, name: "Figma", slug: "figma" },
        { id: 5, name: "Three.js", slug: "threejs" },
        { id: 6, name: "Design System", slug: "design-system" },
        { id: 7, name: "Print", slug: "print" },
        { id: 8, name: "JavaScript", slug: "javascript" },
        { id: 9, name: "HTML / CSS", slug: "html-css" },
        { id: 10, name: "PHP", slug: "php" },
        { id: 11, name: "UI / UX", slug: "ui-ux" },
      ],
      thumbnails: [
        {
          id: 1,
          path: "/img/thumbnails/privio-cloud-page.webp",
          alt: "Privio Cloud",
          width: 1200,
          height: 800,
        },
        {
          id: 2,
          path: "/img/thumbnails/country-visualizer.webp",
          alt: "Country Visualizer",
          width: 1200,
          height: 800,
        },
        {
          id: 3,
          path: "/img/thumbnails/be-sync.webp",
          alt: "Be Sync",
          width: 1200,
          height: 800,
        },
        {
          id: 4,
          path: "/img/thumbnails/coraline-bijoux.webp",
          alt: "Coraline Bijoux",
          width: 1200,
          height: 800,
        },
        {
          id: 5,
          path: "/img/thumbnails/cmyk-pdf-exporter.webp",
          alt: "CMYK PDF Exporter",
          width: 1200,
          height: 800,
        },
        {
          id: 6,
          path: "/img/thumbnails/parlons-crypto.webp",
          alt: "Parlons Crypto",
          width: 1200,
          height: 800,
        },
        {
          id: 7,
          path: "/img/thumbnails/bobbys-travel.webp",
          alt: "Bobby's Travel",
          width: 1200,
          height: 800,
        },
        {
          id: 8,
          path: "/img/thumbnails/calculate.webp",
          alt: "Calculate",
          width: 1200,
          height: 800,
        },
        {
          id: 9,
          path: "/img/thumbnails/cultura-news.webp",
          alt: "Cultura News",
          width: 1200,
          height: 800,
        },
        {
          id: 10,
          path: "/img/thumbnails/img-uploader.webp",
          alt: "IMG Uploader",
          width: 1200,
          height: 800,
        },
        {
          id: 11,
          path: "/img/thumbnails/inti.webp",
          alt: "Inti Énergies Solidaires",
          width: 1200,
          height: 800,
        },
        {
          id: 12,
          path: "/img/thumbnails/k-creation.webp",
          alt: "K.réation",
          width: 1200,
          height: 800,
        },
        {
          id: 13,
          path: "/img/thumbnails/netflix-project.webp",
          alt: "Refonte Netflix",
          width: 1200,
          height: 800,
        },
        {
          id: 14,
          path: "/img/thumbnails/steam.webp",
          alt: "Refonte Steam",
          width: 1200,
          height: 800,
        },
        {
          id: 15,
          path: "/img/thumbnails/ticketmaster.webp",
          alt: "Refonte Ticketmaster",
          width: 1200,
          height: 800,
        },
      ],
      projects: [
        {
          id: 1,
          category_id: 1,
          thumbnail_id: 2,
          name: "Country Visualizer",
          slug: "country-visualizer",
          url: "https://github.com",
          other_url: null,
          desc: "Application web interactive permettant d'explorer les pays du monde, leurs indicateurs clés et leurs relations géographiques avec une interface fluide et rapide.",
        },
        {
          id: 2,
          category_id: 2,
          thumbnail_id: 4,
          name: "Coraline Bijoux",
          slug: "coraline-bijoux",
          url: "https://github.com",
          other_url: null,
          desc: "Conception d'une identité digitale et d'une boutique en ligne élégante mettant en valeur les créations artisanales de bijouterie.",
        },
        {
          id: 3,
          category_id: 3,
          thumbnail_id: 5,
          name: "CMYK PDF Exporter",
          slug: "cmyk-pdf-exporter",
          url: "https://github.com",
          other_url: null,
          desc: "Outil dédié à la préparation de fichiers prêts pour l'impression professionnelle avec gestion précise des profils colorimétriques CMJN.",
        },
        {
          id: 4,
          category_id: 2,
          thumbnail_id: 3,
          name: "Be Sync",
          slug: "be-sync",
          url: "https://github.com",
          other_url: null,
          desc: "Direction artistique et maquettage complet d'une application collaborative pensée pour synchroniser les équipes créatives.",
        },
        {
          id: 5,
          category_id: 1,
          thumbnail_id: 6,
          name: "Parlons Crypto",
          slug: "parlons-crypto",
          url: "https://github.com",
          other_url: null,
          desc: "Plateforme éditoriale et tableau de bord dédié à la vulgarisation de l'écosystème Web3 et au suivi des marchés en temps réel.",
        },
        {
          id: 6,
          category_id: 1,
          thumbnail_id: 7,
          name: "Bobby's Travel",
          slug: "bobbys-travel",
          url: "https://github.com",
          other_url: null,
          desc: "Jeu vidéo rétro en pixel art dans l'espace où le joueur incarne Bobby à travers différents niveaux et planètes, développé en JavaScript.",
        },
        {
          id: 7,
          category_id: 1,
          thumbnail_id: 8,
          name: "Calculate",
          slug: "calculate",
          url: "https://github.com",
          other_url: null,
          desc: "Calculatrice web interactive au design isométrique pastel offrant une prise en main fluide et des animations soignées.",
        },
        {
          id: 8,
          category_id: 1,
          thumbnail_id: 9,
          name: "Cultura News",
          slug: "cultura-news",
          url: "https://github.com",
          other_url: null,
          desc: "Plateforme éditoriale d'actualités culturelles dédiée au cinéma, aux nouvelles technologies et aux jeux vidéo, avec recherche par catégorie.",
        },
        {
          id: 9,
          category_id: 1,
          thumbnail_id: 10,
          name: "IMG Uploader",
          slug: "img-uploader",
          url: "https://github.com",
          other_url: null,
          desc: "Service web minimaliste et gratuit permettant de téléverser et partager rapidement des images aux formats WebP, PNG et JPEG.",
        },
        {
          id: 10,
          category_id: 2,
          thumbnail_id: 11,
          name: "Inti Énergies Solidaires",
          slug: "inti-energies-solidaires",
          url: "https://github.com",
          other_url: null,
          desc: "Refonte de l'expérience utilisateur et de l'interface web pour l'association Inti, dédiée à la diffusion d'outils de cuisson écologique.",
        },
        {
          id: 11,
          category_id: 2,
          thumbnail_id: 12,
          name: "K.réation",
          slug: "k-creation",
          url: "https://github.com",
          other_url: null,
          desc: "Conception de l'identité digitale et du site vitrine de K.réation, spécialiste de la conception de cuisines et d'aménagements sur-mesure.",
        },
        {
          id: 12,
          category_id: 2,
          thumbnail_id: 13,
          name: "Refonte Netflix",
          slug: "netflix-project",
          url: "https://github.com",
          other_url: null,
          desc: "Exercice de refonte UI/UX de l'interface de streaming Netflix mettant l'accent sur la navigation par catégorie et la mise en valeur des suggestions.",
        },
        {
          id: 13,
          category_id: 2,
          thumbnail_id: 14,
          name: "Refonte Steam",
          slug: "steam",
          url: "https://github.com",
          other_url: null,
          desc: "Modernisation graphique de la boutique et de l'interface communautaire Steam avec une hiérarchie visuelle épurée.",
        },
        {
          id: 14,
          category_id: 2,
          thumbnail_id: 15,
          name: "Refonte Ticketmaster",
          slug: "ticketmaster",
          url: "https://github.com",
          other_url: null,
          desc: "Réinterprétation visuelle de la plateforme de billetterie Ticketmaster pour fluidifier la découverte et la réservation d'événements et festivals.",
        },
        {
          id: 15,
          category_id: 1,
          thumbnail_id: 1,
          name: "Privio Cloud",
          slug: "privio-cloud",
          url: "https://github.com",
          other_url: null,
          desc: "Solution de stockage cloud moderne axée sur la confidentialité et la performance, développée avec Next.js et TypeScript.",
        },
      ],
      tagsJoin: [
        { project_id: 1, tag_id: 2 },
        { project_id: 1, tag_id: 3 },
        { project_id: 2, tag_id: 4 },
        { project_id: 2, tag_id: 6 },
        { project_id: 3, tag_id: 7 },
        { project_id: 3, tag_id: 3 },
        { project_id: 4, tag_id: 4 },
        { project_id: 4, tag_id: 6 },
        { project_id: 5, tag_id: 1 },
        { project_id: 5, tag_id: 3 },
        { project_id: 6, tag_id: 8 },
        { project_id: 6, tag_id: 9 },
        { project_id: 7, tag_id: 8 },
        { project_id: 7, tag_id: 9 },
        { project_id: 7, tag_id: 11 },
        { project_id: 8, tag_id: 10 },
        { project_id: 8, tag_id: 9 },
        { project_id: 8, tag_id: 8 },
        { project_id: 9, tag_id: 1 },
        { project_id: 9, tag_id: 3 },
        { project_id: 9, tag_id: 11 },
        { project_id: 10, tag_id: 4 },
        { project_id: 10, tag_id: 11 },
        { project_id: 10, tag_id: 6 },
        { project_id: 11, tag_id: 4 },
        { project_id: 11, tag_id: 11 },
        { project_id: 12, tag_id: 4 },
        { project_id: 12, tag_id: 11 },
        { project_id: 13, tag_id: 4 },
        { project_id: 13, tag_id: 11 },
        { project_id: 13, tag_id: 6 },
        { project_id: 14, tag_id: 4 },
        { project_id: 14, tag_id: 11 },
        { project_id: 15, tag_id: 1 },
        { project_id: 15, tag_id: 2 },
        { project_id: 15, tag_id: 3 },
      ],
      nextIds: {
        categories: 4,
        tags: 12,
        thumbnails: 16,
        projects: 16,
      },
    };
  }
  return globalForPrisma.mockDb;
}

function sortByOrder<T extends Record<string, unknown>>(
  items: T[],
  orderBy?: Record<string, "asc" | "desc">,
): T[] {
  if (!orderBy) return [...items];
  const entries = Object.entries(orderBy);
  if (entries.length === 0) return [...items];
  const [key, dir] = entries[0];
  return [...items].sort((a, b) => {
    const va = a[key];
    const vb = b[key];
    if (va === vb) return 0;
    if (va === undefined || va === null) return 1;
    if (vb === undefined || vb === null) return -1;
    const cmp = va < vb ? -1 : 1;
    return dir === "desc" ? -cmp : cmp;
  });
}

function matchesWhere<T extends Record<string, unknown>>(
  item: T,
  where?: Record<string, unknown>,
): boolean {
  if (!where) return true;
  return Object.entries(where).every(([k, v]) => item[k] === v);
}

function hydrateProject(store: MockDbStore, project: MockProject) {
  const category =
    store.categories.find((c) => c.id === project.category_id) ?? {
      id: project.category_id,
      name: "Sans catégorie",
      slug: "uncategorized",
      color: "#0045f3",
    };
  const thumbnail =
    store.thumbnails.find((t) => t.id === project.thumbnail_id) ?? {
      id: project.thumbnail_id,
      path: "",
      alt: project.name,
      width: 1200,
      height: 800,
    };
  const tags_join = store.tagsJoin
    .filter((tj) => tj.project_id === project.id)
    .map((tj) => ({
      project_id: tj.project_id,
      tag_id: tj.tag_id,
      tags: store.tags.find((t) => t.id === tj.tag_id) ?? null,
    }));

  return {
    ...project,
    category: { ...category },
    thumbnail: { ...thumbnail },
    tags_join,
  };
}

function createMockAdminUsersDelegate() {
  return {
    findMany: async () => [...getMockAdminStore()],
    count: async () => getMockAdminStore().length,
    findFirst: async (args?: {
      where?: Partial<MockAdminUser>;
    }): Promise<MockAdminUser | null> => {
      const store = getMockAdminStore();
      if (!args?.where) return store[0] ?? null;
      return (
        store.find((u) =>
          Object.entries(args.where!).every(
            ([k, v]) => u[k as keyof MockAdminUser] === v,
          ),
        ) ?? null
      );
    },
    findUnique: async (args?: {
      where?: { id?: number; username?: string; singleton_key?: string };
    }): Promise<MockAdminUser | null> => {
      const store = getMockAdminStore();
      const where = args?.where;
      if (!where) return null;
      return (
        store.find(
          (u) =>
            (where.id !== undefined && u.id === where.id) ||
            (where.username !== undefined && u.username === where.username) ||
            (where.singleton_key !== undefined &&
              u.singleton_key === where.singleton_key),
        ) ?? null
      );
    },
    create: async (args: {
      data: Partial<MockAdminUser> & {
        username: string;
        password_hash: string;
      };
    }): Promise<MockAdminUser> => {
      const store = getMockAdminStore();
      if (store.some((u) => u.username === args.data.username)) {
        throw new Error("Unique constraint failed on username");
      }
      if (
        args.data.singleton_key &&
        store.some((u) => u.singleton_key === args.data.singleton_key)
      ) {
        throw new Error("Unique constraint failed on singleton_key");
      }
      const now = new Date();
      const id = globalForPrisma.mockAdminNextId ?? store.length + 1;
      globalForPrisma.mockAdminNextId = id + 1;
      const created: MockAdminUser = {
        id,
        username: args.data.username,
        password_hash: args.data.password_hash,
        role: args.data.role ?? "admin",
        token_version: args.data.token_version ?? 1,
        failed_attempts: args.data.failed_attempts ?? 0,
        locked_until: args.data.locked_until ?? null,
        singleton_key: args.data.singleton_key ?? null,
        created_at: now,
        updated_at: now,
      };
      store.push(created);
      return { ...created };
    },
    update: async (args: {
      where: { id?: number; username?: string };
      data: Record<string, unknown>;
    }): Promise<MockAdminUser> => {
      const store = getMockAdminStore();
      const idx = store.findIndex(
        (u) =>
          (args.where.id !== undefined && u.id === args.where.id) ||
          (args.where.username !== undefined &&
            u.username === args.where.username),
      );
      if (idx === -1) {
        throw new Error("Record to update not found");
      }
      const current = store[idx];
      const next: MockAdminUser = { ...current, updated_at: new Date() };
      for (const [key, val] of Object.entries(args.data)) {
        if (
          val &&
          typeof val === "object" &&
          "increment" in (val as Record<string, unknown>) &&
          typeof (val as { increment: unknown }).increment === "number"
        ) {
          const prev = next[key as keyof MockAdminUser];
          if (typeof prev === "number") {
            (next as unknown as Record<string, unknown>)[key] =
              prev + (val as { increment: number }).increment;
          }
        } else {
          (next as unknown as Record<string, unknown>)[key] = val;
        }
      }
      store[idx] = next;
      return { ...next };
    },
    delete: async (args: { where: { id: number } }) => {
      const store = getMockAdminStore();
      const idx = store.findIndex((u) => u.id === args.where.id);
      if (idx === -1) throw new Error("Record not found");
      const [removed] = store.splice(idx, 1);
      return removed;
    },
  };
}

function createMockCategoriesDelegate() {
  return {
    findMany: async (args?: {
      where?: Record<string, unknown>;
      orderBy?: Record<string, "asc" | "desc">;
      include?: { projects?: unknown };
    }) => {
      const store = getMockDbStore();
      const filtered = store.categories.filter((c) =>
        matchesWhere(c as unknown as Record<string, unknown>, args?.where),
      );
      const sorted = sortByOrder(
        filtered as unknown as Record<string, unknown>[],
        args?.orderBy,
      ) as unknown as MockCategory[];
      if (args?.include?.projects) {
        const projOrder =
          typeof args.include.projects === "object" &&
          args.include.projects !== null &&
          "orderBy" in args.include.projects
            ? (args.include.projects as { orderBy?: Record<string, "asc" | "desc"> })
                .orderBy
            : undefined;
        return sorted.map((cat) => {
          const catProjects = store.projects.filter(
            (p) => p.category_id === cat.id,
          );
          const sortedProjects = sortByOrder(
            catProjects as unknown as Record<string, unknown>[],
            projOrder,
          ) as unknown as MockProject[];
          return {
            ...cat,
            projects: sortedProjects.map((p) => hydrateProject(store, p)),
          };
        });
      }
      return sorted.map((c) => ({ ...c }));
    },
    findFirst: async (args?: { where?: Record<string, unknown> }) => {
      const store = getMockDbStore();
      const match = store.categories.find((c) =>
        matchesWhere(c as unknown as Record<string, unknown>, args?.where),
      );
      return match ? { ...match } : null;
    },
    findUnique: async (args?: { where?: { id?: number } }) => {
      const store = getMockDbStore();
      if (!args?.where?.id) return null;
      const match = store.categories.find((c) => c.id === args.where!.id);
      return match ? { ...match } : null;
    },
    count: async () => getMockDbStore().categories.length,
    create: async (args: { data: Omit<MockCategory, "id"> }) => {
      const store = getMockDbStore();
      const created: MockCategory = {
        id: store.nextIds.categories++,
        name: args.data.name,
        slug: args.data.slug,
        color: args.data.color,
        icon: args.data.icon ?? null,
      };
      store.categories.push(created);
      return { ...created };
    },
    update: async (args: {
      where: { id: number };
      data: Partial<Omit<MockCategory, "id">>;
    }) => {
      const store = getMockDbStore();
      const idx = store.categories.findIndex((c) => c.id === args.where.id);
      if (idx === -1) throw new Error("Category not found");
      store.categories[idx] = { ...store.categories[idx], ...args.data };
      return { ...store.categories[idx] };
    },
    delete: async (args: { where: { id: number } }) => {
      const store = getMockDbStore();
      if (store.projects.some((p) => p.category_id === args.where.id)) {
        const err = new Error("Foreign key constraint failed") as Error & {
          code?: string;
        };
        err.code = "P2003";
        throw err;
      }
      const idx = store.categories.findIndex((c) => c.id === args.where.id);
      if (idx === -1) throw new Error("Category not found");
      const [removed] = store.categories.splice(idx, 1);
      return removed;
    },
  };
}

function createMockTagsDelegate() {
  return {
    findMany: async (args?: {
      where?: Record<string, unknown>;
      orderBy?: Record<string, "asc" | "desc">;
    }) => {
      const store = getMockDbStore();
      const filtered = store.tags.filter((t) =>
        matchesWhere(t as unknown as Record<string, unknown>, args?.where),
      );
      return (
        sortByOrder(
          filtered as unknown as Record<string, unknown>[],
          args?.orderBy,
        ) as unknown as MockTag[]
      ).map((t) => ({ ...t }));
    },
    findFirst: async (args?: { where?: Record<string, unknown> }) => {
      const store = getMockDbStore();
      const match = store.tags.find((t) =>
        matchesWhere(t as unknown as Record<string, unknown>, args?.where),
      );
      return match ? { ...match } : null;
    },
    findUnique: async (args?: { where?: { id?: number } }) => {
      const store = getMockDbStore();
      if (!args?.where?.id) return null;
      const match = store.tags.find((t) => t.id === args.where!.id);
      return match ? { ...match } : null;
    },
    count: async () => getMockDbStore().tags.length,
    create: async (args: { data: Omit<MockTag, "id"> }) => {
      const store = getMockDbStore();
      const created: MockTag = {
        id: store.nextIds.tags++,
        name: args.data.name,
        slug: args.data.slug,
      };
      store.tags.push(created);
      return { ...created };
    },
    update: async (args: {
      where: { id: number };
      data: Partial<Omit<MockTag, "id">>;
    }) => {
      const store = getMockDbStore();
      const idx = store.tags.findIndex((t) => t.id === args.where.id);
      if (idx === -1) throw new Error("Tag not found");
      store.tags[idx] = { ...store.tags[idx], ...args.data };
      return { ...store.tags[idx] };
    },
    delete: async (args: { where: { id: number } }) => {
      const store = getMockDbStore();
      if (store.tagsJoin.some((tj) => tj.tag_id === args.where.id)) {
        const err = new Error("Foreign key constraint failed") as Error & {
          code?: string;
        };
        err.code = "P2003";
        throw err;
      }
      const idx = store.tags.findIndex((t) => t.id === args.where.id);
      if (idx === -1) throw new Error("Tag not found");
      const [removed] = store.tags.splice(idx, 1);
      return removed;
    },
  };
}

function createMockThumbnailsDelegate() {
  return {
    findMany: async (args?: {
      where?: Record<string, unknown>;
      orderBy?: Record<string, "asc" | "desc">;
    }) => {
      const store = getMockDbStore();
      const filtered = store.thumbnails.filter((t) =>
        matchesWhere(t as unknown as Record<string, unknown>, args?.where),
      );
      return (
        sortByOrder(
          filtered as unknown as Record<string, unknown>[],
          args?.orderBy,
        ) as unknown as MockThumbnail[]
      ).map((t) => ({ ...t }));
    },
    findFirst: async (args?: { where?: Record<string, unknown> }) => {
      const store = getMockDbStore();
      const match = store.thumbnails.find((t) =>
        matchesWhere(t as unknown as Record<string, unknown>, args?.where),
      );
      return match ? { ...match } : null;
    },
    findUnique: async (args?: { where?: { id?: number } }) => {
      const store = getMockDbStore();
      if (!args?.where?.id) return null;
      const match = store.thumbnails.find((t) => t.id === args.where!.id);
      return match ? { ...match } : null;
    },
    count: async () => getMockDbStore().thumbnails.length,
    create: async (args: { data: Omit<MockThumbnail, "id"> }) => {
      const store = getMockDbStore();
      const created: MockThumbnail = {
        id: store.nextIds.thumbnails++,
        path: args.data.path,
        alt: args.data.alt,
        width: args.data.width,
        height: args.data.height,
      };
      store.thumbnails.push(created);
      return { ...created };
    },
    update: async (args: {
      where: { id: number };
      data: Partial<Omit<MockThumbnail, "id">>;
    }) => {
      const store = getMockDbStore();
      const idx = store.thumbnails.findIndex((t) => t.id === args.where.id);
      if (idx === -1) throw new Error("Thumbnail not found");
      store.thumbnails[idx] = { ...store.thumbnails[idx], ...args.data };
      return { ...store.thumbnails[idx] };
    },
    delete: async (args: { where: { id: number } }) => {
      const store = getMockDbStore();
      if (store.projects.some((p) => p.thumbnail_id === args.where.id)) {
        const err = new Error("Foreign key constraint failed") as Error & {
          code?: string;
        };
        err.code = "P2003";
        throw err;
      }
      const idx = store.thumbnails.findIndex((t) => t.id === args.where.id);
      if (idx === -1) throw new Error("Thumbnail not found");
      const [removed] = store.thumbnails.splice(idx, 1);
      return removed;
    },
  };
}

function createMockProjectsDelegate() {
  return {
    findMany: async (args?: {
      where?: Record<string, unknown>;
      orderBy?: Record<string, "asc" | "desc">;
    }) => {
      const store = getMockDbStore();
      const filtered = store.projects.filter((p) =>
        matchesWhere(p as unknown as Record<string, unknown>, args?.where),
      );
      const sorted = sortByOrder(
        filtered as unknown as Record<string, unknown>[],
        args?.orderBy,
      ) as unknown as MockProject[];
      return sorted.map((p) => hydrateProject(store, p));
    },
    findFirst: async (args?: {
      where?: Record<string, unknown>;
      orderBy?: Record<string, "asc" | "desc">;
    }) => {
      const store = getMockDbStore();
      const filtered = store.projects.filter((p) =>
        matchesWhere(p as unknown as Record<string, unknown>, args?.where),
      );
      const sorted = sortByOrder(
        filtered as unknown as Record<string, unknown>[],
        args?.orderBy,
      ) as unknown as MockProject[];
      const match = sorted[0];
      return match ? hydrateProject(store, match) : null;
    },
    findUnique: async (args?: { where?: { id?: number } }) => {
      const store = getMockDbStore();
      if (!args?.where?.id) return null;
      const match = store.projects.find((p) => p.id === args.where!.id);
      return match ? hydrateProject(store, match) : null;
    },
    count: async () => getMockDbStore().projects.length,
    create: async (args: {
      data: Omit<MockProject, "id" | "other_url"> & { other_url?: unknown };
    }) => {
      const store = getMockDbStore();
      const created: MockProject = {
        id: store.nextIds.projects++,
        category_id: args.data.category_id,
        thumbnail_id: args.data.thumbnail_id,
        name: args.data.name,
        slug: args.data.slug,
        url: args.data.url,
        other_url: args.data.other_url ?? null,
        desc: args.data.desc ?? null,
      };
      store.projects.push(created);
      return hydrateProject(store, created);
    },
    update: async (args: {
      where: { id: number };
      data: Partial<Omit<MockProject, "id">>;
    }) => {
      const store = getMockDbStore();
      const idx = store.projects.findIndex((p) => p.id === args.where.id);
      if (idx === -1) throw new Error("Project not found");
      store.projects[idx] = { ...store.projects[idx], ...args.data };
      return hydrateProject(store, store.projects[idx]);
    },
    delete: async (args: { where: { id: number } }) => {
      const store = getMockDbStore();
      const idx = store.projects.findIndex((p) => p.id === args.where.id);
      if (idx === -1) throw new Error("Project not found");
      const [removed] = store.projects.splice(idx, 1);
      return removed;
    },
  };
}

function createMockTagsJoinDelegate() {
  return {
    findMany: async (args?: { where?: Record<string, unknown> }) => {
      const store = getMockDbStore();
      return store.tagsJoin.filter((tj) =>
        matchesWhere(tj as unknown as Record<string, unknown>, args?.where),
      );
    },
    createMany: async (args: { data: MockTagJoin[] }) => {
      const store = getMockDbStore();
      let count = 0;
      for (const row of args.data ?? []) {
        if (
          !store.tagsJoin.some(
            (tj) =>
              tj.project_id === row.project_id && tj.tag_id === row.tag_id,
          )
        ) {
          store.tagsJoin.push({
            project_id: row.project_id,
            tag_id: row.tag_id,
          });
          count++;
        }
      }
      return { count };
    },
    deleteMany: async (args?: { where?: Record<string, unknown> }) => {
      const store = getMockDbStore();
      const before = store.tagsJoin.length;
      store.tagsJoin = store.tagsJoin.filter(
        (tj) =>
          !matchesWhere(tj as unknown as Record<string, unknown>, args?.where),
      );
      return { count: before - store.tagsJoin.length };
    },
  };
}

function createMockPrisma(): PrismaClient {
  logMockNotice();
  const delegates: Record<string, unknown> = {
    adminUsers: createMockAdminUsersDelegate(),
    categories: createMockCategoriesDelegate(),
    tags: createMockTagsDelegate(),
    thumbnails: createMockThumbnailsDelegate(),
    projects: createMockProjectsDelegate(),
    tagsJoin: createMockTagsJoinDelegate(),
  };
  const noOp = {
    findMany: async () => [],
    findFirst: async () => null,
    findUnique: async () => null,
    create: async (d?: { data?: Record<string, unknown> }) => d?.data ?? {},
    createMany: async () => ({ count: 0 }),
    update: async (d?: { data?: Record<string, unknown> }) => d?.data ?? {},
    upsert: async (d?: { create?: Record<string, unknown> }) => d?.create ?? {},
    delete: async () => ({}),
    deleteMany: async () => ({ count: 0 }),
    count: async () => 0,
  };
  const mockProxy: unknown = new Proxy(
    {},
    {
      get(_, prop) {
        if (typeof prop === "string" && prop in delegates) {
          return delegates[prop];
        }
        if (prop === "$transaction") {
          return async (
            arg: ((tx: unknown) => Promise<unknown>) | Promise<unknown>[],
          ) => {
            if (typeof arg === "function") {
              return arg(mockProxy);
            }
            return Promise.all(arg);
          };
        }
        if (prop === "$connect" || prop === "$disconnect") {
          return async () => {};
        }
        return noOp;
      },
    },
  );
  return mockProxy as PrismaClient;
}

function isConnectionError(err: unknown): boolean {
  if (!err || typeof err !== "object") return false;
  const code = (err as { code?: string }).code;
  const name = (err as { name?: string }).name;
  // Do NOT treat constraint violations (P2002, P2003, P2025) as DB offline!
  if (typeof code === "string" && /^P20\d\d$/.test(code)) {
    return false;
  }
  return (
    name === "PrismaClientInitializationError" ||
    code === "P1001" ||
    code === "P1002" ||
    code === "P1003" ||
    code === "P1008" ||
    code === "P1017"
  );
}

function createResilientPrisma(): PrismaClient {
  if (!process.env.DATABASE_URL) {
    dbOffline = true;
    return createMockPrisma();
  }

  let client: PrismaClient;
  try {
    client = globalForPrisma.prisma ?? new PrismaClient();
    if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = client;
  } catch {
    dbOffline = true;
    return createMockPrisma();
  }

  const fallback = createMockPrisma();

  return new Proxy(client, {
    get(target, prop, receiver) {
      if (dbOffline) {
        return Reflect.get(fallback, prop);
      }

      const value = Reflect.get(target, prop, receiver);
      if (typeof prop === "string" && prop.startsWith("$")) {
        if (typeof value === "function") {
          return async (...args: unknown[]) => {
            if (dbOffline) {
              const fbVal = Reflect.get(fallback, prop);
              return typeof fbVal === "function" ? fbVal(...args) : null;
            }
            try {
              return await value.apply(target, args);
            } catch (err) {
              if (!isConnectionError(err)) throw err;
              dbOffline = true;
              logMockNotice();
              const fbVal = Reflect.get(fallback, prop);
              return typeof fbVal === "function" ? fbVal(...args) : null;
            }
          };
        }
        return value;
      }

      if (value && typeof value === "object") {
        return new Proxy(value, {
          get(modelTarget, methodName, modelReceiver) {
            const method = Reflect.get(modelTarget, methodName, modelReceiver);
            if (typeof method !== "function") return method;
            return async (...args: unknown[]) => {
              if (dbOffline) {
                const fbModel = Reflect.get(fallback, prop) as Record<
                  string | symbol,
                  (...a: unknown[]) => unknown
                >;
                const fbMethod = fbModel?.[methodName];
                return typeof fbMethod === "function" ? fbMethod(...args) : null;
              }
              try {
                return await method.apply(modelTarget, args);
              } catch (err) {
                if (!isConnectionError(err)) throw err;
                dbOffline = true;
                logMockNotice();
                const fbModel = Reflect.get(fallback, prop) as Record<
                  string | symbol,
                  (...a: unknown[]) => unknown
                >;
                const fbMethod = fbModel?.[methodName];
                return typeof fbMethod === "function" ? fbMethod(...args) : null;
              }
            };
          },
        });
      }

      return value;
    },
  });
}

export const prisma: PrismaClient = createResilientPrisma();

export default prisma;
