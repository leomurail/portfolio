"use client";

//npm
import { useState } from "react";

//styles
import "./readMore.css";

interface props {
  children: React.ReactNode;
  height: number;
}

export default function ReadMore({ children, height }: props) {
  const [isReadMore, setIsReadMore] = useState(true);
  const labels = ["[Lire plus...]", "[Lire moins]"];

  return (
    <div className="read-more" style={{ height: height + "px" }}>
      <div
        className={`content${isReadMore ? "" : " develop"}`}
        style={{ height: height + "px" }}
      >
        {children}
      </div>
      <button
        type="button"
        className="read-more-btn"
        onClick={() => setIsReadMore((current) => !current)}
      >
        {isReadMore ? labels[0] : labels[1]}
      </button>
    </div>
  );
}
