"use client";

//components
import Btn from "@/ui/components/btns/btn";
import { DynamicIcon } from "@/ui/components/icons/dynamic-icon";

//styles
import "./filters.css";

//types
import { Category } from "../../type";

interface props {
  categories: Category[];
  setCurrent: (param: string) => void;
  current: string;
}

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
            {param.icon && (
              <span className="filter-btn-icon-wrapper">
                <DynamicIcon
                  value={param.icon}
                  size={20}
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
