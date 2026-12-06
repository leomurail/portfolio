"use client";

//npm
import { useEffect, useState } from "react";
import Image from "next/image";
import Logo3d from "./logo/logo";
import { Canvas } from "@react-three/fiber";
import { PerspectiveCamera, OrbitControls, SpotLight } from "@react-three/drei";

//components
import ThreeErrorBoundary from "@/ui/components/3D/error-boundary/threeErrorBoundary";

//fonts
import { fonts } from "@/lib/fonts";

//styles
import "./info.css";

const LOGO_GLB_PATH = "/glb/logo.glb";

export default function Info() {
  const [hasLogoModel, setHasLogoModel] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch(LOGO_GLB_PATH, { method: "HEAD", signal: controller.signal })
      .then((res) => {
        if (res.ok) setHasLogoModel(true);
      })
      .catch(() => {
        // Ignore network/abort errors and keep the static logo fallback
      });

    return () => controller.abort();
  }, []);

  const logoFallback = (
    <div className="logo-fallback-wrapper">
      <Image
        src="/img/main-logo.svg"
        alt="Logo de Léo Murail"
        width={150}
        height={90}
        style={{ opacity: 0.85 }}
      />
    </div>
  );

  return (
    <div className="right info">
      {hasLogoModel ? (
        <ThreeErrorBoundary fallback={logoFallback}>
          <Canvas>
            <Logo3d />
            <directionalLight position={[-5, 20, 20]} color="red" intensity={5} />
            <SpotLight position={[0, 0, 50]} color="#FF4DA7" intensity={5} />
            <ambientLight color="#FF4DA7" intensity={5} />
            <PerspectiveCamera
              makeDefault
              position={[0, 0, 20]}
              near={0.1}
              far={5000}
            />
            <OrbitControls enableZoom={false} />
          </Canvas>
        </ThreeErrorBoundary>
      ) : (
        logoFallback
      )}
      <h2 className={fonts.imperial.className}>Nantes</h2>
      <p className="email-info">contact@leomurail.fr</p>
    </div>
  );
}
