"use client";

// npm
import { useRef, useState, useEffect } from "react";
import { useScroll } from "motion/react";

// components
import JourneyContent, {
  type JourneyStepItem,
} from "./content/journeyContent";
import HScroll from "../anim/h-scroll/hScroll";

interface JourneyPartProps {
  steps: JourneyStepItem[];
}

export default function JourneyPart({ steps }: JourneyPartProps) {
  const target = useRef<HTMLDivElement>(null);
  const [dynamicHeight, setDynamicHeight] = useState(3000);

  useEffect(() => {
    const container = target.current?.querySelector(".all-dates .scroll-container");
    if (!container) return;

    const updateHeight = () => {
      const horizontalScrollDistance = Math.max(
        0,
        container.scrollWidth - window.innerWidth,
      );
      setDynamicHeight(horizontalScrollDistance + window.innerHeight);
    };

    const resizeObserver = new ResizeObserver(updateHeight);
    resizeObserver.observe(container);
    window.addEventListener("resize", updateHeight);

    updateHeight();

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", updateHeight);
    };
  }, [steps]);

  const { scrollYProgress } = useScroll({
    target: target,
    offset: ["start start", "end end"],
  });

  if (steps.length === 0) {
    return null;
  }

  return (
    <HScroll height={dynamicHeight} ref={target}>
      <JourneyContent
        scrollY={scrollYProgress}
        target={target}
        steps={steps}
      />
    </HScroll>
  );
}
