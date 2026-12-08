//npm
import prisma from "@/lib/prisma";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

//components
import Tag from "@/ui/components/tags/tag";
import Btn from "@/ui/components/btns/btn";
import RoundBtn from "@/ui/components/btns/roundBtn";
import { sanitizeThumbnailPath, sanitizeUrl } from "@/lib/security/validation";
import { resolveProjectAgency } from "@/lib/projects/agency";
import {
  estimateReadingTimeMinutes,
  sanitizeProjectHtml,
} from "@/lib/security/html-sanitizer";

//styles
import "./singlePost.css";

interface OtherUrlItem {
  label: string;
  url: string;
}

function parseOtherUrls(value: unknown): OtherUrlItem[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter(
      (item): item is { label: string; url: string } =>
        Boolean(item) &&
        typeof item === "object" &&
        typeof (item as Record<string, unknown>).label === "string" &&
        typeof (item as Record<string, unknown>).url === "string",
    )
    .map((item) => ({
      label: item.label.trim(),
      url: sanitizeUrl(item.url, ""),
    }))
    .filter((item) => item.label.length > 0 && item.url.length > 0);
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (!slug?.trim()) notFound();

  const data = await prisma.projects.findFirst({
    where: {
      slug,
    },
    select: {
      name: true,
      url: true,
      desc: true,
      content: true,
      other_url: true,
      thumbnail: {
        select: {
          path: true,
          width: true,
          height: true,
          alt: true,
        },
      },
      category: {
        select: {
          name: true,
        },
      },
      tags_join: {
        include: {
          tags: {
            select: {
              name: true,
            },
          },
        },
      },
    },
  });

  if (!data) notFound();

  const tags = (data.tags_join ?? [])
    .map((item) => item?.tags?.name?.trim())
    .filter((name): name is string => Boolean(name));

  const shortParagraphs = (data.desc ?? "")
    .split(/\n\n+/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  const safeContent = sanitizeProjectHtml(data.content);
  const readingMinutes = estimateReadingTimeMinutes(
    safeContent || data.desc || "",
  );

  const mainUrl = sanitizeUrl(data.url, "");
  const otherUrl = parseOtherUrls(data.other_url);
  const agency = resolveProjectAgency(data.other_url);
  const safeThumbPath = sanitizeThumbnailPath(data.thumbnail?.path, "");
  const thumbWidth =
    data.thumbnail?.width && data.thumbnail.width > 0
      ? data.thumbnail.width
      : 1200;
  const thumbHeight =
    data.thumbnail?.height && data.thumbnail.height > 0
      ? data.thumbnail.height
      : 750;

  return (
    <article id="single-post" className="container">
      <nav className="single-post-breadcrumb" aria-label="Navigation projet">
        <RoundBtn
          path="/projects"
          icon="arrow"
          size="s"
          className="single-post-back-btn"
        />
        <Link href="/projects" className="single-post-back-label">
          Revenir à tous les projets
        </Link>
      </nav>

      <header className="single-post-header">
        <div className="single-post-meta">
          {data.category?.name && (
            <span className="single-post-category">{data.category.name}</span>
          )}
          {agency && (
            <a
              href={agency.url}
              target="_blank"
              rel="noopener noreferrer"
              className="single-post-agency-badge"
            >
              <span className="single-post-agency-logo-wrap">
                <Image
                  src={agency.logoPath}
                  alt={`Logo Agence ${agency.name}`}
                  width={20}
                  height={20}
                />
              </span>
              <span>Réalisé chez Agence {agency.name}</span>
            </a>
          )}
          <span className="single-post-reading-time">
            {readingMinutes} min de lecture
          </span>
        </div>

        <h1>{data.name}</h1>

        {shortParagraphs.length > 0 && (
          <div className="single-post-lead">
            {shortParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        )}

        {tags.length > 0 && (
          <div className="tags">
            {tags.map((tagName, index) => (
              <Tag style="normal" key={index}>
                {tagName}
              </Tag>
            ))}
          </div>
        )}

        {(mainUrl || otherUrl.length > 0) && (
          <div className="container-btns">
            {mainUrl && <Btn path={mainUrl}>Voir le projet</Btn>}
            {otherUrl.map((param, index) => (
              <Btn key={index} color="blue" path={param.url}>
                {param.label}
              </Btn>
            ))}
          </div>
        )}
      </header>

      <figure className="single-post-cover">
        {safeThumbPath ? (
          <Image
            width={thumbWidth}
            height={thumbHeight}
            alt={data.thumbnail?.alt || data.name}
            src={safeThumbPath}
            priority
          />
        ) : (
          <div className="single-post-no-image">
            <span>{data.name}</span>
          </div>
        )}
        {data.thumbnail?.alt && (
          <figcaption>{data.thumbnail.alt}</figcaption>
        )}
      </figure>

      <section className="single-post-body">
        {safeContent ? (
          <div
            className="single-post-prose"
            dangerouslySetInnerHTML={{ __html: safeContent }}
          />
        ) : shortParagraphs.length === 0 ? (
          <p className="desc-empty">
            Aucune description renseignée pour ce projet.
          </p>
        ) : null}
      </section>

      <footer className="single-post-footer">
        <div className="single-post-cta">
          <div className="single-post-cta-copy">
            <span className="single-post-cta-eyebrow">
              Échanger autour du projet
            </span>
            <h2 className="single-post-cta-title">
              Une question technique ou un projet similaire ?
            </h2>
            <p className="single-post-cta-desc">
              Architecture, choix techniques, déploiement ou opportunité
              d&apos;alternance DevOps — discutons-en directement.
            </p>
          </div>
          <div className="single-post-cta-actions">
            <Btn color="blue" path="/contact">
              Me contacter
            </Btn>
            <Btn color="dark-grey" path="/projects">
              Voir tous les projets
            </Btn>
          </div>
        </div>
      </footer>
    </article>
  );
}
