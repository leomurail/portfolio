import { z } from "zod";
import { isValidIconValue } from "@/lib/icons/icon-registry";

const DANGEROUS_CSS_URL_CHARS = /['"();\\\r\n\t<>]/;

/**
 * Allows only relative internal paths (starting with "/" but not "//")
 * or explicit http:// / https:// URLs. Rejects javascript:, data:, vbscript:, etc.
 */
export function isSafeExternalOrRelativeUrl(
  value: string,
  maxLen = 255,
): boolean {
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > maxLen) return false;
  if (/[\x00-\x1f\x7f]/.test(trimmed)) return false;

  if (trimmed.startsWith("/")) {
    return !trimmed.startsWith("//") && !trimmed.includes("..");
  }

  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

/**
 * Validates thumbnail image paths so they cannot inject CSS or dangerous protocols.
 */
export function isSafeThumbnailPath(value: string, maxLen = 255): boolean {
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > maxLen) return false;
  if (DANGEROUS_CSS_URL_CHARS.test(trimmed)) return false;
  if (/[\x00-\x1f\x7f]/.test(trimmed)) return false;

  if (trimmed.startsWith("/")) {
    return !trimmed.startsWith("//") && !trimmed.includes("..");
  }

  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}

/**
 * Safe runtime URL sanitizer for public rendering components (defense in depth).
 */
export function sanitizeUrl(
  value: string | null | undefined,
  fallback = "#",
): string {
  if (!value) return fallback;
  return isSafeExternalOrRelativeUrl(value) ? value.trim() : fallback;
}

/**
 * Safe runtime CSS url() sanitizer for background image CSS variables.
 */
export function sanitizeThumbnailPath(
  value: string | null | undefined,
  fallback = "/img/thumbnails/country-visualizer.webp",
): string {
  if (!value) return fallback;
  return isSafeThumbnailPath(value) ? value.trim() : fallback;
}

// ==========================================
// ZOD VALIDATION SCHEMAS
// ==========================================

export const PositiveIntIdSchema = z.coerce
  .number()
  .int("Identifiant invalide")
  .positive("Identifiant invalide")
  .max(2147483647, "Identifiant invalide");

export const AdminUsernameSchema = z
  .string()
  .trim()
  .min(3, "L'identifiant doit contenir au moins 3 caractères.")
  .max(64, "L'identifiant ne peut pas dépasser 64 caractères.")
  .regex(
    /^[a-zA-Z0-9._@-]+$/,
    "L'identifiant ne peut contenir que des lettres, chiffres et . _ @ -",
  );

export const AdminPasswordSetupSchema = z
  .string()
  .min(12, "Le mot de passe doit contenir au moins 12 caractères.")
  .max(128, "Le mot de passe ne peut pas dépasser 128 caractères.")
  .refine(
    (pw) =>
      /[a-z]/.test(pw) &&
      /[A-Z]/.test(pw) &&
      /[0-9]/.test(pw) &&
      /[^a-zA-Z0-9]/.test(pw),
    "Le mot de passe doit contenir une majuscule, une minuscule, un chiffre et un caractère spécial.",
  );

export const AdminLoginSchema = z.object({
  username: z.string().trim().min(1, "Identifiant requis.").max(64),
  password: z.string().min(1, "Mot de passe requis.").max(128),
});

export const AdminSetupSchema = z
  .object({
    username: AdminUsernameSchema,
    password: AdminPasswordSetupSchema,
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Les mots de passe ne correspondent pas.",
    path: ["confirmPassword"],
  });

export const SlugSchema = z
  .string()
  .trim()
  .min(1, "Le slug est requis.")
  .max(64, "Le slug ne peut pas dépasser 64 caractères.")
  .regex(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    "Le slug ne doit contenir que des minuscules, chiffres et tirets.",
  );

export const HexColorSchema = z
  .string()
  .trim()
  .regex(
    /^#[0-9a-fA-F]{6}$/,
    "La couleur doit être au format hexadécimal (#RRGGBB).",
  );

export const IconValueSchema = z
  .string()
  .trim()
  .min(1, "L'icône est requise.")
  .max(128)
  .refine(
    isValidIconValue,
    "Icône invalide : sélectionnez une icône du portfolio ou de la bibliothèque Lucide.",
  );

export const OptionalIconValueSchema = z
  .union([z.string(), z.null(), z.undefined()])
  .transform((val) => {
    const trimmed = typeof val === "string" ? val.trim() : "";
    return trimmed.length > 0 ? trimmed : null;
  })
  .refine(
    (val) => val === null || isValidIconValue(val),
    "Icône invalide : sélectionnez une icône du portfolio ou de la bibliothèque Lucide.",
  );

export const OrderSchema = z.coerce
  .number()
  .int("L'ordre doit être un entier.")
  .min(0, "L'ordre doit être positif ou nul.")
  .max(9999)
  .default(0);

export const CategorySchema = z.object({
  name: z.string().trim().min(1, "Le nom est requis.").max(64),
  slug: SlugSchema,
  color: HexColorSchema,
  icon: OptionalIconValueSchema,
});

