import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import { Cpu } from 'lucide-react';
import * as THREE from 'three';

function checkWebGLAvailable(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') ||
          canvas.getContext('webgl') ||
          canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

function NeuralCoreMesh({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  const nodePositions = useMemo(() => {
    const pts: [number, number, number][] = [];
    const count = 28;
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 1.65;
      pts.push([
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.sin(phi) * Math.sin(theta),
        r * Math.cos(phi),
      ]);
    }
    return pts;
  }, []);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.22;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        state.pointer.y * 0.25,
        0.04
      );
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z,
        -state.pointer.x * 0.15,
        0.04
      );
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.35;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x -= delta * 0.28;
    }
  });

  return (
    <Float speed={reducedMotion ? 0 : 1.6} rotationIntensity={0.2} floatIntensity={0.45}>
      <group ref={groupRef}>
        {/* Inner glowing AI core */}
        <mesh>
          <icosahedronGeometry args={[0.88, 1]} />
          <meshStandardMaterial
            color="#1d4ed8"
            emissive="#3b82f6"
            emissiveIntensity={0.85}
            roughness={0.25}
            metalness={0.7}
          />
        </mesh>

        {/* Outer geodesic wireframe lattice */}
        <mesh>
          <icosahedronGeometry args={[1.38, 1]} />
          <meshBasicMaterial color="#38bdf8" wireframe transparent opacity={0.35} />
        </mesh>

        {/* Subtle purple outer shell */}
        <mesh>
          <dodecahedronGeometry args={[1.65, 0]} />
          <meshBasicMaterial color="#a855f7" wireframe transparent opacity={0.18} />
        </mesh>

        {/* Orbital Ring 1 (Electric Blue) */}
        <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0.2, 0]}>
          <torusGeometry args={[1.95, 0.018, 16, 80]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#38bdf8"
            emissiveIntensity={1.2}
          />
        </mesh>

        {/* Orbital Ring 2 (Purple) */}
        <mesh ref={ring2Ref} rotation={[-Math.PI / 4, 0.5, 0]}>
          <torusGeometry args={[2.18, 0.015, 16, 80]} />
          <meshStandardMaterial
            color="#a855f7"
            emissive="#a855f7"
            emissiveIntensity={1.1}
          />
        </mesh>

        {/* Lightweight Neural Nodes */}
        {nodePositions.map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <sphereGeometry args={[0.042, 10, 10]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? '#60a5fa' : '#c084fc'}
              emissive={idx % 2 === 0 ? '#3b82f6' : '#a855f7'}
              emissiveIntensity={1.4}
            />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

export interface AINeuralCoreProps {
  onReady?: () => void;
}

export default function AINeuralCore({ onReady }: AINeuralCoreProps) {
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const [webglSupported] = useState<boolean>(() => checkWebGLAvailable());
  const readyCalledRef = useRef(false);

  const notifyReady = () => {
    if (readyCalledRef.current) return;
    readyCalledRef.current = true;
    onReady?.();
  };

  useEffect(() => {
    if (!webglSupported && !readyCalledRef.current) {
      readyCalledRef.current = true;
      onReady?.();
    }
  }, [onReady, webglSupported]);

  if (!webglSupported) {
    return (
      <div
        className="relative flex h-[320px] w-full flex-col items-center justify-center rounded-2xl border border-blue-500/30 bg-slate-950/60 p-6 text-center sm:h-[380px] lg:h-[460px]"
        aria-label="AI Neural Core visual"
      >
        <div
          className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-tr from-blue-600/20 via-cyan-500/10 to-purple-600/25 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-blue-500/40 bg-slate-900/80 shadow-lg shadow-blue-500/20">
          <Cpu className="h-10 w-10 text-blue-400" />
        </div>
        <p className="relative mt-4 font-display text-sm font-semibold tracking-wider text-slate-200 uppercase">
          AI Neural Core
        </p>
        <p className="relative mt-1 text-xs text-slate-400">
          Generative AI &amp; LLM Systems Architecture
        </p>
      </div>
    );
  }

  return (
    <div
      className="relative h-[320px] w-full sm:h-[380px] lg:h-[460px]"
      aria-label="Interactive 3D AI Neural Core visualization"
    >
      {/* Ambient radial glow behind the canvas */}
      <div
        className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-tr from-blue-600/20 via-cyan-500/10 to-purple-600/25 blur-3xl"
        aria-hidden="true"
      />
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 5.4], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        onCreated={notifyReady}
      >
        <ambientLight intensity={0.45} />
        <pointLight position={[4, 4, 4]} intensity={2.2} color="#38bdf8" />
        <pointLight position={[-4, -3, 2]} intensity={1.8} color="#a855f7" />
        <NeuralCoreMesh reducedMotion={reducedMotion} />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={!reducedMotion}
          autoRotateSpeed={0.6}
        />
      </Canvas>
      <div className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full border border-slate-700/60 bg-slate-950/70 px-3 py-1 text-[11px] font-medium tracking-wider text-slate-400 backdrop-blur-md">
        DRAG TO EXPLORE NEURAL CORE
      </div>
    </div>
  );
}
