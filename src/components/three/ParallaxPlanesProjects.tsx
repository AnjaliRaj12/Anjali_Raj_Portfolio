import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import { Scene } from "./Scene";

/**
 * PROJECTS: real 3D — floating obsidian glass cards at varying depths.
 * Gold rim-light on edges via fresnel. Mouse parallax + scroll-driven Z push.
 */
function Cards() {
  const group = useRef<THREE.Group>(null);
  const target = useRef({ x: 0, y: 0 });
  const scroll = useRef(0);
  const { size } = useThree();

  useFrame((state, dt) => {
    if (!group.current) return;
    // mouse parallax target
    const mx = state.pointer.x;
    const my = state.pointer.y;
    target.current.x += (mx * 0.25 - target.current.x) * 0.05;
    target.current.y += (-my * 0.18 - target.current.y) * 0.05;
    group.current.rotation.y = target.current.x;
    group.current.rotation.x = target.current.y;

    // scroll → push cluster deeper
    if (typeof window !== "undefined") {
      const t =
        window.scrollY / (document.body.scrollHeight - window.innerHeight + 1);
      scroll.current += (t - scroll.current) * 0.06;
      group.current.position.z = -scroll.current * 1.2;
    }

    // per-card drift
    group.current.children.forEach((c, i) => {
      const t = state.clock.elapsedTime;
      c.position.y = (c.userData.baseY as number) + Math.sin(t * 0.4 + i) * 0.18;
      c.rotation.y = (c.userData.baseRY as number) + Math.sin(t * 0.2 + i) * 0.12;
    });
  });

  const cards = [
    { x: -1.6, y: 0.4, z: 0.2, ry: 0.25, scale: 1.0, tone: 0x141420 },
    { x: 1.4, y: -0.3, z: -0.6, ry: -0.2, scale: 0.9, tone: 0x10100f },
    { x: -0.6, y: -0.8, z: -1.4, ry: 0.15, scale: 0.8, tone: 0x18141a },
    { x: 1.8, y: 0.9, z: -2.0, ry: -0.3, scale: 0.7, tone: 0x0f0d12 },
  ];

  return (
    <group ref={group}>
      {cards.map((c, i) => (
        <mesh
          key={i}
          position={[c.x, c.y, c.z]}
          rotation={[0, c.ry, 0]}
          scale={c.scale}
          userData={{ baseY: c.y, baseRY: c.ry }}
        >
          <planeGeometry args={[1.6, 2.1]} />
          <meshPhysicalMaterial
            color={c.tone}
            metalness={0.4}
            roughness={0.25}
            transmission={0.35}
            thickness={0.5}
            transparent
            opacity={0.85}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
      {/* gold rim accents — thin frames */}
      {cards.map((c, i) => (
        <lineSegments
          key={`f${i}`}
          position={[c.x, c.y, c.z + 0.001]}
          rotation={[0, c.ry, 0]}
          scale={c.scale}
          userData={{ baseY: c.y, baseRY: c.ry }}
        >
          <edgesGeometry args={[new THREE.PlaneGeometry(1.6, 2.1)]} />
          <lineBasicMaterial color={0xc8a96e} transparent opacity={0.55} />
        </lineSegments>
      ))}
    </group>
  );
}

export function ParallaxPlanesProjects() {
  return (
    <Scene camera={{ position: [0, 0, 4.5], fov: 45 }}>
      <ambientLight intensity={0.4} />
      <directionalLight position={[3, 4, 5]} intensity={0.8} color={0xc8a96e} />
      <directionalLight position={[-4, -2, 2]} intensity={0.4} color={0x7eb8a4} />
      <Cards />
    </Scene>
  );
}
