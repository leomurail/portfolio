"use client";

import { useEffect } from "react";
import AssetLoading from "@/ui/components/loading/asset-loading/assetLoading";

import "./sceneLoadingOverlay.css";

interface SceneReadySignalProps {
  onReady: () => void;
}

export function SceneReadySignal({ onReady }: SceneReadySignalProps) {
  useEffect(() => {
    onReady();
  }, [onReady]);

  return null;
}

interface SceneLoadingOverlayProps {
  visible: boolean;
  label?: string;
}

export function SceneLoadingOverlay({
  visible,
  label = "Chargement de la scène 3D...",
}: SceneLoadingOverlayProps) {
  return (
    <div
      className={`scene-loading-overlay${visible ? " is-visible" : ""}`}
      aria-hidden={!visible}
      aria-live="polite"
    >
      <div className="scene-loading-inner">
        <AssetLoading />
        <span className="scene-loading-label">{label}</span>
      </div>
    </div>
  );
}
