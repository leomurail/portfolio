//components
import Btn from "../btns/btn";
import { sanitizeThumbnailPath, sanitizeUrl } from "@/lib/security/validation";

//css
import "./projectCard.css";

export interface props {
  portrait?: boolean;
  size?: "m" | "l";
  title?: string;
  categoryName?: string;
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

export default function ProjectCard({
  portrait = false,
  size,
  title,
  categoryName,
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

  const validTags = (tags ?? []).filter((tag) => Boolean(tag?.name?.trim()));

  const tagsEl = validTags.map((param, index) => (
    <li key={param.slug || index} className="project-card-tag-item">
      <div className="project-card-tag">{param.name}</div>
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

      <div className="project-card-content">
        <div className="project-card-info">
          <h4 className="project-card-title">{displayTitle}</h4>
          {(tagsEl.length > 0 || categoryName) && (
            <ul className="project-card-tags-list">
              {tagsEl}
              {categoryName && (
                <li className="project-card-tag-item">
                  <div className="project-card-tag">{categoryName}</div>
                </li>
              )}
            </ul>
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
