"use client";

import { useState } from "react";
import Image from "next/image";
import { sanitizeThumbnailPath } from "@/lib/security/validation";
import { DynamicIcon } from "@/ui/components/icons/dynamic-icon";

import "./skillsPart.css";

export interface SkillToolItem {
  id: number;
  name: string;
  iconPath: string;
}

export interface SkillCategoryItem {
  id: number;
  slug: string;
  title: string;
  desc: string;
  icon: string;
  tools: SkillToolItem[];
}

interface SkillsPartProps {
  skills: SkillCategoryItem[];
}

export default function SkillsPart({ skills }: SkillsPartProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (skills.length === 0) {
    return null;
  }

  return (
    <section id="skills">
      <div className="container">
        <h2 className="skills-heading">Mes hard skills</h2>
        <div className="skills-accordion">
          {skills.map((skill, index) => {
            const isActive = index === activeIndex;
            const num = String(index + 1).padStart(2, "0");

            return (
              <div
                key={skill.id}
                className={`skill-row${isActive ? " is-active" : ""}`}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
              >
                <button
                  type="button"
                  className="skill-row-head"
                  aria-expanded={isActive}
                  onFocus={() => setActiveIndex(index)}
                >
                  <span className="skill-row-num">{num}</span>
                  <DynamicIcon
                    value={skill.icon}
                    size={36}
                    className="skill-row-icon"
                  />
                  <h3 className="skill-row-title">{skill.title}</h3>
                  <div className="skill-row-apps">
                    {skill.tools.map((tool) => (
                      <Image
                        key={tool.id}
                        src={sanitizeThumbnailPath(tool.iconPath)}
                        alt={tool.name}
                        title={tool.name}
                        width={32}
                        height={32}
                      />
                    ))}
                  </div>
                  <span className="skill-row-toggle" aria-hidden="true">
                    {isActive ? "−" : "+"}
                  </span>
                </button>
                <div className="skill-row-body-wrap">
                  <div className="skill-row-body">
                    <p className="skill-row-desc">{skill.desc}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
