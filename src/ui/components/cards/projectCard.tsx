//components
import Image from "next/image";
import Btn from "../btns/btn";
import { sanitizeThumbnailPath, sanitizeUrl } from "@/lib/security/validation";
import type { ProjectAgency } from "@/lib/projects/agency";

//css
import "./projectCard.css";

export interface props {
  portrait?: boolean;
  size?: "m" | "l";
  title?: string;
  categoryName?: string;
  agency?: ProjectAgency | null;
  tags?: {
    name: string;
    slug: string;
  }[];
  thumbnail?: {
    alt?: string | null;
    path?: string | null;
    width?: number | null;
    height?: number | null;
  } | null;
  href?: string;
}

const EYE_ICON_SRC = "/img/icons/white/eye.svg";
const MAX_VISIBLE_TAGS = 3;

export default function ProjectCard({
  portrait = false,
  size,
  title,
  categoryName,
  agency,
  tags = [],
  thumbnail,
  href,
}: props) {
  const safeThumbPath = sanitizeThumbnailPath(thumbnail?.path, "");
  const safeHref = sanitizeUrl(href, "");
  const displayTitle = title?.trim() || "Projet sans titre";
  const cssVar = safeThumbPath
    ? ({
        "--background-card-image": `url("${safeThumbPath}")`,
      } as React.CSSProperties)
    : undefined;

  const validTags = (tags ?? [])
    .filter((tag) => Boolean(tag?.name?.trim()))
    .map((tag, index) => ({
      key: tag.slug || String(index),
      label: tag.name.trim(),
    }));

  if (categoryName?.trim() && validTags.length < MAX_VISIBLE_TAGS) {
    validTags.push({
      key: `cat-${categoryName.trim()}`,
      label: categoryName.trim(),
    });
  }

  const visibleTags = validTags.slice(0, MAX_VISIBLE_TAGS);

  const tagsEl = visibleTags.map((item) => (
    <li key={item.key} className="project-card-tag-item">
      <div className="project-card-tag">{item.label}</div>
    </li>
  ));

  const cardClassName = [
    "project-card",
    size ? `${size}-size` : "",
    portrait ? "portrait" : "",
    !safeThumbPath ? "no-thumbnail" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <article className={cardClassName} style={cssVar}>
      {/* Blurred background with gradient */}
      <div className="project-card-bg">
        {safeThumbPath && <div className="project-card-bg-blur"></div>}
        <div className="project-card-bg-gradient"></div>
      </div>

      {agency && (
        <div className="project-card-agency" title={`Agence ${agency.name}`}>
          <Image
            src={agency.logoPath}
            alt={`Logo Agence ${agency.name}`}
            width={22}
            height={22}
            className="project-card-agency-logo"
          />
          <span>{agency.name}</span>
        </div>
      )}

      <div className="project-card-content">
        <div className="project-card-info">
          <h4 className="project-card-title">{displayTitle}</h4>
          {tagsEl.length > 0 && (
            <ul className="project-card-tags-list">{tagsEl}</ul>
          )}
        </div>
        {safeHref && (
          <div className="project-card-action">
            <Btn color="glass" path={safeHref} className="project-card-btn">
              <span className="project-card-btn-content">
                <span>Voir</span>
                <img src={EYE_ICON_SRC} alt="" className="project-card-btn-icon" />
              </span>
            </Btn>
          </div>
        )}
      </div>
    </article>
  );
}