export const TagSchema = z.object({
  name: z.string().trim().min(1, "Le nom est requis.").max(64),
  slug: SlugSchema,
});

export const ThumbnailSchema = z.object({
  path: z
    .string()
    .trim()
    .min(1, "Le chemin est requis.")
    .max(128)
    .refine(
      (v) => isSafeThumbnailPath(v, 128),
      "Chemin invalide : utilisez un chemin local (/img/...) ou une URL https:// sûre.",
    ),
  alt: z.string().trim().min(1, "Le texte alternatif est requis.").max(128),
  width: z.coerce.number().int().min(1).max(10000),
  height: z.coerce.number().int().min(1).max(10000),
});

export const ProjectSchema = z.object({
  name: z.string().trim().min(1, "Le nom est requis.").max(64),
  slug: SlugSchema,
  url: z
    .string()
    .trim()
    .max(128)
    .refine(
      (v) => v === "" || isSafeExternalOrRelativeUrl(v, 128),
      "URL invalide : seuls les liens https://, http:// ou chemins relatifs (/) sont autorisés.",
    )
    .default(""),
  desc: z.string().max(2000).default(""),
  content: z.string().max(100000).default(""),
  category_id: PositiveIntIdSchema,
  thumbnail_id: PositiveIntIdSchema,
});

export const TagIdsSchema = z.array(PositiveIntIdSchema).max(50);

const SafeImage255Schema = z
  .string()
  .trim()
  .min(1, "Le chemin d'image est requis.")
  .max(255)
  .refine(
    (v) => isSafeThumbnailPath(v, 255),
    "Chemin invalide : utilisez un chemin local (/img/...) ou une URL https:// sûre.",
  );

const SafeUrl255Schema = z
  .string()
  .trim()
  .min(1, "L'URL est requise.")
  .max(255)
  .refine(
    (v) => isSafeExternalOrRelativeUrl(v, 255),
    "URL invalide : seuls les liens https://, http:// ou chemins relatifs (/) sont autorisés.",
  );

export const JourneyStepSchema = z.object({
  period: z.string().trim().min(1, "La période est requise.").max(100),
  date: z.string().trim().min(1, "La date est requise.").max(64),
  title: z.string().trim().min(1, "Le titre est requis.").max(160),
  desc: z.string().trim().min(1, "La description est requise.").max(10000),
  order: OrderSchema,
});

export const SkillCategorySchema = z.object({
  slug: SlugSchema,
  title: z.string().trim().min(1, "Le titre est requis.").max(128),
  desc: z.string().trim().min(1, "La description est requise.").max(10000),
  icon: IconValueSchema,
  order: OrderSchema,
});

export const SkillToolSchema = z.object({
  name: z.string().trim().min(1, "Le nom est requis.").max(64),
  iconPath: SafeImage255Schema,
  order: OrderSchema,
  skillCategoryId: PositiveIntIdSchema,
});

export const WorkProcessStepSchema = z.object({
  num: z.string().trim().min(1, "Le numéro est requis.").max(8),
  title: z.string().trim().min(1, "Le titre est requis.").max(128),
  description: z.string().trim().min(1, "La description est requise.").max(10000),
  aiTag: z.string().trim().min(1, "Le tag IA est requis.").max(128),
  aiText: z.string().trim().min(1, "Le texte IA est requis.").max(10000),
  order: OrderSchema,
});

export const FaqItemSchema = z.object({
  kicker: z.string().trim().min(1, "Le kicker est requis.").max(64),
  title: z.string().trim().min(1, "La question est requise.").max(160),
  answer: z.string().trim().min(1, "La réponse est requise.").max(10000),
  order: OrderSchema,
});

export const BrandProductSchema = z.object({
  name: z.string().trim().min(1, "Le nom est requis.").max(128),
  collection: z.string().trim().min(1, "La collection est requise.").max(128),
  productImg: SafeImage255Schema,
  posterImg: SafeImage255Schema,
  videoUrl: SafeUrl255Schema,
  desc: z.string().trim().min(1, "La description est requise.").max(10000),
  isFeatured: z.boolean().default(false),
  order: OrderSchema,
});

export const ContactSettingsSchema = z.object({
  intro: z.string().trim().min(1, "Le texte d'intro est requis.").max(10000),
  email: z.string().trim().email("Email invalide.").max(160),
  city: z.string().trim().max(100).default(""),
  region: z.string().trim().max(160).default(""),
  responseDelay: z.string().trim().min(1, "Le délai est requis.").max(128),
});

export const SocialLinkSchema = z.object({
  label: z.string().trim().min(1, "Le libellé est requis.").max(64),
  url: SafeUrl255Schema,
  icon: IconValueSchema,
  placement: z.enum(["personal", "brand"]),
  order: OrderSchema,
});

export const ContactReasonSchema = z.object({
  value: SlugSchema,
  label: z.string().trim().min(1, "Le libellé est requis.").max(128),
  order: OrderSchema,
});

export const LegalPageSchema = z.object({
  slug: z.enum(["mentions-legales", "politique-de-confidentialite"]),
  title: z.string().trim().min(1, "Le titre est requis.").max(128),
  content: z.string().trim().min(1, "Le contenu est requis.").max(100000),
});
