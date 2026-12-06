import React from "react";
import "./hero.css";

export default function Hero() {
  return (
    <div className="hero-projects-section no-max-width">
      <div className="hero-inner">
        {/* Absolute Backgrounds */}
        <div className="hero-bg-layer" aria-hidden="true">
          <div className="bg-ellipse ellipse-3" />
          <div className="bg-ellipse ellipse-4" />
          <div className="bg-flower" />
        </div>

        {/* Hero Content Box */}
        <div className="hero-content-box">
          <div className="hero-titles">
            <p className="hero-subtitle">Mes projets</p>
            <h1 className="hero-main-title">Professionnels</h1>
          </div>
          <p className="hero-description">
            Découvrez une sélection de mes travaux réalisés dans le cadre professionnel, alliant expertise technique et vision créative.
          </p>
        </div>
      </div>
    </div>
  );
}
