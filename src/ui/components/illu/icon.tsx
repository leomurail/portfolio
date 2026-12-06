"use client";

//npm
import { Suspense } from "react";
import dynamic from "next/dynamic";

//components
import AssetLoading from "../loading/asset-loading/assetLoading";

//styles
import "./icon.css";

type SvgComponent = React.ComponentType<{
  width?: number;
  fill?: string;
}>;

const EmptySvg: SvgComponent = () => null;
const iconCache = new Map<string, SvgComponent>();

function getDynamicIcon(picked: string): SvgComponent {
  const cached = iconCache.get(picked);
  if (cached) return cached;

  const DynamicIcon = dynamic< { width?: number; fill?: string } >(
    () =>
      import(`/public/img/icons/dynamics/${picked}.svg`).catch(() => ({
        default: EmptySvg,
      })),
    { ssr: false, loading: () => <AssetLoading /> },
  );

  iconCache.set(picked, DynamicIcon);
  return DynamicIcon;
}

interface props {
  picked: string;
  color?: string;
  size?: number;
  onClick?: () => void;
}

export default function Icon({
  picked,
  color = "white",
  size = 20,
  onClick,
}: props) {
  const SvgIcon = getDynamicIcon(picked);
  const iconProps: { width?: number; fill?: string } = {};

  if (color) iconProps.fill = color;
  if (size) iconProps.width = size;

  return (
    <i className="icon" onClick={onClick}>
      <Suspense fallback={<AssetLoading />}>
        <SvgIcon {...iconProps} />
      </Suspense>
    </i>
  );
}
