"use client";

import { useState } from "react";
import Image from "next/image";

import { skills } from "./constant";
import "./skillsPart.css";

const SKILL_KEYS = [
  "code-editing",
  "web-design",
  "print-design",
  "video-editing",
] as const;

export default function SkillsPart() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="skills">
      <div className="container">
        <h2 className="skills-heading">Mes hard skills</h2>
        <div className="skills-accordion">
          {SKILL_KEYS.map((key, index) => {
            const skill = skills[key];
            const isActive = index === activeIndex;
            const num = String(index + 1).padStart(2, "0");

            return (
              <div
                key={key}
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
                  <Image
                    src={`/img/icons/white/${key}.svg`}
                    alt=""
                    width={36}
                    height={36}
                    className="skill-row-icon"
                  />
                  <h3 className="skill-row-title">{skill.title}</h3>
                  <div className="skill-row-apps">
                    {skill.apps.map((app) => (
                      <Image
                        key={app.name}
                        src={app.path}
                        alt={app.name}
                        title={app.name}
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
