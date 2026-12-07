"use client";

import { useFrame } from "@react-three/fiber";
import { useRef, useMemo } from "react";
import { Group, Mesh, MeshPhysicalMaterial, Color, MathUtils } from "three";
import { MotionValue } from "motion";
import { useGLTF } from "@react-three/drei";

interface props {
  scrollYProgress: MotionValue<number>;
}

export default function Star({ scrollYProgress }: props) {
  const { scene } = useGLTF("/glb/star.glb");
  const starRef = useRef<Group>(null);

  const crystalMaterial = useMemo(() => {
    return new MeshPhysicalMaterial({
      color: new Color("#0045f3"),
      metalness: 0.1,
      roughness: 0.05,
      transmission: 1,
      thickness: 2,
      ior: 1.5,
      iridescence: 1,
      iridescenceIOR: 1.3,
      sheen: 1,
      sheenColor: new Color("#4d92ff"),
      transparent: true,
      opacity: 1,
    });
  }, []);

  useMemo(() => {
    scene.traverse((child) => {
      if (child instanceof Mesh) {
        child.material = crystalMaterial;
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
  }, [scene, crystalMaterial]);

  useFrame((_, delta) => {
    if (starRef.current) {
      const targetRotationY = scrollYProgress.get() * Math.PI * 2;
      starRef.current.rotation.y = MathUtils.lerp(
        starRef.current.rotation.y,
        targetRotationY,
        Math.min(1, delta * 8),
      );
      starRef.current.rotation.z = 0;
      starRef.current.position.y = 0;
    }
  });

  return (
    <group ref={starRef} scale={[2.25, 2.25, 2.25]} position={[0, 0, 0]}>
      <primitive object={scene} />
    </group>
  );
}
