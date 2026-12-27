import { useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { Scene } from "./Scene";

/**
 * SKILLS: receding grid floor shader. Lines pulse gold; cells near the
 * mouse brighten (hotspot). Pure single-plane fragment shader = cheap.
 */
function GridFloor() {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const { size } = useThree();
  const mouse = useRef(new THREE.Vector2(0.5, 0.5));

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uRes: { value: new THREE.Vector2(size.width, size.height) },
    }),
    [size.width, size.height],
  );

  useFrame((state, dt) => {
    uniforms.uTime.value += dt;
    mouse.current.lerp(
      new THREE.Vector2(state.pointer.x * 0.5 + 0.5, state.pointer.y * 0.5 + 0.5),
      0.07,
    );
    uniforms.uMouse.value.copy(mouse.current);
  });

  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={mat}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        vertexShader={`void main(){ gl_Position = vec4(position,1.0); }`}
        fragmentShader={
          /* glsl */ `
          uniform float uTime;
          uniform vec2 uMouse;
          uniform vec2 uRes;
          void main(){
            vec2 uv = gl_FragCoord.xy / uRes;
            // perspective: warp y so grid recedes into distance
            vec2 p = uv;
            p.y = pow(p.y, 1.8);
            // scrolling toward camera
            p.y += uTime*0.05;
            float scale = mix(40.0, 8.0, uv.y); // denser near horizon
            vec2 g = fract(p * scale);
            float line = min(g.x, g.y);
            line = smoothstep(0.0, 0.04, line);
            float grid = 1.0 - line;
            // fade vertical
            float vFade = smoothstep(0.0, 0.55, uv.y) * (1.0 - smoothstep(0.85, 1.0, uv.y));
            grid *= vFade * 0.55;
            // hotspot near mouse
            float d = distance(uv, uMouse);
            float hot = smoothstep(0.32, 0.0, d) * 1.4;
            vec3 gold = vec3(0.78, 0.66, 0.43);
            vec3 col = gold * (grid * (0.6 + hot));
            // very dark base
            gl_FragColor = vec4(col, grid * (0.5 + hot*0.4));
          }
        `
        }
      />
    </mesh>
  );
}

export function GridFloorSkills() {
  return (
    <Scene camera={{ position: [0, 0, 1], fov: 50 }}>
      <GridFloor />
    </Scene>
  );
}
