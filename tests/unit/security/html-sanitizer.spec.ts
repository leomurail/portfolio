import { describe, expect, it } from "vitest";
import {
  estimateReadingTimeMinutes,
  sanitizeProjectHtml,
} from "@/lib/security/html-sanitizer";

describe("sanitizeProjectHtml", () => {
  it("strips dangerous tags, event handlers, and unsafe URLs", () => {
    const dirty = [
      '<h2 onclick="alert(1)">Titre</h2>',
      "<script>alert('xss')</script>",
      '<iframe src="https://evil.test"></iframe>',
      '<p><a href="javascript:alert(1)">Lien piégé</a></p>',
      '<p><img src="data:image/svg+xml,<svg onload=alert(1)>" alt="bad" /></p>',
      '<p><img src="/img/projects/gallery/astro-mail-docs.webp" onerror="alert(1)" alt="Doc" /></p>',
    ].join("");

    const clean = sanitizeProjectHtml(dirty);

    expect(clean).not.toContain("<script");
    expect(clean).not.toContain("<iframe");
    expect(clean).not.toContain("onclick");
    expect(clean).not.toContain("onerror");
    expect(clean).not.toContain("javascript:");
    expect(clean).not.toContain("data:image");
    expect(clean).toContain("<h2>Titre</h2>");
    expect(clean).toContain(
      '<img src="/img/projects/gallery/astro-mail-docs.webp" alt="Doc" loading="lazy"',
    );
  });

  it("preserves editorial blog tags and forces safe external link attributes", () => {
    const input =
      '<h3>Architecture</h3><p>Texte <strong>important</strong> et <em>italique</em>.</p><ul><li>Item 1</li></ul><blockquote>Note</blockquote><pre><code>npm test</code></pre><figure><img src="/img/projects/astro-mail.webp" alt="Aperçu" /><figcaption>Légende</figcaption></figure><p><a href="https://paddix.com">PADDIX</a></p>';

    const clean = sanitizeProjectHtml(input);

    expect(clean).toContain("<h3>Architecture</h3>");
    expect(clean).toContain("<strong>important</strong>");
    expect(clean).toContain("<ul><li>Item 1</li></ul>");
    expect(clean).toContain("<blockquote>Note</blockquote>");
    expect(clean).toContain("<pre><code>npm test</code></pre>");
    expect(clean).toContain("<figure>");
    expect(clean).toContain("<figcaption>Légende</figcaption>");
    expect(clean).toContain('target="_blank"');
    expect(clean).toContain('rel="noopener noreferrer"');
  });

  it("returns empty string for blank or nullish input", () => {
    expect(sanitizeProjectHtml("")).toBe("");
    expect(sanitizeProjectHtml("   ")).toBe("");
    expect(sanitizeProjectHtml(null)).toBe("");
    expect(sanitizeProjectHtml(undefined)).toBe("");
  });
});

describe("estimateReadingTimeMinutes", () => {
  it("returns at least 1 minute and scales with word count", () => {
    expect(estimateReadingTimeMinutes("")).toBe(1);
    const words450 = `<p>${Array(450).fill("mot").join(" ")}</p>`;
    expect(estimateReadingTimeMinutes(words450)).toBe(3);
  });
});
