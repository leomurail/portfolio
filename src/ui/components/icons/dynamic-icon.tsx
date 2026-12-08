import Image from "next/image";
import { parseIconValue } from "@/lib/icons/icon-registry";

interface DynamicIconProps {
  value?: string | null;
  size?: number;
  className?: string;
}

export function DynamicIcon({
  value,
  size = 20,
  className,
}: DynamicIconProps) {
  const parsed = parseIconValue(value);
  if (!parsed) return null;

  if (parsed.kind === "custom") {
    return (
      <Image
        src={parsed.path}
        alt=""
        width={size}
        height={size}
        className={className}
      />
    );
  }

  const LucideComponent = parsed.component;
  return (
    <LucideComponent
      size={size}
      className={className}
      aria-hidden="true"
    />
  );
}
