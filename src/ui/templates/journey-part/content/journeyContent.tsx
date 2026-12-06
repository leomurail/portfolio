"use client";

//npm
import { MotionValue } from "motion";
import { motion, useMotionValueEvent, useTransform } from "motion/react";
import { useState, useEffect, RefObject } from "react";

//components
import Btn from "@/ui/components/btns/btn";
import Icon from "@/ui/components/illu/icon";
import TimelineDate from "@/ui/components/timeline-date/timelineDate";
import Clock from "../clock/clock";

//styles
import "./journeyContent.css";

interface props {
  scrollY: MotionValue<number>;
  target: RefObject<HTMLElement | null>;
}

const JOURNEY_STEPS = [
  {
    period: "2020-2023 — Lycée",
    date: "2020-2023",
    title: "Lycée Notre-Dame Challans",
    desc: "J’ai passé 3 ans en bac général scientifique (Maths, Physique-Chimie, SVT). J’étais très intéressé par ces domaines, et mes notes le reflétaient, car j’avais environ 15 de moyenne générale. Mais à ce moment-là, ma volonté de devenir ingénieur se transformait petit à petit, car je découvrais le monde du digital.",
  },
  {
    period: "2023 — My Digital School",
    date: "2023",
    title: "Rentrée à My Digital School - Bachelor cycle web et multimédia",
    desc: "Alors que tout le monde se dirigeait vers PARCOURSUP, j’ai décidé d’emprunter un chemin différent. J’ai donc visité des écoles dans le domaine qui me plaisait, et c’est ainsi que j’ai découvert My Digital School. Je suis maintenant en Bachelor 2 dans cette école.",
  },
  {
    period: "Janvier 2024 — CLIVER",
    date: "Janvier 2024",
    title:
      "Création de ma micro-entreprise - Pour ma marque de vêtements CLIVER",
    desc: "Mon premier projet professionnel concret est ma marque de vêtements nommée CLIVER, une marque de streetwear dont le slogan est Self Evolution Begins, l’évolution de soi. Autrement dit, c’est une marque basée sur le développement personnel dans l’univers du streetwear.",
  },
];

export default function JourneyContent({ scrollY, target }: props) {
  const [xRange, setXRange] = useState(0);
  const [currentPeriod, setCurrentPeriod] = useState(
    JOURNEY_STEPS[0]?.period ?? "",
  );

  const x = useTransform(scrollY, [0, 1], [0, -xRange]);

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (JOURNEY_STEPS.length === 0) return;
    const clamped = Math.min(1, Math.max(0, latest));
    const idx = Math.min(
      JOURNEY_STEPS.length - 1,
      Math.floor(clamped * JOURNEY_STEPS.length),
    );
    const nextPeriod = JOURNEY_STEPS[idx]?.period ?? "";
    setCurrentPeriod((prev) => (prev === nextPeriod ? prev : nextPeriod));
  });

  useEffect(() => {
    const el = target.current?.querySelector(".all-dates .scroll-container");

    const updateRange = () => {
      if (el) {
        setXRange(Math.max(0, el.scrollWidth - window.innerWidth));
      }
    };

    updateRange();
    window.addEventListener("resize", updateRange);
    return () => window.removeEventListener("resize", updateRange);
  }, [target]);

  if (JOURNEY_STEPS.length === 0) {
    return null;
  }

  return (
    <section id="journey-content" className="no-max-width">
      <div className="journey-wrapper">
        <div className="top desktop">
          <div className="left">
            <h2>Mon parcours</h2>
            {currentPeriod && (
              <p className="current-period">{currentPeriod}</p>
            )}
          </div>
          <Btn color="blue" path="/about">
            En entier
            <Icon picked="arrow" />
          </Btn>
        </div>
        <div className="all-dates">
          <motion.div className="scroll-container" style={{ x }}>
            {JOURNEY_STEPS.map((step, index) => (
              <TimelineDate
                key={index}
                date={step.date}
                title={step.title}
                desc={step.desc}
              />
            ))}
          </motion.div>
        </div>
        <div className="clock-wrapper">
          <Clock />
        </div>
      </div>
    </section>
  );
}
