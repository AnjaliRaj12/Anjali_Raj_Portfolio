import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { Scene } from "./Scene";

/**
 * TIMELINE ambient: a soft vertical gold light column + a few tiny particles
 * drifting slowly upward. Calm, minimal, sits behind content.
 */

const COLUMN_HEIGHT = 14;
const COLUMN_HALF = COLUMN_HEIGHT / 2;
const PARTICLE_COUNT = 36;

function LightColumn() {
  const matRef = useRef<THREE.ShaderMaterial>(null);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uColor: { value: new THREE.Color(0xc8a96e) },
        },
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          precision mediump float;
          varying vec2 vUv;
          uniform float uTime;
          uniform vec3 uColor;
          void main() {
            // horizontal falloff (narrow column)
            float dx = abs(vUv.x - 0.5) * 2.0;
            float hx = smoothstep(1.0, 0.0, dx);
            hx = pow(hx, 2.2);
            // vertical falloff (fade at top & bottom)
            float dy = abs(vUv.y - 0.5) * 2.0;
            float vy = smoothstep(1.0, 0.15, dy);
            // slow breath
            float breath = 0.85 + 0.15 * sin(uTime * 0.35);
            float a = hx * vy * 0.11 * breath;
            gl_FragColor = vec4(uColor, a);
          }
        `,
      }),
    [],
  );

  useFrame((state) => {
    if (matRef.current) {
      (matRef.current.uniforms.uTime as { value: number }).value =
        state.clock.elapsedTime;
    }
  });

  return (
    <mesh position={[0, 0, -1]}>
      <planeGeometry args={[3.2, COLUMN_HEIGHT]} />
      <primitive object={material} ref={matRef} attach="material" />
    </mesh>
  );
}

function RisingParticles() {
  const pointsRef = useRef<THREE.Points>(null);

  const { geometry, speeds, drift } = useMemo(() => {
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const speeds = new Float32Array(PARTICLE_COUNT);
    const drift = new Float32Array(PARTICLE_COUNT);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 2.2;
      positions[i * 3 + 1] = (Math.random() - 0.5) * COLUMN_HEIGHT;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 0.6;
      speeds[i] = 0.05 + Math.random() * 0.08;
      drift[i] = Math.random() * Math.PI * 2;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return { geometry: g, speeds, drift };
  }, []);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    const attr = pointsRef.current.geometry.getAttribute(
      "position",
    ) as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;
    const t = state.clock.elapsedTime;
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      let y = arr[i * 3 + 1] + speeds[i] * delta;
      if (y > COLUMN_HALF) y = -COLUMN_HALF;
      arr[i * 3 + 1] = y;
      // gentle horizontal sway
      const baseX = ((i / PARTICLE_COUNT) - 0.5) * 2.2;
      arr[i * 3] = baseX + Math.sin(t * 0.3 + drift[i]) * 0.15;
    }
    attr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        color={0xe8c97e}
        size={0.035}
        sizeAttenuation
        transparent
        opacity={0.55}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export function EnergyTimeline() {
  return (
    <Scene camera={{ position: [0, 0, 6], fov: 50 }}>
      <LightColumn />
      <RisingParticles />
    </Scene>
  );
}
