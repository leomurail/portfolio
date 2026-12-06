import { z } from "zod";

const DANGEROUS_CSS_URL_CHARS = /['"();\\\r\n\t<>]/;

/**
 * Allows only relative internal paths (starting with "/" but not "//")
 * or explicit http:// / https:// URLs. Rejects javascript:, data:, vbscript:, etc.
 */
export function isSafeExternalOrRelativeUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > 128) return false;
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
export function isSafeThumbnailPath(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > 128) return false;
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

export const CategorySchema = z.object({
  name: z.string().trim().min(1, "Le nom est requis.").max(64),
  slug: SlugSchema,
  color: HexColorSchema,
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
      isSafeThumbnailPath,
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
    .min(1, "L'URL est requise.")
    .max(128)
    .refine(
      isSafeExternalOrRelativeUrl,
      "URL invalide : seuls les liens https://, http:// ou chemins relatifs (/) sont autorisés.",
    ),
  desc: z.string().max(10000).default(""),
  category_id: PositiveIntIdSchema,
  thumbnail_id: PositiveIntIdSchema,
});

export const TagIdsSchema = z.array(PositiveIntIdSchema).max(50);
