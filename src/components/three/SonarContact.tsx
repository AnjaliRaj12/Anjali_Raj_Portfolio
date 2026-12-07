import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { Scene } from "./Scene";

/**
 * CONTACT: 3D paper-plane / origami signal.
 * A gold origami plane flies in a slow elliptical orbit leaving a trailing
 * particle stream of "signal" dots — communication metaphor.
 */
function OrigamiPlane({ trail }: { trail: React.MutableRefObject<THREE.Vector3[]> }) {
  const ref = useRef<THREE.Group>(null);

  // simple low-poly paper-plane geometry from triangles
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const verts = new Float32Array([
      // body top
      0, 0, 0.6,
      -0.5, 0, -0.4,
      0, 0.05, -0.2,
      // body bottom
      0, 0, 0.6,
      0, 0.05, -0.2,
      0.5, 0, -0.4,
      // tail fold
      0, 0.05, -0.2,
      -0.15, 0.18, -0.45,
      0.15, 0.18, -0.45,
    ]);
    g.setAttribute("position", new THREE.BufferAttribute(verts, 3));
    g.computeVertexNormals();
    return g;
  }, []);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * 0.35;
    const x = Math.cos(t) * 2.4;
    const y = Math.sin(t * 1.3) * 0.9;
    const z = Math.sin(t) * 1.8;
    ref.current.position.set(x, y, z);
    // face direction of motion
    const next = new THREE.Vector3(
      Math.cos(t + 0.05) * 2.4,
      Math.sin((t + 0.05) * 1.3) * 0.9,
      Math.sin(t + 0.05) * 1.8,
    );
    ref.current.lookAt(next);
    ref.current.rotateZ(Math.sin(t * 2) * 0.25);

    // push trail point
    trail.current.push(ref.current.position.clone());
    if (trail.current.length > 80) trail.current.shift();
  });

  return (
    <group ref={ref}>
      <mesh geometry={geo}>
        <meshStandardMaterial
          color={0xe8c97e}
          emissive={0xc8a96e}
          emissiveIntensity={0.4}
          metalness={0.8}
          roughness={0.25}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* edge lines for origami crease */}
      <lineSegments>
        <edgesGeometry args={[geo]} />
        <lineBasicMaterial color={0xfff0c8} transparent opacity={0.9} />
      </lineSegments>
    </group>
  );
}

function Trail({ trail }: { trail: React.MutableRefObject<THREE.Vector3[]> }) {
  const ref = useRef<THREE.Points>(null);
  const MAX = 80;
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(MAX * 3), 3));
    g.setAttribute("alpha", new THREE.BufferAttribute(new Float32Array(MAX), 1));
    return g;
  }, []);

  useFrame(() => {
    if (!ref.current) return;
    const posAttr = ref.current.geometry.attributes.position as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;
    for (let i = 0; i < MAX; i++) {
      const p = trail.current[i];
      if (p) {
        arr[i * 3] = p.x;
        arr[i * 3 + 1] = p.y;
        arr[i * 3 + 2] = p.z;
      } else {
        arr[i * 3] = 999;
      }
    }
    posAttr.needsUpdate = true;
  });

  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial
        color={0xc8a96e}
        size={0.08}
        transparent
        opacity={0.55}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function FloatingDots() {
  const ref = useRef<THREE.Points>(null);
  const { geo, count } = useMemo(() => {
    const c = 120;
    const arr = new Float32Array(c * 3);
    for (let i = 0; i < c; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 8;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 5;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 5;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    return { geo: g, count: c };
  }, []);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.05;
  });
  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial color={0xc8a96e} size={0.025} transparent opacity={0.4} sizeAttenuation />
    </points>
  );
}

export function SonarContact() {
  const trail = useRef<THREE.Vector3[]>([]);
  return (
    <Scene camera={{ position: [0, 0, 6], fov: 50 }}>
      <ambientLight intensity={0.6} />
      <pointLight position={[3, 3, 3]} intensity={1.2} color={0xc8a96e} />
      <FloatingDots />
      <OrigamiPlane trail={trail} />
      <Trail trail={trail} />
    </Scene>
  );
}
