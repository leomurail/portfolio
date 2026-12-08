import sanitizeHtml from "sanitize-html";
import {
  isSafeExternalOrRelativeUrl,
  isSafeThumbnailPath,
} from "@/lib/security/validation";

const ALLOWED_TAGS = [
  "h2",
  "h3",
  "h4",
  "p",
  "br",
  "strong",
  "b",
  "em",
  "i",
  "u",
  "s",
  "code",
  "pre",
  "ul",
  "ol",
  "li",
  "blockquote",
  "hr",
  "a",
  "img",
  "figure",
  "figcaption",
];

/**
 * Sanitizes rich WYSIWYG project HTML (OWASP XSS defense-in-depth).
 * Applied both before persisting in DB and before rendering on public pages.
 */
export function sanitizeProjectHtml(
  rawHtml: string | null | undefined,
): string {
  if (!rawHtml || typeof rawHtml !== "string") return "";
  const trimmed = rawHtml.trim();
  if (!trimmed) return "";

  return sanitizeHtml(trimmed, {
    allowedTags: ALLOWED_TAGS,
    allowedAttributes: {
      a: ["href", "target", "rel"],
      img: ["src", "alt", "title", "width", "height", "loading"],
    },
    allowedSchemes: ["http", "https"],
    allowProtocolRelative: false,
    transformTags: {
      a: (_tagName, attribs): sanitizeHtml.Tag => {
        const href = attribs.href?.trim() ?? "";
        if (!isSafeExternalOrRelativeUrl(href, 500)) {
          return { tagName: "span", attribs: {} };
        }
        const isExternal = /^https?:\/\//i.test(href);
        const cleanAttribs: Record<string, string> = isExternal
          ? { href, target: "_blank", rel: "noopener noreferrer" }
          : { href };
        return {
          tagName: "a",
          attribs: cleanAttribs,
        };
      },
      img: (_tagName, attribs) => {
        const src = attribs.src?.trim() ?? "";
        if (!isSafeThumbnailPath(src, 500)) {
          return { tagName: "img", attribs: { src: "" } };
        }
        const cleanAttribs: Record<string, string> = {
          src,
          alt: (attribs.alt ?? "").trim(),
          loading: "lazy",
        };
        if (attribs.title?.trim()) cleanAttribs.title = attribs.title.trim();
        if (attribs.width && /^\d{1,4}$/.test(attribs.width)) {
          cleanAttribs.width = attribs.width;
        }
        if (attribs.height && /^\d{1,4}$/.test(attribs.height)) {
          cleanAttribs.height = attribs.height;
        }
        return { tagName: "img", attribs: cleanAttribs };
      },
    },
    exclusiveFilter: (frame) => {
      if (frame.tag === "img" && !frame.attribs?.src) return true;
      return false;
    },
  }).trim();
}

/**
 * Estimates reading time in minutes from HTML or plain text.
 */
export function estimateReadingTimeMinutes(htmlOrText: string): number {
  if (!htmlOrText) return 1;
  const plain = htmlOrText
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .trim();
  if (!plain) return 1;
  const words = plain.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}
