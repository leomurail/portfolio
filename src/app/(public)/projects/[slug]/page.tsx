//npm
import prisma from "@/lib/prisma";
import Image from "next/image";
import { notFound } from "next/navigation";

//components
import Tag from "@/ui/components/tags/tag";
import Btn from "@/ui/components/btns/btn";
import { sanitizeThumbnailPath, sanitizeUrl } from "@/lib/security/validation";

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

  const paragraphs = (data.desc ?? "")
    .split(/\n\n+/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  const mainUrl = sanitizeUrl(data.url, "");
  const otherUrl = parseOtherUrls(data.other_url);
  const safeThumbPath = sanitizeThumbnailPath(data.thumbnail?.path, "");
  const thumbWidth =
    data.thumbnail?.width && data.thumbnail.width > 0
      ? data.thumbnail.width
      : 800;
  const thumbHeight =
    data.thumbnail?.height && data.thumbnail.height > 0
      ? data.thumbnail.height
      : 600;

  return (
    <section id="single-post" className="container">
      <div className="left">
        {data.category?.name && (
          <span className="single-post-category">{data.category.name}</span>
        )}
        <h1>{data.name}</h1>
        {tags.length > 0 && (
          <div className="tags">
            {tags.map((tagName, index) => (
              <Tag style="normal" key={index}>
                {tagName}
              </Tag>
            ))}
          </div>
        )}
        <div className="desc">
          {paragraphs.length > 0 ? (
            paragraphs.map((param, index) => <p key={index}>{param}</p>)
          ) : (
            <p className="desc-empty">
              Aucune description renseignée pour ce projet.
            </p>
          )}
        </div>
        <div className="container-btns">
          {mainUrl && <Btn path={mainUrl}>Voir le projet</Btn>}
          {otherUrl.map((param, index) => (
            <Btn key={index} color="blue" path={param.url}>
              {param.label}
            </Btn>
          ))}
          <Btn color="dark-grey" path="/projects">
            Retour aux projets
          </Btn>
        </div>
      </div>
      {safeThumbPath ? (
        <Image
          width={thumbWidth}
          height={thumbHeight}
          alt={data.thumbnail?.alt || data.name}
          src={safeThumbPath}
        />
      ) : (
        <div className="single-post-no-image">
          <span>{data.name}</span>
        </div>
      )}
    </section>
  );
}
