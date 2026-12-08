"use client";

import { useState } from "react";

import ContentImgDiv from "@/ui/templates/content-img-div/contentImgDiv";
import { contentAbout } from "./constants";
import { fonts } from "@/lib/fonts";

import "./morePart.css";

export interface FaqItemData {
  id: number;
  kicker: string;
  title: string;
  answer: string;
}

interface MorePartProps {
  questions: FaqItemData[];
}

export default function MorePart({ questions }: MorePartProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeQuestion = questions[activeIdx] ?? questions[0];
  const currentLabel = String(activeIdx + 1).padStart(2, "0");
  const totalLabel = String(questions.length).padStart(2, "0");

  return (
    <>
      {questions.length > 0 && activeQuestion && (
        <section id="more-part" className="no-max-width">
          <div className="container container-more">
            <div className="header-more">
              <div className="more-title-group">
                <p className="small-title">En savoir</p>
                <p className={`large-title ${fonts.imperial.className}`}>
                  un peu plus
                </p>
              </div>
              <div className="more-counter" aria-live="polite">
                <span>{currentLabel}</span> / {totalLabel}
              </div>
            </div>

            <div className="more-interactive">
              <div
                className="more-tabs"
                role="tablist"
                aria-label="Questions complémentaires"
              >
                {questions.map((item, idx) => {
                  const isActive = idx === activeIdx;
                  const itemIndex = String(idx + 1).padStart(2, "0");
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`more-tab${isActive ? " is-active" : ""}`}
                      onClick={() => setActiveIdx(idx)}
                    >
                      <div className="more-tab-copy">
                        <span className="more-index">{itemIndex}</span>
                        <span className="more-tab-title">{item.title}</span>
                      </div>
                      <span className="more-tab-arrow" aria-hidden="true">
                        →
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="more-panel" role="tabpanel">
                <div className="more-panel-body" key={activeQuestion.id}>
                  <span className="more-panel-kicker">
                    {activeQuestion.kicker}
                  </span>
                  <h3>{activeQuestion.title}</h3>
                  <p>{activeQuestion.answer}</p>
                </div>
                <div className="more-panel-footer">
                  <span className="more-counter">Réponse directe</span>
                  <button
                    type="button"
                    className="more-next"
                    onClick={() =>
                      setActiveIdx((prev) => (prev + 1) % questions.length)
                    }
                  >
                    Question suivante →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
      <ContentImgDiv data={contentAbout} />
    </>
  );
}
