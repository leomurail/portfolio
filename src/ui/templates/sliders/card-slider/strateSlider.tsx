"use client";

//npm
import React, { useCallback, useEffect, useRef, useState } from "react";

//components
import RoundBtn from "@/ui/components/btns/roundBtn";

//css
import "./cardSlider.css";

interface Props {
  step: number;
  children: React.ReactNode;
  footerAction?: React.ReactNode;
}

export default function StrateSlider({ step, children, footerAction }: Props) {
  const sliderRef = useRef<HTMLDivElement>(null);
  const childCount = React.Children.count(children);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(childCount > 1);

  const updateScrollState = useCallback(() => {
    const el = sliderRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(maxScroll > 4 && el.scrollLeft < maxScroll - 4);
  }, []);

  useEffect(() => {
    updateScrollState();
    const el = sliderRef.current;
    if (!el) return;

    const observer = new ResizeObserver(() => {
      updateScrollState();
    });
    observer.observe(el);
    window.addEventListener("resize", updateScrollState);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateScrollState);
    };
  }, [updateScrollState, childCount]);

  if (childCount === 0) {
    return null;
  }

  function handleArrowClick(right = true) {
    const el = sliderRef.current;
    if (!el) return;

    const firstCard = el.querySelector<HTMLElement>(".project-card");
    const cardWidth = firstCard ? firstCard.offsetWidth + 20 : step;
    const delta = Math.max(cardWidth, el.clientWidth * 0.65);

    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const nextOffset = right
      ? Math.min(maxScroll, el.scrollLeft + delta)
      : Math.max(0, el.scrollLeft - delta);

    el.scrollTo({
      left: nextOffset,
      behavior: "smooth",
    });
  }

  return (
    <div className="card-slider">
      <div
        ref={sliderRef}
        className="slider-content"
        onScroll={updateScrollState}
      >
        {children}
      </div>
      <div className="slider-footer">
        <div className="slider-footer-action">{footerAction}</div>
        <div className="slider-controls">
          <RoundBtn
            icon="arrow"
            size="m"
            className={`slider-arrow-prev${!canScrollLeft ? " is-disabled" : ""}`}
            onClick={() => handleArrowClick(false)}
          />
          <RoundBtn
            icon="arrow"
            size="m"
            className={`slider-arrow-next${!canScrollRight ? " is-disabled" : ""}`}
            onClick={() => handleArrowClick(true)}
          />
        </div>
      </div>
    </div>
  );
}
