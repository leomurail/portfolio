import "./legalPageView.css";

interface LegalPageViewProps {
  title: string;
  content: string;
  updatedAt?: Date | null;
}

export default function LegalPageView({
  title,
  content,
  updatedAt,
}: LegalPageViewProps) {
  const blocks = content
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean);

  return (
    <section className="legal-page">
      <div className="container">
        <header className="legal-header">
          <h1 className="legal-title">{title}</h1>
          {updatedAt && (
            <p className="legal-updated">
              Dernière mise à jour :{" "}
              {new Date(updatedAt).toLocaleDateString("fr-FR", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          )}
        </header>

        <div className="legal-body">
          {blocks.map((block, idx) => {
            const lines = block.split("\n");
            const firstLine = lines[0]?.trim() ?? "";

            if (firstLine.startsWith("### ")) {
              const heading = firstLine.slice(4).trim();
              const rest = lines.slice(1).join(" ").trim();
              return (
                <div key={idx} className="space-y-2">
                  <h3>{heading}</h3>
                  {rest && <p>{rest}</p>}
                </div>
              );
            }

            if (firstLine.startsWith("## ")) {
              const heading = firstLine.slice(3).trim();
              const rest = lines.slice(1).join(" ").trim();
              return (
                <div key={idx} className="space-y-2">
                  <h2>{heading}</h2>
                  {rest && <p>{rest}</p>}
                </div>
              );
            }

            return <p key={idx}>{block}</p>;
          })}
        </div>
      </div>
    </section>
  );
}
