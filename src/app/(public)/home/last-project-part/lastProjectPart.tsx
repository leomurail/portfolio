//npm
import Image from "next/image";

//db
import prisma from "@/lib/prisma";

//components
import Btn from "@/ui/components/btns/btn";
import Icon from "@/ui/components/illu/icon";
import { sanitizeThumbnailPath } from "@/lib/security/validation";
import { resolveProjectAgency } from "@/lib/projects/agency";

//styles
import "./lastProjectPart.css";

export default async function LastProjectPart() {
  const latestProject = await prisma.projects.findFirst({
    orderBy: {
      id: "desc",
    },
    select: {
      name: true,
      slug: true,
      desc: true,
      other_url: true,
      category: {
        select: {
          name: true,
        },
      },
      thumbnail: {
        select: {
          path: true,
          alt: true,
          width: true,
          height: true,
        },
      },
    },
  });

  if (!latestProject) {
    return null;
  }

  const safeThumbPath = sanitizeThumbnailPath(latestProject.thumbnail?.path, "");
  const agency = resolveProjectAgency(latestProject.other_url);
  const paragraphs = (latestProject.desc ?? "")
    .split(/\n\n+/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <section id="last-project-part" className="no-max-width">
      <div className="container">
        <div className="last-project-box">
          <div className="image-container">
            {agency && (
              <div className="last-project-agency" title={`Agence ${agency.name}`}>
                <Image
                  src={agency.logoPath}
                  alt={`Logo Agence ${agency.name}`}
                  width={22}
                  height={22}
                />
                <span>{agency.name}</span>
              </div>
            )}
            {safeThumbPath ? (
              <Image
                src={safeThumbPath}
                alt={latestProject.thumbnail?.alt || latestProject.name}
                width={latestProject.thumbnail?.width || 800}
                height={latestProject.thumbnail?.height || 600}
              />
            ) : (
              <div className="image-fallback">
                <span>{latestProject.name}</span>
              </div>
            )}
          </div>
          <div className="content">
            <span className="section-eyebrow">Dernier projet réalisé</span>
            <h2>{latestProject.name}</h2>
            {latestProject.category?.name && (
              <div className="category-tag">
                <span>{latestProject.category.name}</span>
              </div>
            )}
            <div className="description">
              {paragraphs.length > 0 ? (
                paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))
              ) : (
                <p>Découvrez les détails de cette réalisation.</p>
              )}
            </div>
            {latestProject.slug && (
              <Btn
                path={`/projects/${latestProject.slug}`}
                color="blue"
                className="action-btn"
              >
                Voir le projet <Icon picked="eye" size={20} />
              </Btn>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
