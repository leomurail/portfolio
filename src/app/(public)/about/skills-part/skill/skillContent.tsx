//npm
import Image from "next/image";

//styles
import "./skillContent.css";

interface props {
  picked: {
    title: string;
    desc: string;
    apps: {
      name: string;
      path: string;
    }[];
  };
}

export default function SkillContent({ picked }: props) {
  const appsEl = picked.apps.map((param, index) => (
    <li className="app skill" key={index}>
      <Image
        src={param.path}
        alt={`Icône ${param.name}`}
        width={50}
        height={50}
      />
      <p>{param.name}</p>
    </li>
  ));

  return (
    <div className="skill-content">
      <div className="skill-content-inner">
        <h3>Outils &amp; technologies</h3>
        {/*to capitalize*/}
        <div className="skill-apps">
          <ul>{appsEl}</ul>
        </div>
        <p className="desc">{picked.desc}</p>
      </div>
    </div>
  );
}
