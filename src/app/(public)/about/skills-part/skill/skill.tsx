"use client";

//npm
import { useRef } from "react";

//components
import { DynamicIcon } from "@/ui/components/icons/dynamic-icon";
import RoundBtn from "@/ui/components/btns/roundBtn";
import SkillContent from "./skillContent";
import type { SkillCategoryItem } from "../skillsPart";

//functions
import { showSkill } from "./functions";

//styles
import "./skill.css";

interface props {
  skill: SkillCategoryItem;
}

export default function Skill({ skill }: props) {
  const target = useRef<HTMLDivElement>(null);

  return (
    <div className="skill" onClick={() => showSkill(target)} ref={target}>
      <div className="content">
        <div className="container">
          <div className="top">
            <span className="skill-icon">
              <DynamicIcon value={skill.icon} size={100} />
            </span>
            <RoundBtn size="m" icon="arrow" />
          </div>
          <SkillContent
            picked={{
              title: skill.title,
              desc: skill.desc,
              apps: skill.tools.map((t) => ({ name: t.name, path: t.iconPath })),
            }}
          />
        </div>
        <p className="desc-title">{skill.title}</p>
      </div>
    </div>
  );
}
