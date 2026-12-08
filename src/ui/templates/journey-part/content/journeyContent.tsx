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

export interface JourneyStepItem {
  id: number;
  period: string;
  date: string;
  title: string;
  desc: string;
}

interface Props {
  scrollY: MotionValue<number>;
  target: RefObject<HTMLElement | null>;
  steps: JourneyStepItem[];
}

export default function JourneyContent({ scrollY, target, steps }: Props) {
  const [xRange, setXRange] = useState(0);
  const [currentPeriod, setCurrentPeriod] = useState(steps[0]?.period ?? "");

  const x = useTransform(scrollY, [0, 1], [0, -xRange]);

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (steps.length === 0) return;
    const clamped = Math.min(1, Math.max(0, latest));
    const idx = Math.min(steps.length - 1, Math.floor(clamped * steps.length));
    const nextPeriod = steps[idx]?.period ?? "";
    setCurrentPeriod((prev) => (prev === nextPeriod ? prev : nextPeriod));
  });

  useEffect(() => {
    const el = target.current?.querySelector(".all-dates .scroll-container");

    const updateRange = () => {
      if (!el) return;
      const items = el.querySelectorAll<HTMLElement>(".timeline-date");
      if (items.length <= 1) {
        setXRange(0);
        return;
      }
      const firstItem = items[0];
      const lastItem = items[items.length - 1];
      setXRange(Math.max(0, lastItem.offsetLeft - firstItem.offsetLeft));
    };

    updateRange();
    window.addEventListener("resize", updateRange);
    return () => window.removeEventListener("resize", updateRange);
  }, [target, steps]);

  if (steps.length === 0) {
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
            {steps.map((step) => (
              <TimelineDate
                key={step.id}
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
