import RowImgDiv from "@/ui/components/row-img-div/rowImgDiv";

interface ContentChapterItem {
  title: string;
  desc: string;
  img: string;
  kicker?: string;
  quote?: string;
}

interface props {
  data: ContentChapterItem[];
  className?: string;
}

export default function ContentImgDiv({ data, className = "" }: props) {
  if (!data || data.length === 0) {
    return null;
  }

  return (
    <section
      className={`content-img-div no-max-width ${className}`.trim()}
    >
      <div className="container">
        <div className="content-img-chapters">
          {data.map((param, index) => (
            <RowImgDiv
              key={index}
              reverse={index % 2 === 1}
              title={param.title}
              path={param.img}
              desc={param.desc}
              kicker={param.kicker}
              quote={param.quote}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
