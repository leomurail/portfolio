"use client";

// npm imports
import { Canvas } from "@react-three/fiber";
import { OrthographicCamera } from "@react-three/drei";
import {
  EffectComposer,
  Bloom,
  ToneMapping,
} from "@react-three/postprocessing";
import { useState, useRef, useEffect, useCallback, Suspense } from "react";

// components
import Totem from "@/ui/components/3D/totem/totem";
import TotemsOverlay from "./totems-overlay/totemsOverlay";
import LoaderThree from "@/ui/components/3D/loader/loaderThree";
import {
  SceneLoadingOverlay,
  SceneReadySignal,
} from "@/ui/components/3D/loader/sceneLoadingOverlay";
import ThreeErrorBoundary from "@/ui/components/3D/error-boundary/threeErrorBoundary";

//const
import { models, statesArray } from "./constants";

//styles
import "./totemsPart.css";

export type StateProps = {
  hover: boolean;
  click: boolean;
};

function detectWebGL(): { supported: boolean; isSoftware: boolean } {
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2") ||
      (canvas.getContext("webgl") as WebGLRenderingContext | null);
    if (!gl) return { supported: false, isSoftware: true };
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? "");
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    const isSoftware = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return { supported: true, isSoftware };
  } catch {
    return { supported: false, isSoftware: true };
  }
}

export default function TotemsPart() {
  const sectionRef = useRef<HTMLElement>(null);
  const selected = useRef<number>(null);
  const oneIsShown = useRef(false);
  const [isMounted, setIsMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(true);
  const [isInView, setIsInView] = useState(false);
  const [webglInfo, setWebglInfo] = useState({ supported: true, isSoftware: false });
  const [contextLost, setContextLost] = useState(false);
  const [isSceneReady, setIsSceneReady] = useState(false);
  const [allStates, setAllStates] = useState(statesArray);
  const handleSceneReady = useCallback(() => setIsSceneReady(true), []);

  useEffect(() => {
    setIsMounted(true);
    setWebglInfo(detectWebGL());

    const handleResize = () => {
      setIsMobile(window.innerWidth <= 1024);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const modelsEl = models.map((param, index) => (
    <Totem
      key={param.path}
      value={param}
      index={index}
      states={allStates[index]}
      setStates={setAllStates}
      selected={selected.current}
      oneIsShown={oneIsShown.current}
    />
  ));

  const shouldRenderCanvas =
    isMounted && !isMobile && isInView && webglInfo.supported && !contextLost;

  return (
    <section id="totems-part" className="no-max-width" ref={sectionRef}>
      <div className="totems-header container">
        <h2>Mes soft skills</h2>
      </div>
      <div className="canvas-container">
        {shouldRenderCanvas && (
          <ThreeErrorBoundary>
            <Canvas
              style={{ width: "100%", height: "100%" }}
              className="canvas"
              dpr={webglInfo.isSoftware ? 1 : [1, 1.5]}
              gl={{
                antialias: !webglInfo.isSoftware,
                powerPreference: "high-performance",
              }}
              onCreated={({ gl }) => {
                const canvas = gl.domElement;
                canvas.addEventListener(
                  "webglcontextlost",
                  (event) => {
                    event.preventDefault();
                    setContextLost(true);
                  },
                  false,
                );
              }}
            >
              <Suspense fallback={<LoaderThree />}>
                {modelsEl}
                <SceneReadySignal onReady={handleSceneReady} />
              </Suspense>
              <ambientLight intensity={1} />
              <directionalLight position={[5, 5, 50]} color="white" intensity={1} />
              <OrthographicCamera
                makeDefault
                position={[0, 0, 20]}
                zoom={30}
                near={0.1}
                far={500}
              />
              {!webglInfo.isSoftware && (
                <EffectComposer multisampling={0}>
                  <Bloom
                    mipmapBlur
                    luminanceThreshold={1}
                    levels={8}
                    intensity={0.5}
                    radius={0.85}
                  />
                  <ToneMapping />
                </EffectComposer>
              )}
            </Canvas>
          </ThreeErrorBoundary>
        )}

        <SceneLoadingOverlay
          visible={
            !isMobile && webglInfo.supported && !contextLost && !isSceneReady
          }
        />

        <TotemsOverlay
          oneIsShown={oneIsShown}
          selected={selected}
          allStates={allStates}
          setAllStates={setAllStates}
        />
      </div>
    </section>
  );
}
