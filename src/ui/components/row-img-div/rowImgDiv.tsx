//npm
import Image from "next/image";

//styles
import "./rowImgDiv.css";

interface props {
  title: string;
  desc: string;
  path: string;
  reverse?: boolean;
}

export default function RowImgDiv({
  title,
  desc,
  path,
  reverse = false,
}: props) {
  const paragraphs = (desc ?? "")
    .split(/\n\n+/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <div className={`row-img-div${reverse ? " reverse" : ""}`}>
      <div className="left">
        {title && <h3>{title}</h3>}
        {paragraphs.length > 0 && (
          <div>
            {paragraphs.map((param, index) => (
              <p key={index} className="text-row">
                {param}
              </p>
            ))}
          </div>
        )}
      </div>
      {path && (
        <Image
          src={path}
          alt={title || "Image du portfolio de Léo Murail"}
          width={720}
          height={720}
        />
      )}
    </div>
  );
}
