"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const MOBILE_BREAKPOINT = 768;

function detectWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

function shouldRender3D(): boolean {
  if (typeof window === "undefined") return false;
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const isDesktop = window.innerWidth >= MOBILE_BREAKPOINT;
  return !reducedMotion && isDesktop && detectWebGLSupport();
}

function createSeededPositions(
  count: number,
  seedOffset: number,
  spreadX: number,
  spreadY: number,
  spreadZ: number
): Float32Array {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const n = i + 1 + seedOffset;
    const rx = Math.sin(n * 12.9898) * 43758.5453;
    const ry = Math.sin(n * 78.233) * 24634.6345;
    const rz = Math.sin(n * 39.425) * 19532.4217;
    const fx = rx - Math.floor(rx);
    const fy = ry - Math.floor(ry);
    const fz = rz - Math.floor(rz);

    positions[i * 3] = (fx - 0.5) * spreadX;
    positions[i * 3 + 1] = fy * spreadY - 0.5;
    positions[i * 3 + 2] = (fz - 0.5) * spreadZ - 2;
  }
  return positions;
}

export function StaticGridFallback() {
  return (
    <div
      className="h-full w-full"
      style={{
        backgroundColor: "#0B0F0E",
        backgroundImage:
          "radial-gradient(ellipse 75% 60% at 50% 40%, rgba(127, 227, 179, 0.12), rgba(22, 34, 31, 0.35) 45%, rgba(11, 15, 14, 0.98) 80%), linear-gradient(to right, rgba(127, 227, 179, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(127, 227, 179, 0.06) 1px, transparent 1px)",
        backgroundSize: "100% 100%, 40px 40px, 40px 40px",
      }}
    />
  );
}

function TerrainMesh() {
  const meshRef = useRef<THREE.Mesh>(null);

  const { geometry, basePositions } = useMemo(() => {
    const plane = new THREE.PlaneGeometry(36, 26, 48, 36);
    const posAttr = plane.attributes.position as THREE.BufferAttribute;
    const snapshot = new Float32Array(posAttr.array.length);

    for (let i = 0; i < posAttr.count; i++) {
      const x = posAttr.getX(i);
      const y = posAttr.getY(i);
      const ridgeA = Math.sin(x * 0.28) * Math.cos(y * 0.24) * 1.15;
      const ridgeB = Math.sin((x + y) * 0.16) * 0.65;
      const ridgeC = Math.cos(x * 0.52 - y * 0.32) * 0.28;
      const z = ridgeA + ridgeB + ridgeC;
      posAttr.setZ(i, z);
    }

    snapshot.set(posAttr.array);
    posAttr.needsUpdate = true;

    return { geometry: plane, basePositions: snapshot };
  }, []);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((state) => {
    const mesh = meshRef.current;
    if (!mesh) return;

    const elapsed = state.clock.getElapsedTime();
    const posAttr = mesh.geometry.attributes.position as THREE.BufferAttribute;

    for (let i = 0; i < posAttr.count; i++) {
      const idx = i * 3;
      const x = basePositions[idx];
      const y = basePositions[idx + 1];
      const baseZ = basePositions[idx + 2];
      const wave =
        Math.sin(x * 0.22 + elapsed * 0.35) * 0.18 +
        Math.cos(y * 0.28 - elapsed * 0.25) * 0.14;
      posAttr.setZ(i, baseZ + wave);
    }

    posAttr.needsUpdate = true;
    mesh.position.z = -3.2 + Math.sin(elapsed * 0.18) * 0.35;
  });

  return (
    <mesh
      ref={meshRef}
      geometry={geometry}
      rotation={[-Math.PI / 2.25, 0, 0]}
      position={[0, -2.5, -3.2]}
    >
      <meshBasicMaterial
        color="#7FE3B3"
        wireframe
        transparent
        opacity={0.22}
      />
    </mesh>
  );
}

function FloatingParticles() {
  const sageRef = useRef<THREE.Points>(null);
  const amberRef = useRef<THREE.Points>(null);

  const { sageGeometry, amberGeometry } = useMemo(() => {
    const sageGeo = new THREE.BufferGeometry();
    sageGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(createSeededPositions(140, 17, 26, 9, 16), 3)
    );

    const amberGeo = new THREE.BufferGeometry();
    amberGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(createSeededPositions(28, 311, 24, 8, 14), 3)
    );

    return { sageGeometry: sageGeo, amberGeometry: amberGeo };
  }, []);

  useEffect(() => {
    return () => {
      sageGeometry.dispose();
      amberGeometry.dispose();
    };
  }, [sageGeometry, amberGeometry]);

  useFrame((state, delta) => {
    const elapsed = state.clock.getElapsedTime();
    if (sageRef.current) {
      sageRef.current.rotation.y += delta * 0.018;
      sageRef.current.position.y = Math.sin(elapsed * 0.3) * 0.2;
    }
    if (amberRef.current) {
      amberRef.current.rotation.y -= delta * 0.012;
      amberRef.current.position.y = Math.cos(elapsed * 0.24) * 0.25;
    }
  });

  return (
    <>
      <points ref={sageRef} geometry={sageGeometry}>
        <pointsMaterial
          color="#7FE3B3"
          size={0.06}
          transparent
          opacity={0.55}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
      <points ref={amberRef} geometry={amberGeometry}>
        <pointsMaterial
          color="#F5B041"
          size={0.075}
          transparent
          opacity={0.65}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </>
  );
}

function CameraParallax() {
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      const nx = (event.clientX / window.innerWidth) * 2 - 1;
      const ny = -(event.clientY / window.innerHeight) * 2 + 1;
      pointerRef.current.x = Math.max(-1, Math.min(1, nx));
      pointerRef.current.y = Math.max(-1, Math.min(1, ny));
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  useFrame((state, delta) => {
    const targetX = pointerRef.current.x * 0.85;
    const targetY = 1.85 + pointerRef.current.y * 0.35;
    const damping = Math.min(1, delta * 2.5);

    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      targetX,
      damping
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      targetY,
      damping
    );
    state.camera.lookAt(0, -0.6, -4);
  });

  return null;
}

export default function WireframeWorld() {
  const [enabled, setEnabled] = useState<boolean>(() => shouldRender3D());

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => {
      setEnabled(shouldRender3D());
    };

    window.addEventListener("resize", update, { passive: true });
    mediaQuery.addEventListener("change", update);

    return () => {
      window.removeEventListener("resize", update);
      mediaQuery.removeEventListener("change", update);
    };
  }, []);

  if (!enabled) {
    return <StaticGridFallback />;
  }

  return (
    <div className="relative h-full w-full bg-[#0B0F0E]">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 1.85, 8.2], fov: 50, near: 0.1, far: 60 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <color attach="background" args={["#0B0F0E"]} />
        <fog attach="fog" args={["#0B0F0E", 7, 25]} />
        <TerrainMesh />
        <FloatingParticles />
        <CameraParallax />
      </Canvas>
      {/* Subtle radial vignette for crisp foreground contrast */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 70% at 50% 45%, rgba(11, 15, 14, 0.15) 0%, rgba(11, 15, 14, 0.72) 100%)",
        }}
      />
    </div>
  );
}
