"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const MOBILE_BREAKPOINT = 768;

type ThemePalette = {
  bg: string;
  primary: string;
  secondary: string;
  terrainOpacity: number;
  coreOpacity: number;
  ringOpacity: number;
  particlePrimaryOpacity: number;
  particleSecondaryOpacity: number;
};

const TERMINAL_PALETTE: ThemePalette = {
  bg: "#0B0F0E",
  primary: "#7FE3B3",
  secondary: "#F5B041",
  terrainOpacity: 0.2,
  coreOpacity: 0.34,
  ringOpacity: 0.28,
  particlePrimaryOpacity: 0.5,
  particleSecondaryOpacity: 0.65,
};

const PAPER_PALETTE: ThemePalette = {
  bg: "#ECEBE6",
  primary: "#2563EB",
  secondary: "#141716",
  terrainOpacity: 0.14,
  coreOpacity: 0.24,
  ringOpacity: 0.2,
  particlePrimaryOpacity: 0.35,
  particleSecondaryOpacity: 0.4,
};

type Waypoint = {
  pos: [number, number, number];
  rot: [number, number, number];
  scale: number;
  camPos: [number, number, number];
  lookAt: [number, number, number];
};

// 4 Scroll Waypoints: Hero -> Manifesto -> Workstation -> Featured Modules
const WAYPOINTS: Waypoint[] = [
  {
    pos: [2.35, 0.35, -1.6],
    rot: [0.35, 0.2, 0.1],
    scale: 1.0,
    camPos: [0, 1.85, 8.2],
    lookAt: [0, -0.35, -3.2],
  },
  {
    pos: [-2.15, 0.85, -1.1],
    rot: [0.95, 1.75, -0.25],
    scale: 1.08,
    camPos: [-0.55, 2.2, 7.6],
    lookAt: [-0.35, 0.05, -2.6],
  },
  {
    pos: [1.95, -0.05, -0.7],
    rot: [1.55, 3.2, 0.3],
    scale: 1.12,
    camPos: [0.45, 1.55, 7.1],
    lookAt: [0.35, -0.2, -2.2],
  },
  {
    pos: [0.0, 0.9, -2.1],
    rot: [2.25, 4.85, -0.15],
    scale: 0.95,
    camPos: [0, 2.35, 8.6],
    lookAt: [0, 0.1, -3.4],
  },
];

function sampleWaypoint(progress: number) {
  const clamped = Math.max(0, Math.min(1, progress));
  const maxIndex = WAYPOINTS.length - 1;
  const scaled = clamped * maxIndex;
  const i = Math.min(maxIndex - 1, Math.floor(scaled));
  const t = scaled - i;
  const a = WAYPOINTS[i];
  const b = WAYPOINTS[i + 1];

  const lerp3 = (
    v1: [number, number, number],
    v2: [number, number, number]
  ): [number, number, number] => [
    THREE.MathUtils.lerp(v1[0], v2[0], t),
    THREE.MathUtils.lerp(v1[1], v2[1], t),
    THREE.MathUtils.lerp(v1[2], v2[2], t),
  ];

  return {
    pos: lerp3(a.pos, b.pos),
    rot: lerp3(a.rot, b.rot),
    scale: THREE.MathUtils.lerp(a.scale, b.scale, t),
    camPos: lerp3(a.camPos, b.camPos),
    lookAt: lerp3(a.lookAt, b.lookAt),
  };
}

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

