import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";

function NewsOrb() {
  const groupRef = useRef<THREE.Group>(null);
  const pointsRef = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const count = 420;
    const data = new Float32Array(count * 3);

    for (let index = 0; index < count; index += 1) {
      const radius = 1.5 + Math.random() * 1.1;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      data[index * 3] = radius * Math.sin(phi) * Math.cos(theta);
      data[index * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      data[index * 3 + 2] = radius * Math.cos(phi);
    }

    return data;
  }, []);

  useFrame(({ clock }) => {
    const elapsed = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = elapsed * 0.06;
      groupRef.current.rotation.x = Math.sin(elapsed * 0.22) * 0.08;
    }
    if (pointsRef.current) {
      pointsRef.current.rotation.z = elapsed * 0.025;
    }
  });

  return (
    <group ref={groupRef} position={[1.8, 0, 0]}>
      <mesh>
        <sphereGeometry args={[1.25, 32, 32]} />
        <meshBasicMaterial color="#38bdf8" wireframe transparent opacity={0.1} />
      </mesh>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#e2e8f0" size={0.018} sizeAttenuation transparent opacity={0.72} />
      </points>
    </group>
  );
}

function ErrorMark() {
  const ref = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.7) * 0.22;
    ref.current.rotation.y = clock.getElapsedTime() * 0.35;
  });

  return (
    <mesh ref={ref}>
      <torusKnotGeometry args={[0.95, 0.18, 88, 12]} />
      <meshStandardMaterial color="#38bdf8" roughness={0.45} metalness={0.35} />
    </mesh>
  );
}

export function HeroCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 46 }}
      dpr={[1, 1.5]}
      gl={{ antialias: false, alpha: true, powerPreference: "low-power" }}
      aria-hidden="true"
    >
      <Suspense fallback={null}>
        <NewsOrb />
      </Suspense>
    </Canvas>
  );
}

export function NotFoundCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0, 4], fov: 42 }}
      dpr={[1, 1.5]}
      gl={{ antialias: false, alpha: true, powerPreference: "low-power" }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[2, 3, 4]} intensity={1.2} />
      <Suspense fallback={null}>
        <ErrorMark />
      </Suspense>
    </Canvas>
  );
}