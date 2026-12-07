//npm
import Image from "next/image";

//styles
import "./rowImgDiv.css";

interface props {
  title: string;
  desc: string;
  path: string;
  reverse?: boolean;
  kicker?: string;
  quote?: string;
}

export default function RowImgDiv({
  title,
  desc,
  path,
  reverse = false,
  kicker,
  quote,
}: props) {
  const paragraphs = (desc ?? "")
    .split(/\n\n+/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <div className={`row-img-div${reverse ? " reverse" : ""}`}>
      <div className="left">
        <div className="row-img-head">
          {kicker && <span className="row-img-kicker">{kicker}</span>}
          {title && <h3>{title}</h3>}
        </div>
        {paragraphs.length > 0 && (
          <div className="row-img-text">
            {paragraphs.map((param, index) => (
              <p key={index} className="text-row">
                {param}
              </p>
            ))}
          </div>
        )}
        {quote && <p className="row-img-quote">{quote}</p>}
      </div>
      {path && (
        <div className="row-img-media">
          <Image
            src={path}
            alt={title || "Image du portfolio de Léo Murail"}
            width={720}
            height={540}
          />
        </div>
      )}
    </div>
  );
}
