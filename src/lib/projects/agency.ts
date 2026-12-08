export interface ProjectAgency {
  name: string;
  url: string;
  logoPath: string;
}

const KNOWN_AGENCIES: Array<{ host: string; agency: ProjectAgency }> = [
  {
    host: "idix.fr",
    agency: {
      name: "IDIX",
      url: "https://idix.fr",
      logoPath: "/img/logos/idix.webp",
    },
  },
];

/**
 * Resolves an agency badge from a project's `other_url` JSON array.
 */
export function resolveProjectAgency(otherUrl: unknown): ProjectAgency | null {
  if (!Array.isArray(otherUrl)) return null;

  for (const item of otherUrl) {
    if (!item || typeof item !== "object") continue;
    const rawUrl = (item as Record<string, unknown>).url;
    if (typeof rawUrl !== "string") continue;

    try {
      const parsed = new URL(rawUrl.trim());
      const hostname = parsed.hostname.replace(/^www\./, "").toLowerCase();
      const match = KNOWN_AGENCIES.find(
        (entry) => hostname === entry.host || hostname.endsWith(`.${entry.host}`),
      );
      if (match) return match.agency;
    } catch {
      continue;
    }
  }

  return null;
}
