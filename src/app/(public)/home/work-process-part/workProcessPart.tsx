"use client";

import { Suspense, useState, useEffect, useRef, useCallback } from "react";
import { useScroll, useMotionValueEvent } from "motion/react";
import { Canvas } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";

import Star from "./star";
import LoaderThree from "@/ui/components/3D/loader/loaderThree";
import {
  SceneLoadingOverlay,
  SceneReadySignal,
} from "@/ui/components/3D/loader/sceneLoadingOverlay";
import ThreeErrorBoundary from "@/ui/components/3D/error-boundary/threeErrorBoundary";

import "./workProcessPart.css";

export interface WorkProcessStepItem {
  id: number;
  num: string;
  title: string;
  description: string;
  aiTag: string;
  aiText: string;
}

interface WorkProcessPartProps {
  steps: WorkProcessStepItem[];
}

export default function WorkProcessPart({ steps }: WorkProcessPartProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [isMounted, setIsMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isSceneReady, setIsSceneReady] = useState(false);
  const handleSceneReady = useCallback(() => setIsSceneReady(true), []);

  useEffect(() => {
    setIsMounted(true);
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 1024);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (isMobile || steps.length === 0) return;
    const clamped = Math.min(1, Math.max(0, latest));
    const nextIdx = Math.min(
      steps.length - 1,
      Math.floor(clamped * steps.length),
    );
    setActiveStep((prev) => (prev === nextIdx ? prev : nextIdx));
  });

  function handleStepClick(index: number) {
    if (isMobile || !sectionRef.current || steps.length === 0) {
      setActiveStep(index);
      return;
    }

    const rect = sectionRef.current.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollableDistance = Math.max(
      1,
      sectionRef.current.offsetHeight - window.innerHeight,
    );
    const targetProgress = (index + 0.25) / steps.length;
    window.scrollTo({
      top: sectionTop + scrollableDistance * targetProgress,
      behavior: "smooth",
    });
  }

  if (steps.length === 0) {
    return null;
  }

  const currentLabel = String(activeStep + 1).padStart(2, "0");
  const totalLabel = String(steps.length).padStart(2, "0");

  return (
    <section
      id="work-process-part"
      className="no-max-width"
      ref={sectionRef}
    >
      <div className="process-sticky">
        <div className="container">
          <div className="process-head">
            <h2>Mon process de travail</h2>
            <div className="process-counter" aria-live="polite">
              <span>{currentLabel}</span> / {totalLabel}
            </div>
          </div>

          <div className="process-layout">
            <div className="process-rail">
              {steps.map((step, index) => {
                const isActive = index === activeStep;
                return (
                  <div
                    key={step.id}
                    className={`process-step${isActive ? " is-active" : ""}`}
                  >
                    <button
                      type="button"
                      className="process-step-trigger"
                      aria-expanded={isActive}
                      onClick={() => handleStepClick(index)}
                    >
                      <span className="process-num">{step.num}</span>
                      <h3 className="process-step-title">{step.title}</h3>
                    </button>
                    <div className="process-body-wrap">
                      <div className="process-body">
                        <div className="process-body-inner">
                          <p className="process-summary">{step.description}</p>
                          <div className="process-ai-note">
                            <span className="process-ai-label">
                              {step.aiTag}
                            </span>
                            <p>{step.aiText}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {!isMobile && (
              <div className="canvas-wrapper" aria-hidden="true">
                {isMounted && (
                  <ThreeErrorBoundary fallback={null}>
                    <Canvas className="star-canvas-full">
                      <Suspense fallback={<LoaderThree />}>
                        <Star scrollYProgress={scrollYProgress} />
                        <SceneReadySignal onReady={handleSceneReady} />
                        <ambientLight intensity={0.5} />
                        <spotLight
                          position={[10, 10, 10]}
                          angle={0.15}
                          penumbra={1}
                          intensity={2}
                        />
                        <Environment preset="city" />
                        <EffectComposer>
                          <Bloom
                            luminanceThreshold={0.2}
                            mipmapBlur
                            intensity={1.5}
                            radius={0.4}
                          />
                        </EffectComposer>
                      </Suspense>
                    </Canvas>
                  </ThreeErrorBoundary>
                )}
                <SceneLoadingOverlay visible={!isSceneReady} />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