function readThemeMode(): "terminal" | "paper" {
  if (typeof document === "undefined") return "terminal";
  return document.documentElement.dataset.theme === "paper"
    ? "paper"
    : "terminal";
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

function StaticGridFallback({ mode }: { mode: "terminal" | "paper" }) {
  const isPaper = mode === "paper";
  return (
    <div
      className="h-full w-full"
      style={{
        backgroundColor: isPaper ? "#ECEBE6" : "#0B0F0E",
        backgroundImage: isPaper
          ? "radial-gradient(ellipse 75% 60% at 50% 40%, rgba(37, 99, 235, 0.08), rgba(236, 235, 230, 0.92) 75%), linear-gradient(to right, rgba(20, 23, 22, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(20, 23, 22, 0.05) 1px, transparent 1px)"
          : "radial-gradient(ellipse 75% 60% at 50% 40%, rgba(127, 227, 179, 0.12), rgba(22, 34, 31, 0.35) 45%, rgba(11, 15, 14, 0.98) 80%), linear-gradient(to right, rgba(127, 227, 179, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(127, 227, 179, 0.06) 1px, transparent 1px)",
        backgroundSize: "100% 100%, 40px 40px, 40px 40px",
      }}
    />
  );
}

type SceneProps = {
  palette: ThemePalette;
  scrollRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
};

function TerrainMesh({ palette, scrollRef }: SceneProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  const { geometry, basePositions } = useMemo(() => {
    const plane = new THREE.PlaneGeometry(38, 28, 48, 36);
    const posAttr = plane.attributes.position as THREE.BufferAttribute;
    const snapshot = new Float32Array(posAttr.array.length);

    for (let i = 0; i < posAttr.count; i++) {
      const x = posAttr.getX(i);
      const y = posAttr.getY(i);
      const ridgeA = Math.sin(x * 0.28) * Math.cos(y * 0.24) * 1.15;
      const ridgeB = Math.sin((x + y) * 0.16) * 0.65;
      const ridgeC = Math.cos(x * 0.52 - y * 0.32) * 0.28;
      posAttr.setZ(i, ridgeA + ridgeB + ridgeC);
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

  useFrame((state, delta) => {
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
        Math.sin(x * 0.22 + elapsed * 0.32) * 0.16 +
        Math.cos(y * 0.28 - elapsed * 0.22) * 0.12;
      posAttr.setZ(i, baseZ + wave);
    }

    posAttr.needsUpdate = true;

    const targetZ = -3.2 + scrollRef.current * 2.2;
    mesh.position.z = THREE.MathUtils.damp(mesh.position.z, targetZ, 4.5, delta);
  });

  return (
    <mesh
      ref={meshRef}
      geometry={geometry}
      rotation={[-Math.PI / 2.25, 0, 0]}
      position={[0, -2.6, -3.2]}
    >
      <meshBasicMaterial
        color={palette.primary}
        wireframe
        transparent
        opacity={palette.terrainOpacity}
      />
    </mesh>
  );
}

function PrecisionAssembly({ palette, scrollRef, pointerRef }: SceneProps) {
  const assemblyRef = useRef<THREE.Group>(null);
  const outerCoreRef = useRef<THREE.Mesh>(null);
  const innerCoreRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Group>(null);
  const ringBRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const group = assemblyRef.current;
    if (!group) return;

    const elapsed = state.clock.getElapsedTime();
    const wp = sampleWaypoint(scrollRef.current);

    const targetX = wp.pos[0] + pointerRef.current.x * 0.35;
    const targetY =
      wp.pos[1] + Math.sin(elapsed * 0.65) * 0.14 + pointerRef.current.y * 0.22;
    const targetZ = wp.pos[2];

    group.position.x = THREE.MathUtils.damp(group.position.x, targetX, 4.5, delta);
    group.position.y = THREE.MathUtils.damp(group.position.y, targetY, 4.5, delta);
    group.position.z = THREE.MathUtils.damp(group.position.z, targetZ, 4.5, delta);

    group.rotation.x = THREE.MathUtils.damp(
      group.rotation.x,
      wp.rot[0] + pointerRef.current.y * 0.18,
      4.5,
      delta
    );
    group.rotation.y = THREE.MathUtils.damp(
      group.rotation.y,
      wp.rot[1] + elapsed * 0.16 + pointerRef.current.x * 0.28,
      4.5,
      delta
    );
    group.rotation.z = THREE.MathUtils.damp(group.rotation.z, wp.rot[2], 4.5, delta);

    const nextScale = THREE.MathUtils.damp(group.scale.x, wp.scale, 4.5, delta);
    group.scale.setScalar(nextScale);

    if (outerCoreRef.current) {
      outerCoreRef.current.rotation.y += delta * 0.12;
    }
    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y -= delta * 0.26;
      innerCoreRef.current.rotation.x += delta * 0.14;
    }
    if (ringARef.current) {
      ringARef.current.rotation.z += delta * 0.18;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.z -= delta * 0.11;
    }
  });

  const beaconOffsets: [number, number, number][] = [
    [2.05, 0, 0],
    [-2.05, 0, 0],
    [0, 2.05, 0],
    [0, -2.05, 0],
  ];

  return (
    <group ref={assemblyRef} position={[2.35, 0.35, -1.6]}>
      {/* Outer Geodesic Wireframe Core */}
      <mesh ref={outerCoreRef}>
        <icosahedronGeometry args={[1.38, 1]} />
        <meshBasicMaterial
          color={palette.primary}
          wireframe
          transparent
          opacity={palette.coreOpacity}
        />
      </mesh>

      {/* Nested Counter-Rotating Octahedral Core */}
      <mesh ref={innerCoreRef}>
        <octahedronGeometry args={[0.76, 0]} />
        <meshBasicMaterial
          color={palette.secondary}
          wireframe
          transparent
          opacity={palette.coreOpacity + 0.08}
        />
      </mesh>

      {/* Primary Calibration Ring + Cardinal Beacon Nodes */}
      <group ref={ringARef} rotation={[Math.PI / 3, 0.35, 0]}>
        <mesh>
          <torusGeometry args={[2.05, 0.012, 10, 64]} />
          <meshBasicMaterial
            color={palette.primary}
            transparent
            opacity={palette.ringOpacity}
          />
        </mesh>
        {beaconOffsets.map(([x, y, z], index) => (
          <mesh key={index} position={[x, y, z]}>
            <octahedronGeometry args={[0.065, 0]} />
            <meshBasicMaterial
              color={palette.secondary}
              transparent
              opacity={0.78}
            />
          </mesh>
        ))}
      </group>

      {/* Secondary Outer Structural Ring */}
      <mesh ref={ringBRef} rotation={[-Math.PI / 2.6, -0.45, 0.2]}>
        <torusGeometry args={[2.55, 0.009, 10, 64]} />
        <meshBasicMaterial
          color={palette.secondary}
          transparent
          opacity={palette.ringOpacity * 0.85}
        />
      </mesh>
    </group>
  );
}

