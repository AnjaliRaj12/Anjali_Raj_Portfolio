import { Canvas } from "@react-three/fiber";
import { useEffect, useRef, useState, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  camera?: { position?: [number, number, number]; fov?: number };
  dpr?: [number, number];
};

/**
 * Lightweight Canvas wrapper that:
 * - Disables on prefers-reduced-motion
 * - Disables on touch / small viewports
 * - Pauses (frameloop=never) when off-screen
 */
export function Scene({
  children,
  className = "",
  camera = { position: [0, 0, 5], fov: 50 },
  dpr = [1, 1.5],
}: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.matchMedia("(max-width: 767px)").matches;
    setActive(!reduced && !small);
  }, []);

  useEffect(() => {
    if (!active || !wrap.current) return;
    const io = new IntersectionObserver(
      ([e]) => setVisible(e.isIntersecting),
      { threshold: 0.01 },
    );
    io.observe(wrap.current);
    return () => io.disconnect();
  }, [active]);

  return (
    <div ref={wrap} className={`absolute inset-0 ${className}`} aria-hidden>
      {active && (
        <Canvas
          dpr={dpr}
          camera={camera}
          frameloop={visible ? "always" : "never"}
          gl={{
            antialias: false,
            powerPreference: "high-performance",
            alpha: true,
          }}
          style={{ background: "transparent" }}
        >
          {children}
        </Canvas>
      )}
    </div>
  );
}
