"use client";

// npm
import Link from "next/link";
import { sanitizeUrl } from "@/lib/security/validation";

// styles
import "./btn.css";

interface Props<T> {
  children: React.ReactNode;
  color?: "blue" | "glass" | "grey" | "dark-grey";
  path?: string;
  onClick?: () => T;
  className?: string;
  type?: "button" | "submit" | "reset";
}

export default function Btn<T>({
  children,
  color = "blue",
  path,
  onClick,
  className,
  type,
}: Props<T>) {
  let borderColor = "";
  let backgroundColor = "";
  let backgroundColorHover = "";

  switch (color) {
    case "glass":
      borderColor = `var(--white-color)`;
      backgroundColor = `rgba(235,235,235,0.15)`;
      backgroundColorHover = `rgba(235,235,235,0.40)`;
      break;
    case "grey":
      borderColor = `var(--light-grey-color)`;
      backgroundColor = `var(--dark-grey-color)`;
      backgroundColorHover = `var(--grey-color)`;
      break;
    case "dark-grey":
      borderColor = `#333`;
      backgroundColor = `var(--very-dark-grey-color)`;
      backgroundColorHover = `var(--dark-grey-color)`;
      break;
    default:
      borderColor = `var(--light-${color}-color)`;
      backgroundColor = `var(--${color}-color)`;
      backgroundColorHover = `var(--light-${color}-color)`;
      break;
  }

  const style = {
    "--color": `var(--dark-${color}-color)`,
    "--background-color": backgroundColor,
    "--background-color-hover": backgroundColorHover,
    "--border-color": borderColor,
  } as React.CSSProperties;

  const safePath = path ? sanitizeUrl(path, "#") : undefined;
  const isExternal = safePath
    ? safePath.startsWith("http://") || safePath.startsWith("https://")
    : false;

  const btnClassName = ["btn", color, className].filter(Boolean).join(" ");

  const content = safePath ? (
    <Link
      href={safePath}
      onClick={onClick}
      rel={isExternal ? "noopener noreferrer" : undefined}
    >
      <span style={style} className={btnClassName}>
        <span className="btn-content">{children}</span>
      </span>
    </Link>
  ) : (
    <button
      type={type}
      style={style}
      className={btnClassName}
      onClick={onClick}
    >
      <span className="btn-content">{children}</span>
    </button>
  );

  return content;
}
