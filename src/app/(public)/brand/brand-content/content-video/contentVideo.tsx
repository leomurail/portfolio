"use client";

import { useState } from "react";
import Image from "next/image";

import Btn from "@/ui/components/btns/btn";
import Icon from "@/ui/components/illu/icon";
import Iframe from "@/ui/components/iframe/iframe";
import { BRAND_SHOWCASE_ITEMS } from "./contants";

import "./contentVideo.css";

export default function ContentVideo() {
  const [activeIdx, setActiveIdx] = useState(0);

  const activeItem =
    BRAND_SHOWCASE_ITEMS[activeIdx] ?? BRAND_SHOWCASE_ITEMS[0];

  return (
    <section className="bottom content-video">
      <div className="container">
        <div className="content-video-header">
          <div>
            <h3>Brand content</h3>
            <p className="sub-title">@made by @leomurail</p>
          </div>
        </div>

        <div className="brand-showcase">
          <div
            className="showcase-list"
            role="tablist"
            aria-label="Sélection des pièces CLIVER"
          >
            {BRAND_SHOWCASE_ITEMS.map((item, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={item.index}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`showcase-item${isActive ? " is-active" : ""}`}
                  onClick={() => setActiveIdx(idx)}
                >
                  <div className="showcase-thumb">
                    <Image
                      src={item.product}
                      alt={item.name}
                      width={92}
                      height={92}
                    />
                  </div>
                  <div className="showcase-meta">
                    <span className="showcase-index">{item.index}</span>
                    <span className="showcase-name">{item.name}</span>
                    <span className="showcase-sub">{item.sub}</span>
                  </div>
                  <span className="showcase-arrow" aria-hidden="true">
                    →
                  </span>
                </button>
              );
            })}
          </div>

          <div className="showcase-stage" role="tabpanel">
            <div className="stage-player">
              <Iframe
                key={activeItem.videoUrl}
                src={activeItem.videoUrl}
                width={300}
                height={533}
              />
            </div>

            <div className="stage-details">
              <div className="stage-product-box">
                <Image
                  src={activeItem.product}
                  alt={activeItem.name}
                  width={220}
                  height={220}
                />
              </div>
              <h4>{activeItem.name}</h4>
              <p>{activeItem.desc}</p>
              <span className="stage-credit">@made by @leomurail</span>
              <Btn path="https://instagram.com/cliverproject" color="blue">
                Voir sur Instagram
                <Icon picked="instagram" />
              </Btn>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