function FloatingParticles({ palette }: Pick<SceneProps, "palette">) {
  const primaryRef = useRef<THREE.Points>(null);
  const secondaryRef = useRef<THREE.Points>(null);

  const { primaryGeometry, secondaryGeometry } = useMemo(() => {
    const primaryGeo = new THREE.BufferGeometry();
    primaryGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(createSeededPositions(130, 17, 26, 9, 16), 3)
    );

    const secondaryGeo = new THREE.BufferGeometry();
    secondaryGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(createSeededPositions(28, 311, 24, 8, 14), 3)
    );

    return { primaryGeometry: primaryGeo, secondaryGeometry: secondaryGeo };
  }, []);

  useEffect(() => {
    return () => {
      primaryGeometry.dispose();
      secondaryGeometry.dispose();
    };
  }, [primaryGeometry, secondaryGeometry]);

  useFrame((state, delta) => {
    const elapsed = state.clock.getElapsedTime();
    if (primaryRef.current) {
      primaryRef.current.rotation.y += delta * 0.016;
      primaryRef.current.position.y = Math.sin(elapsed * 0.28) * 0.18;
    }
    if (secondaryRef.current) {
      secondaryRef.current.rotation.y -= delta * 0.011;
      secondaryRef.current.position.y = Math.cos(elapsed * 0.22) * 0.22;
    }
  });

  return (
    <>
      <points ref={primaryRef} geometry={primaryGeometry}>
        <pointsMaterial
          color={palette.primary}
          size={0.055}
          transparent
          opacity={palette.particlePrimaryOpacity}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
      <points ref={secondaryRef} geometry={secondaryGeometry}>
        <pointsMaterial
          color={palette.secondary}
          size={0.07}
          transparent
          opacity={palette.particleSecondaryOpacity}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </>
  );
}

