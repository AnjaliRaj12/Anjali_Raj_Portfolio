import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { Scene } from "./Scene";

/**
 * RESUME: a molten gold ribbon (tube along a sine curve) undulating behind the CV.
 * Subtle, low opacity so paper stays readable. Plus drifting gold embers.
 */
function GoldRibbon() {
  const meshRef = useRef<THREE.Mesh>(null);

  const { geometry, positions } = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < 80; i++) {
      const t = i / 79;
      pts.push(new THREE.Vector3((t - 0.5) * 10, Math.sin(t * 6) * 0.8, 0));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const geo = new THREE.TubeGeometry(curve, 200, 0.12, 12, false);
    return { geometry: geo, positions: pts };
  }, []);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;
    // animate curve points & rebuild geometry cheaply by replacing positions buffer
    const pts = positions.map((p, i) => {
      const u = i / (positions.length - 1);
      return new THREE.Vector3(
        (u - 0.5) * 10,
        Math.sin(u * 6 + t * 0.4) * 0.9 + Math.cos(u * 3 - t * 0.2) * 0.3,
        Math.sin(u * 4 + t * 0.3) * 0.6,
      );
    });
    const curve = new THREE.CatmullRomCurve3(pts);
    const next = new THREE.TubeGeometry(curve, 200, 0.12, 12, false);
    meshRef.current.geometry.dispose();
    meshRef.current.geometry = next;
    meshRef.current.rotation.z = Math.sin(t * 0.1) * 0.05;
  });

  return (
    <mesh ref={meshRef} geometry={geometry} position={[0, 0, 0]}>
      <meshStandardMaterial
        color={0xc8a96e}
        emissive={0xc8a96e}
        emissiveIntensity={0.55}
        metalness={0.95}
        roughness={0.25}
        transparent
        opacity={0.35}
      />
    </mesh>
  );
}

function Embers() {
  const ref = useRef<THREE.Points>(null);
  const { geo, count } = useMemo(() => {
    const c = 60;
    const arr = new Float32Array(c * 3);
    for (let i = 0; i < c; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 12;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 6;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 2;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    return { geo: g, count: c };
  }, []);

  useFrame((_, dt) => {
    if (!ref.current) return;
    const pos = ref.current.geometry.attributes.position as THREE.BufferAttribute;
    const arr = pos.array as Float32Array;
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] += dt * 0.15;
      if (arr[i * 3 + 1] > 3.5) arr[i * 3 + 1] = -3.5;
    }
    pos.needsUpdate = true;
  });

  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial
        color={0xe8c97e}
        size={0.035}
        transparent
        opacity={0.7}
        sizeAttenuation
      />
    </points>
  );
}

export function InkNebulaResume() {
  return (
    <Scene camera={{ position: [0, 0, 6], fov: 50 }}>
      <ambientLight intensity={0.5} />
      <pointLight position={[2, 2, 3]} intensity={1.2} color={0xc8a96e} />
      <GoldRibbon />
      <Embers />
    </Scene>
  );
}
