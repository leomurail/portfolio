"use client";

//components
import Btn from "@/ui/components/btns/btn";

//styles
import "./filters.css";

//types
import { Category } from "../../type";

interface props {
  categories: Category[];
  setCurrent: (param: string) => void;
  current: string;
}

const CATEGORY_ICONS: Record<string, string> = {
  "developpement-web": "/img/icons/white/code-editing.svg",
  "web-development": "/img/icons/white/code-editing.svg",
  "design-web": "/img/icons/white/web-design.svg",
  "web-design": "/img/icons/white/web-design.svg",
  "design-print": "/img/icons/white/print-design.svg",
  "print-design": "/img/icons/white/print-design.svg",
  "montage-video": "/img/icons/white/video-editing.svg",
  "video-editing": "/img/icons/white/video-editing.svg",
};

export default function Filters({ categories, setCurrent, current }: props) {
  if (!categories || categories.length <= 1) {
    return null;
  }

  const filterBtns = categories.map((param, index) => {
    const isSelected = current === param.slug;

    return (
      <li
        className={`filter-item ${isSelected ? "selected" : ""}`}
        key={param.slug || index}
      >
        <Btn
          type="button"
          color="dark-grey"
          onClick={() => {
            setCurrent(param.slug);
          }}
        >
          <span className="filter-btn-content">
            <span className="filter-btn-name">{param.name}</span>
            {CATEGORY_ICONS[param.slug] && (
              <span className="filter-btn-icon-wrapper">
                <img
                  src={CATEGORY_ICONS[param.slug]}
                  alt=""
                  className="filter-btn-icon"
                />
              </span>
            )}
          </span>
        </Btn>
      </li>
    );
  });

  return (
    <div className="filters-container">
      <ul className="filters-list">{filterBtns}</ul>
    </div>
  );
}
