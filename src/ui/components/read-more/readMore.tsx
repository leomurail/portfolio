"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";

import "./readMore.css";

interface ReadMoreProps {
  children: React.ReactNode;
  expandLabel?: string;
  collapseLabel?: string;
}

export default function ReadMore({
  children,
  expandLabel = "Lire la suite",
  collapseLabel = "Réduire",
}: ReadMoreProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const contentId = useId();

  return (
    <div className="read-more">
      <div
        id={contentId}
        className={`read-more-panel${isExpanded ? " is-open" : ""}`}
        aria-hidden={!isExpanded}
      >
        <div className="read-more-body">{children}</div>
      </div>
      <button
        type="button"
        className="read-more-btn"
        aria-expanded={isExpanded}
        aria-controls={contentId}
        onClick={() => setIsExpanded((current) => !current)}
      >
        <span>{isExpanded ? collapseLabel : expandLabel}</span>
        <ChevronDown className="read-more-icon" aria-hidden="true" />
      </button>
    </div>
  );
}
