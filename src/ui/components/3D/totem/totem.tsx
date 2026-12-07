"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";

import Model from "../model/model";

import type { Vector3 } from "three";
import {
  AdditiveBlending,
  Group,
  MathUtils,
  PointLight,
  ShaderMaterial,
} from "three";
import type { StateProps } from "@/app/(public)/about/totems-part/totemsPart";

interface props {
  value: {
    path: string;
    scale?: Vector3 | undefined;
    position?: Vector3 | undefined;
    rotation?: [number, number, number] | undefined;
  };
  index: number;
  selected: number | null;
  states: StateProps;
  setStates: React.Dispatch<
    React.SetStateAction<
      {
        hover: boolean;
        click: boolean;
      }[]
    >
  >;
  oneIsShown: boolean;
}

const HALO_VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const HALO_FRAGMENT_SHADER = `
  varying vec2 vUv;
  uniform float uOpacity;

  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    float falloff = pow(clamp(1.0 - r, 0.0, 1.0), 2.6);
    float alpha = clamp(falloff * uOpacity, 0.0, 1.0);
    gl_FragColor = vec4(1.0, 1.0, 1.0, alpha);
  }
`;

export default function Totem({
  value,
  index,
  setStates,
  selected,
  states,
  oneIsShown,
}: props) {
  const totem = useRef<Group>(null);
  const pointLightRef = useRef<PointLight>(null);
  const anim = useRef({
    xPose: 0,
    zPose: 0,
    scale: 1,
    opacity: 0,
  });
  const xValue = value.position?.x;

  const haloMaterial = useMemo(() => {
    return new ShaderMaterial({
      uniforms: {
        uOpacity: { value: 0 },
      },
      vertexShader: HALO_VERTEX_SHADER,
      fragmentShader: HALO_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      toneMapped: false,
      blending: AdditiveBlending,
    });
  }, []);

  useEffect(() => {
    return () => {
      haloMaterial.dispose();
    };
  }, [haloMaterial]);

  useFrame((_, delta) => {
    if (totem.current && (xValue || xValue == 0)) {
      if (states.click) {
        anim.current.scale += anim.current.scale < 2 ? 0.05 : 0;
        anim.current.zPose -= anim.current.zPose > -4 ? 0.2 : 0;
        anim.current.xPose +=
          anim.current.xPose > (-15 - xValue) / 2 ? (-15 - xValue) / 2 / 20 : 0;
      } else if (!states.click && index == selected) {
        anim.current.scale -= anim.current.scale > 1 ? 0.05 : 0;
        anim.current.zPose += anim.current.zPose < 0 ? 0.2 : 0;
        anim.current.xPose -=
          anim.current.xPose < 0 ? (-15 - xValue) / 2 / 20 : 0;
      }

      totem.current.scale.set(
        anim.current.scale,
        anim.current.scale,
        anim.current.scale,
      );
      totem.current.position.setY(anim.current.zPose);
      totem.current.position.setX(anim.current.xPose);

      const targetRotationY = states.click
        ? Math.PI / 4
        : states.hover
          ? 0.45
          : 0;
      totem.current.rotation.y = MathUtils.lerp(
        totem.current.rotation.y,
        targetRotationY,
        Math.min(1, delta * 8),
      );
    }

    const showHoverHalo = !oneIsShown && !states.click && states.hover;
    if (anim.current.opacity < 0.55 && showHoverHalo) {
      anim.current.opacity = Math.min(0.55, anim.current.opacity + 0.05);
      haloMaterial.uniforms.uOpacity.value = anim.current.opacity;
    } else if (anim.current.opacity > 0 && !showHoverHalo) {
      anim.current.opacity = Math.max(0, anim.current.opacity - 0.05);
      haloMaterial.uniforms.uOpacity.value = anim.current.opacity;
    }

    if (pointLightRef.current) {
      pointLightRef.current.intensity = anim.current.opacity * 5;
    }
  });

  const visibility = oneIsShown ? (index == selected ? true : false) : true;
  const totemX = value.position ? value.position.x : 0;

  return (
    <group key={index} visible={visibility}>
      <group
        onPointerOver={(e) => {
          e.stopPropagation();
          if (oneIsShown || states.click) return;
          setStates((prev) =>
            prev.map((item, i) => ({ ...item, hover: i === index })),
          );
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          if (oneIsShown || states.click) return;
          setStates((prev) =>
            prev.map((item, i) =>
              i === index ? { ...item, hover: false } : item,
            ),
          );
        }}
      >
        <Model ref={totem} path={value.path} args={value} />
      </group>
      <pointLight
        ref={pointLightRef}
        position={[totemX, 0, -2.5]}
        color="#ffffff"
        intensity={0}
        distance={10}
        decay={2}
        visible={!oneIsShown}
      />
      <mesh
        position={[totemX, 0, -4]}
        visible={!oneIsShown}
        raycast={() => null}
      >
        <planeGeometry args={[15, 28]} />
        <primitive object={haloMaterial} attach="material" />
      </mesh>
    </group>
  );
}