function ScrollChoreographedCamera({
  scrollRef,
  pointerRef,
}: Pick<SceneProps, "scrollRef" | "pointerRef">) {
  const lookAtTarget = useRef(new THREE.Vector3(0, -0.35, -3.2));

  useFrame((state, delta) => {
    const wp = sampleWaypoint(scrollRef.current);

    const targetCamX = wp.camPos[0] + pointerRef.current.x * 0.72;
    const targetCamY = wp.camPos[1] + pointerRef.current.y * 0.34;
    const targetCamZ = wp.camPos[2];

    state.camera.position.x = THREE.MathUtils.damp(
      state.camera.position.x,
      targetCamX,
      4.5,
      delta
    );
    state.camera.position.y = THREE.MathUtils.damp(
      state.camera.position.y,
      targetCamY,
      4.5,
      delta
    );
    state.camera.position.z = THREE.MathUtils.damp(
      state.camera.position.z,
      targetCamZ,
      4.5,
      delta
    );

    lookAtTarget.current.x = THREE.MathUtils.damp(
      lookAtTarget.current.x,
      wp.lookAt[0] + pointerRef.current.x * 0.25,
      4.5,
      delta
    );
    lookAtTarget.current.y = THREE.MathUtils.damp(
      lookAtTarget.current.y,
      wp.lookAt[1] + pointerRef.current.y * 0.15,
      4.5,
      delta
    );
    lookAtTarget.current.z = THREE.MathUtils.damp(
      lookAtTarget.current.z,
      wp.lookAt[2],
      4.5,
      delta
    );

    state.camera.lookAt(lookAtTarget.current);
  });

  return null;
}

export default function WireframeWorld() {
  const [enabled, setEnabled] = useState<boolean>(() => shouldRender3D());
  const [mode, setMode] = useState<"terminal" | "paper">(() => readThemeMode());

  const scrollRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateEnabled = () => {
      setEnabled(shouldRender3D());
    };

    const handleScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollRef.current = Math.max(0, Math.min(1, window.scrollY / maxScroll));
    };

    const handlePointerMove = (event: PointerEvent) => {
      const nx = (event.clientX / window.innerWidth) * 2 - 1;
      const ny = -(event.clientY / window.innerHeight) * 2 + 1;
      pointerRef.current.x = Math.max(-1, Math.min(1, nx));
      pointerRef.current.y = Math.max(-1, Math.min(1, ny));
    };

    const themeObserver = new MutationObserver(() => {
      setMode(readThemeMode());
    });

    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    handleScroll();
    window.addEventListener("resize", updateEnabled, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    mediaQuery.addEventListener("change", updateEnabled);

    return () => {
      themeObserver.disconnect();
      window.removeEventListener("resize", updateEnabled);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("pointermove", handlePointerMove);
      mediaQuery.removeEventListener("change", updateEnabled);
    };
  }, []);

  if (!enabled) {
    return <StaticGridFallback mode={mode} />;
  }

  const palette = mode === "paper" ? PAPER_PALETTE : TERMINAL_PALETTE;

  return (
    <div
      className="relative h-full w-full transition-colors duration-200"
      style={{ backgroundColor: palette.bg }}
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 1.85, 8.2], fov: 50, near: 0.1, far: 60 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <color attach="background" args={[palette.bg]} />
        <fog attach="fog" args={[palette.bg, 7, 25]} />
        <TerrainMesh
          palette={palette}
          scrollRef={scrollRef}
          pointerRef={pointerRef}
        />
        <PrecisionAssembly
          palette={palette}
          scrollRef={scrollRef}
          pointerRef={pointerRef}
        />
        <FloatingParticles palette={palette} />
        <ScrollChoreographedCamera
          scrollRef={scrollRef}
          pointerRef={pointerRef}
        />
      </Canvas>

      {/* Subtle radial vignette for crisp foreground contrast */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            mode === "paper"
              ? "radial-gradient(ellipse 80% 70% at 50% 45%, rgba(236, 235, 230, 0.08) 0%, rgba(236, 235, 230, 0.55) 100%)"
              : "radial-gradient(ellipse 80% 70% at 50% 45%, rgba(11, 15, 14, 0.12) 0%, rgba(11, 15, 14, 0.72) 100%)",
        }}
      />
    </div>
  );
}
