"use client";

import { useState } from "react";
import Image from "next/image";

import Btn from "@/ui/components/btns/btn";
import Icon from "@/ui/components/illu/icon";
import Iframe from "@/ui/components/iframe/iframe";
import { sanitizeThumbnailPath, sanitizeUrl } from "@/lib/security/validation";

import "./contentVideo.css";

export interface BrandShowcaseProduct {
  id: number;
  name: string;
  collection: string;
  productImg: string;
  posterImg: string;
  videoUrl: string;
  desc: string;
}

interface ContentVideoProps {
  products: BrandShowcaseProduct[];
  instagramUrl?: string;
}

export default function ContentVideo({
  products,
  instagramUrl = "https://instagram.com/cliverproject",
}: ContentVideoProps) {
  const [activeIdx, setActiveIdx] = useState(0);

  if (products.length === 0) {
    return null;
  }

  const activeItem = products[activeIdx] ?? products[0];
  const safeInstagramUrl = sanitizeUrl(
    instagramUrl,
    "https://instagram.com/cliverproject",
  );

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
            {products.map((item, idx) => {
              const isActive = idx === activeIdx;
              const indexLabel = String(idx + 1).padStart(2, "0");
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`showcase-item${isActive ? " is-active" : ""}`}
                  onClick={() => setActiveIdx(idx)}
                >
                  <div className="showcase-thumb">
                    <Image
                      src={sanitizeThumbnailPath(item.productImg)}
                      alt={item.name}
                      width={92}
                      height={92}
                    />
                  </div>
                  <div className="showcase-meta">
                    <span className="showcase-index">{indexLabel}</span>
                    <span className="showcase-name">{item.name}</span>
                    <span className="showcase-sub">{item.collection}</span>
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
                src={sanitizeUrl(activeItem.videoUrl)}
                width={300}
                height={533}
              />
            </div>

            <div className="stage-details">
              <div className="stage-product-box">
                <Image
                  src={sanitizeThumbnailPath(activeItem.productImg)}
                  alt={activeItem.name}
                  width={220}
                  height={220}
                />
              </div>
              <h4>{activeItem.name}</h4>
              <p>{activeItem.desc}</p>
              <span className="stage-credit">@made by @leomurail</span>
              <Btn path={safeInstagramUrl} color="blue">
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
