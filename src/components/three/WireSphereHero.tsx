import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { Scene } from "./Scene";

/**
 * HERO: wireframe icosahedron that slowly rotates and distorts on mouse,
 * with soft gold drift particles + scene fog for depth.
 */
function WireSphere() {
  const mesh = useRef<THREE.Mesh>(null);
  const mouse = useRef(new THREE.Vector2());
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2() },
      uColor: { value: new THREE.Color("#c8a96e") },
    }),
    [],
  );

  const geom = useMemo(() => new THREE.IcosahedronGeometry(1.6, 4), []);
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms,
        wireframe: true,
        transparent: true,
        vertexShader: /* glsl */ `
          uniform float uTime;
          uniform vec2 uMouse;
          varying float vDist;
          // simple noise
          float hash(vec3 p){ return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453); }
          float noise(vec3 p){
            vec3 i=floor(p); vec3 f=fract(p);
            f=f*f*(3.0-2.0*f);
            return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),
                           mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
                       mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),
                           mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);
          }
          void main(){
            vec3 p = position;
            float n = noise(p*1.6 + uTime*0.25);
            float m = length(uMouse)*0.6;
            p += normal * (n*0.18 + m*0.12);
            vDist = n;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          uniform vec3 uColor;
          varying float vDist;
          void main(){
            float a = 0.35 + vDist*0.55;
            gl_FragColor = vec4(uColor, a);
          }
        `,
      }),
    [uniforms],
  );

  useFrame((state, dt) => {
    uniforms.uTime.value += dt;
    const m = state.pointer;
    mouse.current.lerp(new THREE.Vector2(m.x, m.y), 0.08);
    uniforms.uMouse.value.copy(mouse.current);
    if (mesh.current) {
      mesh.current.rotation.y += dt * 0.08;
      mesh.current.rotation.x += dt * 0.04;
    }
  });

  return <mesh ref={mesh} geometry={geom} material={mat} />;
}

function DriftParticles({ count = 220 }: { count?: number }) {
  const pts = useRef<THREE.Points>(null);
  const { positions, speeds } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6;
      speeds[i] = 0.08 + Math.random() * 0.18;
    }
    return { positions, speeds };
  }, [count]);

  useFrame((_, dt) => {
    if (!pts.current) return;
    const arr = (pts.current.geometry.attributes.position as THREE.BufferAttribute)
      .array as Float32Array;
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] += speeds[i] * dt;
      if (arr[i * 3 + 1] > 5) arr[i * 3 + 1] = -5;
    }
    (pts.current.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
  });

  return (
    <points ref={pts}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#c8a96e"
        size={0.025}
        sizeAttenuation
        transparent
        opacity={0.55}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export function WireSphereHero() {
  return (
    <Scene camera={{ position: [0, 0, 5], fov: 50 }}>
      <fog attach="fog" args={["#050507", 4, 12]} />
      <ambientLight intensity={0.4} />
      <WireSphere />
      <DriftParticles />
    </Scene>
  );
}
