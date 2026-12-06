"use client";

//npm
import { useEffect, useState } from "react";
import type { Group, Vector3 } from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import type { GLTF } from "three/examples/jsm/loaders/GLTFLoader.js";

const gltfCache = new Map<string, Promise<GLTF>>();

function normalizeError(err: unknown, path: string): Error {
  if (err instanceof Error) return err;
  if (typeof err === "object" && err !== null && "type" in err) {
    return new Error(`Failed to load 3D model "${path}" (${String((err as { type?: unknown }).type)})`);
  }
  return new Error(`Failed to load 3D model "${path}": ${String(err)}`);
}

function loadGltfCached(path: string): Promise<GLTF> {
  const existing = gltfCache.get(path);
  if (existing) return existing;

  const promise = new Promise<GLTF>((resolve, reject) => {
    const loader = new GLTFLoader();
    loader.load(
      path,
      (gltf) => resolve(gltf),
      undefined,
      (err) => {
        gltfCache.delete(path);
        reject(normalizeError(err, path));
      },
    );
  });

  gltfCache.set(path, promise);
  return promise;
}

interface props {
  path: string;
  args?: {
    scale?: Vector3;
    position?: Vector3;
    rotation?: [number, number, number];
  };
  ref?: React.RefObject<null | Group>;
}

export default function Model({ path, args, ref }: props) {
  const [scene, setScene] = useState<Group | null>(null);

  useEffect(() => {
    let cancelled = false;

    loadGltfCached(path)
      .then((gltf) => {
        if (!cancelled) {
          setScene(gltf.scene.clone(true));
        }
      })
      .catch((error: unknown) => {
        if (!cancelled) {
          const message =
            error instanceof Error ? error.message : String(error);
          console.warn("[3D] Model load skipped:", message);
          setScene(null);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [path]);

  if (!scene) return null;

  return (
    <group
      scale={args?.scale}
      rotation={args?.rotation}
      position={args?.position}
    >
      <primitive object={scene} ref={ref} />
    </group>
  );
}
